//! Local read/write SQLite repository for the built-in Rust Sonar engine.
//!
//! Seeds from bundled `runtime/db/database.db` on first launch and persists all
//! 414+ presets, custom presets, favorites, selected configs, and engine state locally.

use crate::model::{Preset, Role};
use crate::store::db::{load_sonar_db_from, SonarDbSnapshot};
use rusqlite::{params, Connection, OpenFlags};
use serde::{de::DeserializeOwned, Serialize};
use std::path::{Path, PathBuf};
use windows::Win32::System::Com::CoCreateGuid;

pub struct LocalSonarDb {
    path: PathBuf,
    conn: Connection,
}

impl LocalSonarDb {
    /// Ensure local DB exists (seeded from `runtime/db/database.db`) and open it read-write.
    pub fn open_default() -> Result<Self, String> {
        let path = super::paths::ensure_local_db()?;
        Self::open(&path)
    }

    /// Open an explicit SQLite database path read-write.
    pub fn open(path: &Path) -> Result<Self, String> {
        let conn = Connection::open_with_flags(
            path,
            OpenFlags::SQLITE_OPEN_READ_WRITE | OpenFlags::SQLITE_OPEN_NO_MUTEX,
        )
        .map_err(|e| format!("Failed to open local Sonar DB {}: {e}", path.display()))?;
        let _ = conn.busy_timeout(std::time::Duration::from_millis(2000));
        Ok(Self {
            path: path.to_path_buf(),
            conn,
        })
    }

    pub fn load_snapshot(&self) -> Result<SonarDbSnapshot, String> {
        load_sonar_db_from(&self.path)
    }

    pub fn select_config(&self, role: Role, config_id: &str) -> Result<(), String> {
        let Some(vad) = role_to_vad_int(role) else {
            return Err("Master role has no VAD config".to_string());
        };
        let changed = self
            .conn
            .execute(
                "UPDATE selected_config SET config_id = ?1 WHERE vad = ?2",
                params![config_id, vad],
            )
            .map_err(|e| format!("Failed to update selected_config: {e}"))?;
        if changed == 0 {
            self.conn
                .execute(
                    "INSERT INTO selected_config (vad, config_id) VALUES (?1, ?2)",
                    params![vad, config_id],
                )
                .map_err(|e| format!("Failed to insert selected_config: {e}"))?;
        }
        Ok(())
    }

    pub fn create_config(&self, preset: &Preset) -> Result<Preset, String> {
        let Some(role) = Role::from_device_key(&preset.virtual_audio_device) else {
            return Err(format!(
                "Invalid virtualAudioDevice: {}",
                preset.virtual_audio_device
            ));
        };
        let Some(vad) = role_to_vad_int(role) else {
            return Err("Cannot create config for Master".to_string());
        };

        let real_id = if preset.id.is_empty() || preset.id.starts_with("custom-") {
            new_uuid_string()
        } else {
            preset.id.clone()
        };

        let data_json = serialize_preset_data(preset)?;
        let schema_version = if role == Role::ChatCapture { 6 } else { 5 };

        let mut created = preset.clone();
        created.id = real_id.clone();
        created.is_preset = false;
        created.schema_version = schema_version;
        created.default_data = created.data.clone();

        self.conn
            .execute(
                "INSERT INTO configs \
                 (id, name, vad, data, schema_version, created_at, updated_at, is_preset, default_data, default_data_last_update, image, is_favorite, favorite_position, game_ids, release_version) \
                 VALUES (?1, ?2, ?3, ?4, ?5, datetime('now'), datetime('now'), 0, ?4, NULL, ?6, ?7, ?8, '', NULL)",
                params![
                    created.id,
                    created.name,
                    vad,
                    data_json,
                    schema_version,
                    created.image,
                    created.is_favorite,
                    created.favorite_position
                ],
            )
            .map_err(|e| format!("Failed to insert custom config: {e}"))?;

        let _ = self.select_config(role, &created.id);
        Ok(created)
    }

    pub fn update_config(&self, preset: &Preset) -> Result<(), String> {
        let data_json = serialize_preset_data(preset)?;
        self.conn
            .execute(
                "UPDATE configs SET name = ?1, data = ?2, updated_at = datetime('now') WHERE id = ?3",
                params![preset.name, data_json, preset.id],
            )
            .map_err(|e| format!("Failed to update config {}: {e}", preset.id))?;
        Ok(())
    }

    pub fn delete_config(&self, id: &str) -> Result<Vec<Preset>, String> {
        let row: Option<(i32, i32)> = self
            .conn
            .query_row(
                "SELECT vad, is_preset FROM configs WHERE id = ?1",
                params![id],
                |r| Ok((r.get(0)?, r.get(1)?)),
            )
            .ok();

        let Some((vad, is_preset)) = row else {
            return Ok(self.load_snapshot()?.presets);
        };
        if is_preset != 0 {
            return Err("Built-in SteelSeries presets cannot be deleted".to_string());
        }

        let is_selected: bool = self
            .conn
            .query_row(
                "SELECT COUNT(*) FROM selected_config WHERE vad = ?1 AND config_id = ?2",
                params![vad, id],
                |r| r.get::<_, i64>(0),
            )
            .unwrap_or(0)
            > 0;

        if is_selected {
            if let Ok(fallback_id) = self.conn.query_row(
                "SELECT id FROM configs WHERE vad = ?1 AND id != ?2 ORDER BY is_preset DESC, name ASC LIMIT 1",
                params![vad, id],
                |r| r.get::<_, String>(0),
            ) {
                let _ = self.conn.execute(
                    "UPDATE selected_config SET config_id = ?1 WHERE vad = ?2",
                    params![fallback_id, vad],
                );
            }
        }

        self.conn
            .execute("DELETE FROM configs WHERE id = ?1 AND is_preset = 0", params![id])
            .map_err(|e| format!("Failed to delete config {id}: {e}"))?;

        Ok(self.load_snapshot()?.presets)
    }

    pub fn set_favorite(&self, id: &str, is_favorite: bool) -> Result<Vec<Preset>, String> {
        if is_favorite {
            let vad: i32 = self
                .conn
                .query_row("SELECT vad FROM configs WHERE id = ?1", params![id], |r| {
                    r.get(0)
                })
                .map_err(|e| format!("Config {id} not found: {e}"))?;

            let mut used = Vec::new();
            {
                let mut stmt = self
                    .conn
                    .prepare(
                        "SELECT favorite_position FROM configs WHERE vad = ?1 AND is_favorite = 1 AND id != ?2",
                    )
                    .map_err(|e| format!("Failed to query favorite positions: {e}"))?;
                let rows = stmt
                    .query_map(params![vad, id], |r| r.get::<_, i32>(0))
                    .map_err(|e| format!("Failed to read favorite positions: {e}"))?;
                for pos in rows.flatten() {
                    if pos >= 0 {
                        used.push(pos);
                    }
                }
            }
            let next_pos = (0..100).find(|p| !used.contains(p)).unwrap_or(0);
            self.conn
                .execute(
                    "UPDATE configs SET is_favorite = 1, favorite_position = ?1, updated_at = datetime('now') WHERE id = ?2",
                    params![next_pos, id],
                )
                .map_err(|e| format!("Failed to favorite config {id}: {e}"))?;
        } else {
            self.conn
                .execute(
                    "UPDATE configs SET is_favorite = 0, favorite_position = -1, updated_at = datetime('now') WHERE id = ?1",
                    params![id],
                )
                .map_err(|e| format!("Failed to unfavorite config {id}: {e}"))?;
        }

        Ok(self.load_snapshot()?.presets)
    }

    pub fn set_favorite_position(&self, id: &str, position: i32) -> Result<Vec<Preset>, String> {
        let is_fav = position >= 0;
        self.conn
            .execute(
                "UPDATE configs SET is_favorite = ?1, favorite_position = ?2, updated_at = datetime('now') WHERE id = ?3",
                params![is_fav, position, id],
            )
            .map_err(|e| format!("Failed to set favorite position for {id}: {e}"))?;
        Ok(self.load_snapshot()?.presets)
    }

    pub fn get_kv(&self, key: &str) -> Option<String> {
        self.conn
            .query_row(
                "SELECT value FROM key_value WHERE key = ?1",
                params![key],
                |r| r.get::<_, String>(0),
            )
            .ok()
    }

    pub fn set_kv(&self, key: &str, value: &str) -> Result<(), String> {
        let updated = self
            .conn
            .execute(
                "UPDATE key_value SET value = ?2, updated_at = datetime('now') WHERE key = ?1",
                params![key, value],
            )
            .map_err(|e| format!("Failed to update key_value {key}: {e}"))?;
        if updated == 0 {
            self.conn
                .execute(
                    "INSERT INTO key_value (key, value, created_at, updated_at) VALUES (?1, ?2, datetime('now'), datetime('now'))",
                    params![key, value],
                )
                .map_err(|e| format!("Failed to insert key_value {key}: {e}"))?;
        }
        Ok(())
    }

    pub fn get_kv_json<T: DeserializeOwned>(&self, key: &str) -> Option<T> {
        let raw = self.get_kv(key)?;
        serde_json::from_str::<T>(&raw).ok()
    }

    pub fn set_kv_json<T: Serialize>(&self, key: &str, val: &T) -> Result<(), String> {
        let text =
            serde_json::to_string(val).map_err(|e| format!("Failed to serialize {key}: {e}"))?;
        self.set_kv(key, &text)
    }
}

pub fn role_to_vad_int(role: Role) -> Option<i32> {
    match role {
        Role::Game => Some(1),
        Role::ChatRender => Some(2),
        Role::ChatCapture => Some(3),
        Role::Media => Some(4),
        Role::Aux => Some(5),
        Role::Master => None,
    }
}

fn serialize_preset_data(preset: &Preset) -> Result<String, String> {
    let is_capture = matches!(
        preset.virtual_audio_device.as_str(),
        "chatRender" | "chatCapture"
    );
    if is_capture {
        serde_json::to_string(&preset.data.as_capture_config_data())
            .map_err(|e| format!("Serialize capture PresetData failed: {e}"))
    } else {
        serde_json::to_string(&preset.data.as_render_config_data())
            .map_err(|e| format!("Serialize render PresetData failed: {e}"))
    }
}

fn new_uuid_string() -> String {
    if let Ok(g) = unsafe { CoCreateGuid() } {
        return format!(
            "{:08x}-{:04x}-{:04x}-{:02x}{:02x}-{:02x}{:02x}{:02x}{:02x}{:02x}{:02x}",
            g.data1,
            g.data2,
            g.data3,
            g.data4[0],
            g.data4[1],
            g.data4[2],
            g.data4[3],
            g.data4[4],
            g.data4[5],
            g.data4[6],
            g.data4[7]
        );
    }
    let nanos = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(1);
    format!("00000000-0000-4000-8000-{:012x}", (nanos as u64) & 0xFFFF_FFFF_FFFF)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::PresetData;

    #[test]
    fn seed_and_crud_presets_in_temp_db() {
        let seed = super::super::paths::runtime_db_seed_path().expect("seed DB present");
        let tmp_dir = std::env::temp_dir().join(format!("sonar_test_db_{}", std::process::id()));
        let _ = std::fs::create_dir_all(&tmp_dir);
        let tmp_db = tmp_dir.join("database.db");
        std::fs::copy(&seed, &tmp_db).expect("copy seed DB");

        let db = LocalSonarDb::open(&tmp_db).expect("open temp DB");
        let snap = db.load_snapshot().expect("load snapshot");
        assert!(snap.presets.len() >= 400);
        assert!(!snap.selected_configs.is_empty());

        let mut custom = Preset {
            id: "custom-game-123".into(),
            name: "Unit Test FPS".into(),
            virtual_audio_device: "game".into(),
            data: PresetData::default(),
            default_data: PresetData::default(),
            schema_version: 5,
            is_preset: false,
            is_favorite: false,
            favorite_position: -1,
            image: String::new(),
        };
        custom.data.general_gain = 3.5;

        let created = db.create_config(&custom).expect("create custom preset");
        assert_ne!(created.id, "custom-game-123");
        assert!(!created.is_preset);

        let mut renamed = created.clone();
        renamed.name = "Unit Test FPS v2".into();
        db.update_config(&renamed).expect("update config");

        let fav_list = db.set_favorite(&created.id, true).expect("set favorite");
        assert!(fav_list
            .iter()
            .any(|p| p.id == created.id && p.is_favorite && p.name == "Unit Test FPS v2"));

        db.set_kv("NATIVE_TEST_KEY", "hello_rust").expect("set_kv");
        assert_eq!(db.get_kv("NATIVE_TEST_KEY").as_deref(), Some("hello_rust"));

        let remaining = db.delete_config(&created.id).expect("delete custom config");
        assert!(!remaining.iter().any(|p| p.id == created.id));

        drop(db);
        let _ = std::fs::remove_dir_all(&tmp_dir);
    }
}
