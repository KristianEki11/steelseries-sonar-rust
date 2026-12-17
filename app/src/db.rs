//! SQLite loader for Sonar's self-contained `database.db`
//! and local fallback settings (`sonar_settings.json`).

use crate::model::{Preset, PresetData, Role};
use rusqlite::{Connection, OpenFlags};
use serde::{de::DeserializeOwned, Serialize};
use std::collections::HashMap;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Default)]
pub struct SonarDbSnapshot {
    pub presets: Vec<Preset>,
    /// Maps `virtualAudioDevice` key (`game`, `chatRender`, `chatCapture`, `media`, `aux`) -> `config_id`.
    pub selected_configs: HashMap<String, String>,
    /// All rows from the `key_value` table.
    pub key_values: HashMap<String, String>,
}

/// Load all presets, selected configs, and key-value settings from the local
/// `database.db` (or the bundled `runtime/db/database.db` seed in read-only mode).
pub fn load_sonar_db() -> Result<SonarDbSnapshot, String> {
    if cfg!(test) {
        if let Some(seed) = crate::engine::paths::runtime_db_seed_path() {
            return load_sonar_db_from(&seed);
        }
    }
    let path = crate::engine::paths::ensure_local_db()
        .or_else(|_| {
            crate::engine::paths::runtime_db_seed_path()
                .ok_or_else(|| "Bundled Sonar database not found".to_string())
        })?;
    load_sonar_db_from(&path)
}

/// Load from an explicit SQLite path in strict READ-ONLY mode.
pub fn load_sonar_db_from(path: &Path) -> Result<SonarDbSnapshot, String> {
    if !path.exists() {
        return Err(format!("Sonar database not found at {}", path.display()));
    }

    let conn = Connection::open_with_flags(
        path,
        OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
    )
    .map_err(|e| format!("Failed to open Sonar DB read-only: {e}"))?;

    let mut snap = SonarDbSnapshot::default();

    // 1. Load configs (all 414+ presets)
    {
        let mut stmt = conn
            .prepare(
                "SELECT id, name, vad, data, default_data, schema_version, is_preset, is_favorite, favorite_position, image \
                 FROM configs ORDER BY is_preset DESC, name ASC",
            )
            .map_err(|e| format!("Failed to prepare configs query: {e}"))?;

        let rows = stmt
            .query_map([], |row| {
                let id: String = row.get(0)?;
                let name: String = row.get(1)?;
                let vad: i32 = row.get(2)?;
                let data_json: String = row.get(3)?;
                let default_data_json: String = row.get::<_, Option<String>>(4)?.unwrap_or_default();
                let schema_version: i32 = row.get(5)?;
                let is_preset_int: i32 = row.get(6)?;
                let is_favorite: bool = row.get(7)?;
                let favorite_position: i32 = row.get(8)?;
                let image: String = row.get(9)?;
                Ok((
                    id,
                    name,
                    vad,
                    data_json,
                    default_data_json,
                    schema_version,
                    is_preset_int != 0,
                    is_favorite,
                    favorite_position,
                    image,
                ))
            })
            .map_err(|e| format!("Failed to query configs: {e}"))?;

        for row_res in rows {
            let (
                id,
                name,
                vad,
                data_json,
                default_data_json,
                schema_version,
                is_preset,
                is_favorite,
                favorite_position,
                image,
            ) = row_res.map_err(|e| format!("Failed to read config row: {e}"))?;

            let data: PresetData = serde_json::from_str(&data_json).map_err(|e| {
                format!("Failed to parse PresetData for config '{name}' ({id}, vad={vad}, v={schema_version}): {e}")
            })?;

            let default_data = {
                let trimmed = default_data_json.trim();
                if trimmed.is_empty() || trimmed == "{}" || trimmed == "null" {
                    data.clone()
                } else {
                    serde_json::from_str::<PresetData>(trimmed).unwrap_or_else(|_| data.clone())
                }
            };

            let vad_key = Role::from_vad_int(vad)
                .map(|r| r.device_key().to_string())
                .unwrap_or_else(|| "game".to_string());

            snap.presets.push(Preset {
                id,
                name,
                virtual_audio_device: vad_key,
                data,
                default_data,
                schema_version,
                is_preset,
                is_favorite,
                favorite_position,
                image,
            });
        }
    }

    // 2. Load selected_config (5 rows)
    {
        let mut stmt = conn
            .prepare("SELECT vad, config_id FROM selected_config")
            .map_err(|e| format!("Failed to prepare selected_config query: {e}"))?;
        let rows = stmt
            .query_map([], |row| {
                let vad: i32 = row.get(0)?;
                let config_id: String = row.get(1)?;
                Ok((vad, config_id))
            })
            .map_err(|e| format!("Failed to query selected_config: {e}"))?;

        for row_res in rows {
            if let Ok((vad, config_id)) = row_res {
                if let Some(role) = Role::from_vad_int(vad) {
                    snap.selected_configs
                        .insert(role.device_key().to_string(), config_id);
                }
            }
        }
    }

    // 3. Load key_value settings
    {
        let mut stmt = conn
            .prepare("SELECT key, value FROM key_value")
            .map_err(|e| format!("Failed to prepare key_value query: {e}"))?;
        let rows = stmt
            .query_map([], |row| {
                let k: String = row.get(0)?;
                let v: String = row.get(1)?;
                Ok((k, v))
            })
            .map_err(|e| format!("Failed to query key_value: {e}"))?;

        for row_res in rows {
            if let Ok((k, v)) = row_res {
                snap.key_values.insert(k, v);
            }
        }
    }

    Ok(snap)
}

/// Parse a JSON string-array setting from `key_value` (e.g. `AUDIO_PROCESS_ROUTING_ERROR_PRONE_LIST`)
/// into uppercase normalized process stems.
pub fn parse_string_list_setting(map: &HashMap<String, String>, key: &str) -> Vec<String> {
    let Some(raw) = map.get(key) else {
        return Vec::new();
    };
    let Ok(items) = serde_json::from_str::<Vec<String>>(raw) else {
        return Vec::new();
    };
    items
        .into_iter()
        .map(|s| s.trim().to_ascii_uppercase())
        .filter(|s| !s.is_empty())
        .collect()
}

/// Path to `sonar_settings.json` next to the running executable.
pub fn local_settings_path() -> Option<PathBuf> {
    let exe = std::env::current_exe().ok()?;
    let dir = exe.parent()?.to_path_buf();
    Some(dir.join("sonar_settings.json"))
}

/// Read local fallback settings from `sonar_settings.json`.
pub fn read_local_settings<T: DeserializeOwned>() -> Option<T> {
    let p = local_settings_path()?;
    let text = std::fs::read_to_string(p).ok()?;
    serde_json::from_str::<T>(&text).ok()
}

/// Write local fallback settings to `sonar_settings.json`.
pub fn write_local_settings<T: Serialize>(val: &T) -> Result<(), String> {
    let p = local_settings_path().ok_or_else(|| "Cannot resolve executable directory".to_string())?;
    let text = serde_json::to_string_pretty(val)
        .map_err(|e| format!("Failed to serialize settings: {e}"))?;
    std::fs::write(p, text).map_err(|e| format!("Failed to write settings: {e}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn load_bundled_sonar_db_cleanly() {
        let Some(path) = crate::engine::paths::runtime_db_seed_path() else {
            panic!("Expected bundled runtime/db/database.db");
        };
        let snap = load_sonar_db_from(&path).expect("All configs in database.db should parse cleanly");
        assert!(
            snap.presets.len() >= 400,
            "Expected >= 400 presets in database.db, got {}",
            snap.presets.len()
        );
        assert!(
            !snap.selected_configs.is_empty(),
            "Expected selected_config rows"
        );
        assert!(!snap.key_values.is_empty(), "Expected key_value rows");

        if let Some(marvel) = snap.presets.iter().find(|p| p.name == "Marvel Rivals") {
            assert_ne!(
                marvel.default_data,
                PresetData::default(),
                "Marvel Rivals default_data should be non-flat"
            );
        }
    }
}
