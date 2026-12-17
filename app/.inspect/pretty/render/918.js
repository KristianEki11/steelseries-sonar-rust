!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var i = new e.Error().stack;
		i && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[i] = "206b493b-cec5-42ea-a4e5-b8cdad5de895", e._sentryDebugIdIdentifier = "sentry-dbid-206b493b-cec5-42ea-a4e5-b8cdad5de895");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[918], {
	11419: (e, i, t) => {
		t.d(i, {
			Gf: () => s,
			W3: () => r,
			zU: () => n
		});
		const s = 272111172, r = 272111174, n = 17897030;
	},
	25977: (e, i, t) => {
		t.d(i, {
			$B: () => n,
			K9: () => o,
			Xs: () => a
		});
		var s = t(55881), r = t(47864);
		async function n() {
			try {
				const { data: e } = await s.y.get((0, r.w2)());
				return e.devicesFamily;
			} catch (e) {
				return console.error("an error occurred fetching loadouts devices family", e), [];
			}
		}
		async function a() {
			return (await s.y.get((0, r.jK)())).data.activeLoadout;
		}
		async function o(e, i) {
			return (await s.y.get((0, r.Rd)(e, i))).data.loadoutConfiguration;
		}
	},
	32738: (e, i, t) => {
		t.d(i, { decorate: () => o });
		var s = t(77035), r = t(54892), n = t.n(r), a = t(85525);
		function o(e) {
			(0, a.cX)() || (e.goToSonar = () => {
				n().focusMainWindow({ deeplinkUrl: (0, s.deepLinkURL)(s.SONAR) });
			}, e.isSonarCapable = () => !0);
		}
	},
	36705: (e, i, t) => {
		var s;
		t.d(i, { D: () => s }), function(e) {
			e.APO = "APO_WAVE_FORMAT", e.Lib = "LIB_WAVE_FORMAT";
		}(s || (s = {}));
	},
	38289: (e, i, t) => {
		t.d(i, {
			p2: () => a,
			vb: () => m
		});
		var s, r, n, a, o = t(5556), d = t.n(o), c = t(40866), u = t.n(c), l = t(15033);
		!function(e) {
			e[e.None = 0] = "None", e[e.Steam = 1] = "Steam", e[e.Origin = 2] = "Origin", e[e.GOGGalaxy = 3] = "GOGGalaxy", e[e.Blizzard = 4] = "Blizzard", e[e.Twitch = 5] = "Twitch", e[e.WindowsGameExplorer = 6] = "WindowsGameExplorer", e[e.Riot = 7] = "Riot", e[e.UPlay = 8] = "UPlay", e[e.Epic = 9] = "Epic", e[e.AppX = 10] = "AppX", e[e.Minecraft = 11] = "Minecraft", e[e.MTGArena = 12] = "MTGArena", e[e.Wargaming = 13] = "Wargaming", e[e.GenshinImpact = 14] = "GenshinImpact", e[e.EscapeFromTarkov = 15] = "EscapeFromTarkov", e[e.Ea = 16] = "Ea", e[e.GG = 17] = "GG", e[e.ManuallyAdded = -1] = "ManuallyAdded";
		}(s || (s = {})), function(e) {
			e.ENGINE = "engine", e.PRISM = "prism", e.SONAR = "sonar";
		}(r || (r = {})), function(e) {
			e.GAME = "game", e.CUSTOM = "custom";
		}(n || (n = {})), function(e) {
			e.FAVORITE = "favorite";
		}(a || (a = {})), d().shape({
			unique_identifier: d().string.isRequired,
			name: d().string.isRequired,
			directory: d().string.isRequired,
			exe_path: d().string.isRequired,
			launcher_executables: d().arrayOf(d().string).isRequired,
			image_path: d().string.isRequired,
			scanner_id: d().oneOf(Object.values(s)).isRequired,
			uninstalled: d().bool.isRequired,
			isFavorite: d().bool.isRequired
		});
		const g = d().shape({
			config_type: d().oneOf(Object.values(r)).isRequired,
			config_metadata: d().string,
			config_id: d().string.isRequired
		}), p = d().shape({
			binding_type: d().oneOf(Object.values(n)).isRequired,
			binding_value: d().string.isRequired
		});
		var R, m;
		d().shape({
			id: d().string.isRequired,
			name: d().string.isRequired,
			creationTime: d().string.isRequired,
			lastDeployTime: d().string.isRequired,
			lastManualDeployTime: d().string.isRequired,
			configs: d().arrayOf(g).isRequired,
			bindings: d().arrayOf(p).isRequired
		}), function(e) {
			e[e.Unknown = 0] = "Unknown", e[e.ApexPro = 1] = "ApexPro", e[e.Aerox = 2] = "Aerox";
		}(R || (R = {})), function(e) {
			e.All = "ALL", e.Favorites = "FAVORITES", e.Configured = "CONFIGURED", e.WithPresets = "WITH_PRESETS";
		}(m || (m = {}));
		const v = {
			[l.ND]: 1,
			[l.UW]: 2,
			[l.Ni]: 3,
			[l.U$]: 4,
			[l.Nx]: 5
		};
		u()(v);
	},
	40328: (e, i, t) => {
		var s;
		t.d(i, { s: () => s }), function(e) {
			e.Game = "game", e.Chat = "chat", e.Media = "media", e.Aux = "aux", e.Mic = "mic", e.Monitor = "monitoring", e.Stream = "streaming";
		}(s || (s = {}));
	},
	43408: (e, i, t) => {
		t.d(i, {
			Gf: () => s,
			W3: () => r,
			zU: () => n
		});
		const s = 272111152, r = 272111154, n = 17897010;
	},
	47864: (e, i, t) => {
		t.d(i, {
			Gg: () => R,
			Rd: () => g,
			Sc: () => l,
			Tv: () => c,
			VS: () => p,
			WA: () => d,
			YK: () => u,
			iz: () => o,
			jK: () => r,
			jR: () => a,
			w2: () => n
		});
		var s = t(23791);
		const r = () => `https://${(0, s.ggHttpServer)()}/v1/loadouts/active`, n = () => `https://${(0, s.ggHttpServer)()}/v1/loadouts/devicesFamily`, a = () => `https://${(0, s.httpServer)()}/v1/audioLite/deviceStatus`, o = () => new Promise(((e, i) => {
			let t = 0;
			const r = function() {
				return (0, s.isPrismSyncV2ServerResolved)() ? e() : (t++, t >= 30 ? i() : void setTimeout(r, 1e3));
			};
			r();
		})), d = (e) => `https://${(0, s.prismSyncV2HttpServer)()}/loadouts/presets/${e}/createAndDeploy`, c = () => `https://${(0, s.httpServer)()}/quickset/items`, u = () => `https://${(0, s.ggHttpServer)()}/v1/loadouts/presets`, l = (e) => `https://${(0, s.httpServer)()}/loadouts/presets/${e}/createAndDeploy`, g = (e, i) => `https://${(0, s.httpServer)()}/v2/device/config/loadout?device=${e}&loadoutId=${i}`, p = () => `${(0, s.sonarHttpServer)()}/v1/status`, R = () => `${(0, s.sonarHttpServer)()}/v1/chatMix`;
	},
	58766: (e, i, t) => {
		t.d(i, {
			Gf: () => s,
			W3: () => r,
			zU: () => n
		});
		const s = 272111140, r = 272111142, n = 17896998;
	},
	72771: (e, i, t) => {
		t.d(i, {
			default: () => h,
			openSettings: () => l,
			setSettingsTab: () => p
		});
		var s = t(20038), r = t(13492), n = t(98772), a = t(93513);
		const o = r.SettingsPage.General, d = {
			closeOnEsc: !0,
			isSettingsModalOpen: !1,
			activeSettingsTab: o,
			currentLocale: null
		}, c = (0, s.Z0)({
			name: "settings",
			initialState: d,
			reducers: {
				setCloseOnEsc: (e, i) => {
					e.closeOnEsc = i.payload;
				},
				openSettings: (e) => {
					e.isSettingsModalOpen = !0;
				},
				closeSettings: (e) => {
					e.isSettingsModalOpen = !1, e.activeSettingsTab = o;
				},
				setSettingsTab: (e, i) => {
					e.activeSettingsTab = i.payload;
				}
			},
			extraReducers: (e) => {
				e.addCase("LOGOUT_SUCCESS", ((e) => {
					e.isSettingsModalOpen = !1, e.activeSettingsTab = o;
				}));
			},
			selectors: {
				getSettingsModalOpen: (e) => e.isSettingsModalOpen,
				getSettingsActiveTab: (e) => e.activeSettingsTab,
				getCloseOnEsc: (e) => e.closeOnEsc
			}
		}), { setCloseOnEsc: u, openSettings: l, closeSettings: g, setSettingsTab: p } = c.actions, { getSettingsModalOpen: R, getSettingsActiveTab: m, getCloseOnEsc: v } = c.getSelectors(((e) => c.selectSlice(e)));
		(0, n.Zv)({
			matcher: (0, s.i0)(l, g),
			effect: (e) => {
				e.type === l.type && (0, a.o5)(), e.type === g.type && (0, a.Bp)();
			}
		});
		const h = c.reducer;
	},
	73685: (e, i, t) => {
		t.d(i, { dL: () => s }), t(96540), t(75942), t(33406), t(25977), t(38289), t(9581);
		const s = "loadouts-active-loadout";
	},
	76808: (e, i, t) => {
		t.d(i, {
			E3: () => h,
			F3: () => R,
			FV: () => g,
			Hy: () => S,
			Ji: () => _,
			KH: () => b,
			LR: () => P,
			Mw: () => u,
			NF: () => I,
			NR: () => H,
			Pz: () => c,
			R6: () => V,
			Rh: () => w,
			Rs: () => N,
			Sr: () => m,
			U5: () => A,
			Ul: () => U,
			Zg: () => K,
			_Y: () => F,
			ac: () => M,
			aw: () => G,
			dR: () => k,
			eU: () => X,
			hQ: () => f,
			i9: () => q,
			mo: () => D,
			nM: () => x,
			oC: () => Y,
			qx: () => y,
			rm: () => L,
			sk: () => O,
			ti: () => v,
			u: () => T,
			uZ: () => z,
			uj: () => E,
			vF: () => l,
			xC: () => p,
			xd: () => C,
			xp: () => j
		});
		var s = t(5556), r = t.n(s), n = t(36201), a = t(45663), o = t(37985), d = t(92018);
		const c = "sonar", u = 0, l = "classic", g = "stream", p = "chatCapture", R = "chatRender", m = "game", v = "none", h = "media", b = "aux", q = "stream", f = [
			m,
			R,
			h,
			b
		], S = "mic", y = "chat", O = "game", E = "media", A = "aux", T = "monitoring", D = "streaming", G = [
			O,
			y,
			S,
			E,
			A
		], _ = {
			[m]: {
				id: a.Xh.Game,
				role: a.Xh.Game,
				redirectionId: a.sp.Game,
				localizationKey: "common.gaming",
				isOutput: !0,
				colors: (0, n.d)(m).colors,
				icon: (0, n.d)(m).icon,
				canBeDisabled: !1,
				waveFormat: a.D0.APO
			},
			[R]: {
				id: a.Xh.ChatRender,
				role: a.Xh.ChatRender,
				redirectionId: a.sp.Chat,
				localizationKey: "common.chat",
				isOutput: !0,
				colors: (0, n.d)(R).colors,
				icon: (0, n.d)(R).icon,
				canBeDisabled: !1,
				waveFormat: a.D0.Lib
			},
			[h]: {
				id: a.Xh.Media,
				role: a.Xh.Media,
				redirectionId: a.sp.Media,
				localizationKey: "common.media",
				isOutput: !0,
				colors: (0, n.d)(h).colors,
				icon: (0, n.d)(h).icon,
				canBeDisabled: !0,
				waveFormat: a.D0.APO
			},
			[b]: {
				id: a.Xh.Aux,
				role: a.Xh.Aux,
				redirectionId: a.sp.Aux,
				localizationKey: "common.aux",
				isOutput: !0,
				colors: (0, n.d)(b).colors,
				icon: (0, n.d)(b).icon,
				canBeDisabled: !0,
				waveFormat: a.D0.APO
			},
			[p]: {
				id: a.Xh.ChatCapture,
				role: a.Xh.ChatCapture,
				redirectionId: a.sp.Mic,
				localizationKey: "soundstage.virtualAudioDevice.mic",
				isOutput: !1,
				colors: (0, n.d)(p).colors,
				icon: (0, n.d)(p).icon,
				canBeDisabled: !1,
				waveFormat: a.D0.Lib
			}
		}, w = (r().shape({
			id: r().string.isRequired,
			localizationKey: r().string,
			isOutput: r().bool,
			getThemeColor: r().func,
			icon: r().element
		}), "capture"), C = "render", I = "multimedia", M = "communications", x = "all", L = -1, F = "ONBOARDING_DEVICE_SELECTION_SLIDE", P = [
			F,
			"ONBOARDING_FALLBACK_DEVICE_SLIDE",
			"ONBOARDING_OPTIMIZE_SLIDE"
		], N = "enabled", U = "ErrorLoadingPage", k = "StartupLoadingPage", B = {
			id: r().string.isRequired,
			friendlyName: r().string.isRequired,
			channels: r().number.isRequired,
			role: r().oneOf([
				p,
				R,
				m,
				h,
				b,
				v,
				q
			]).isRequired,
			defaultRole: r().oneOf([
				I,
				M,
				"console",
				x,
				"none"
			]).isRequired,
			dataFlow: r().oneOf([w, C]).isRequired
		}, W = (r().shape(B), r().shape({
			...B,
			streamRedirectionDevice: (e, i, t) => {
				if (null != e[i]) return new Error("`" + i + "` must be null on non-VAD audio device component `" + t + "`");
			}
		}));
		r().shape({
			...B,
			streamRedirectionDevice: W
		}), r().shape({
			id: r().string.isRequired,
			name: r().string.isRequired,
			virtualAudioDevice: r().string.isRequired,
			data: r().object.isRequired,
			isFavorite: r().bool.isRequired,
			favoritedAt: r().string,
			schemaVersion: r().number.isRequired,
			isPreset: r().bool.isRequired,
			defaultData: r().object.isRequired,
			image: r().string.isRequired,
			releaseVersion: r().string
		}), r().shape({
			enabled: r().bool.isRequired,
			frequency: r().number.isRequired,
			gain: r().number.isRequired,
			qFactor: r().number.isRequired,
			type: r().oneOf([
				"lowPass",
				"highPass",
				"notchFilter",
				"peakingEQ",
				"lowShelving",
				"highShelving"
			]).isRequired
		}), r().shape({
			id: r().string.isRequired,
			role: r().string.isRequired,
			isPlaying: r().bool.isRequired
		});
		const $ = r().shape({
			settingName: r().string.isRequired,
			enabled: r().bool.isRequired,
			value: r().number.isRequired,
			label: r().string
		}), z = (r().shape({
			bassBoost: $,
			voiceClarity: $,
			trebleBoost: $
		}), r().shape({
			isGlowEffectEnabled: r().bool.isRequired,
			onClick: r().func.isRequired,
			color: r().string.isRequired
		}), r().shape({
			enabled: r().string.isRequired,
			value: r().string.isRequired
		}), r().shape({
			id: r().string.isRequired,
			isSystemSound: r().bool.isRequired,
			processId: r().number.isRequired,
			processName: r().string.isRequired,
			state: r().string.isRequired,
			displayName: r().string.isRequired,
			isRoutingErrorProne: r().bool.isRequired,
			routingErrorDetected: r().bool.isRequired
		}), r().shape({
			id: r().string.isRequired,
			title: r().string.isRequired,
			shortTitle: r().string.isRequired,
			mediaSrc: r().string.isRequired,
			mimeType: r().string.isRequired,
			buttonText: r().string.isRequired,
			buttonLink: r().string.isRequired
		}), "mixer"), X = "gaming", V = "chat", K = "media", j = "aux", H = "microphone", Y = "config/v1/import", Z = r().shape({
			id: r().string.isRequired,
			label: r().string.isRequired,
			isActive: r().bool.isRequired,
			isSteelseriesWirelessSupported: r().bool.isRequired,
			isSteelseriesWirelessConnected: r().bool.isRequired,
			excludedRoles: r().arrayOf(r().string)
		}).isRequired;
		r().shape({
			[S]: r().arrayOf(Z),
			[y]: r().arrayOf(Z),
			[O]: r().arrayOf(Z),
			[E]: r().arrayOf(Z),
			[A]: r().arrayOf(Z)
		}), o.A, d.A.colors.GREY_PRIMARY_100;
	},
	77133: (e, i, t) => {
		t.d(i, {
			fy: () => n,
			wd: () => r
		});
		var s = t(73180);
		const r = (e, i) => {
			const t = (0, s.registerDeviceEventListener)(e, (({ connectionEvent: e }) => {
				e && i();
			}));
			return () => {
				(0, s.unregisterDeviceEventListener)(t);
			};
		}, n = (e, i) => {
			const t = (0, s.registerDeviceEventListener)(e, (({ batteryEvent: e }) => {
				e && i(e);
			}));
			return () => {
				(0, s.unregisterDeviceEventListener)(t);
			};
		};
	}
}]);
//# sourceMappingURL=918.js.map
