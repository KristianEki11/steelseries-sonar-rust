!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "56769efa-7ad3-4213-a484-4e7b7fd3c8a1", e._sentryDebugIdIdentifier = "sentry-dbid-56769efa-7ad3-4213-a484-4e7b7fd3c8a1");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[542], {
	2277: (e, t, n) => {
		n.d(t, {
			Ei: () => u,
			VQ: () => d,
			W1: () => T,
			q8: () => O,
			qq: () => _
		});
		var o = n(25508), a = n(2543), i = n(93750), s = n(69874), r = n(78442);
		const c = (e) => e.soundstage.fallback.lists, d = (e) => e.soundstage.fallback.fallbackListsFetched, u = ((0, o.Mz)(c, ((e) => {
			const t = Object.values(e).flat();
			return (0, a.uniqBy)(t, "id");
		})), (0, o.Mz)(c, ((e, t) => t), ((e, t) => e[t]))), l = (0, o.Mz)([u], ((e) => {
			const [t, n] = (0, a.partition)(e, "isExcluded");
			return {
				includedDevices: n,
				excludedDevices: t
			};
		})), E = (0, o.Mz)([l], ((e) => e.includedDevices)), S = (0, o.Mz)([l], ((e) => e.excludedDevices)), _ = ((0, o.Mz)([E], ((e) => e.filter(((e) => e.isActive)))), (0, o.Mz)([S], ((e) => e.filter(((e) => e.isActive)))), (e) => e.soundstage.fallback.selectedTabId), A = (0, o.Mz)(i.Xc, ((e) => r.g.filter(((t) => !t.canBeDisabled || (null == e ? void 0 : e.some(((e) => e.role === t.id))))))), g = (0, o.Mz)(s.tl, i.Xc, ((e, t) => r.g.filter(((n) => e ? n.showOnLinked || n.canBeDisabled && !t.some(((e) => e.role === n.id)) : n.showOnUnlinked)))), p = (0, o.Mz)(A, g, ((e, t) => null == e ? void 0 : e.filter(((e) => null == t ? void 0 : t.includes(e))))), T = (0, o.Mz)(p, ((e) => null == e ? void 0 : e.map(((e) => e.id)))), O = (e) => e.soundstage.fallback.isAdvancedDeviceManagerOpen;
	},
	3114: (e, t, n) => {
		n.d(t, {
			$L: () => S,
			CR: () => r,
			Jx: () => l,
			QU: () => d,
			YL: () => u,
			ah: () => a,
			jQ: () => E,
			kt: () => i,
			oQ: () => s,
			r_: () => o,
			ud: () => c,
			vJ: () => _
		});
		const o = "SET_DEVICES";
		function a(e) {
			return {
				type: o,
				devices: e
			};
		}
		const i = "RELOAD_CONNECTED_DEVICES";
		function s() {
			return { type: i };
		}
		const r = "SET_NUMBER_OF_CONNECTED_AND_DISABLED_DEVICES";
		function c(e) {
			return {
				type: r,
				numberOfConnectedAndDisabledDevices: e
			};
		}
		const d = "SET_NUMBER_OF_CONNECTED_FIRST_TIME_DEVICES";
		function u(e) {
			return {
				type: d,
				numberOfConnectedFirstTimeDevices: e
			};
		}
		const l = "SET_CANVAS_TRANSLATION_OF_DEVICE", E = "SET_NUMBER_OF_ALL_DEVICES";
		function S(e) {
			return {
				type: E,
				numberOfAllDevices: e
			};
		}
		const _ = "HIDE_DEVICE_SUPPORT_NOTE";
	},
	4953: (e, t, n) => {
		n.d(t, { Q: () => o });
		const o = "ssgg";
	},
	5337: (e, t, n) => {
		n.d(t, { bT: () => o });
		const o = (e, t) => e.soundstage.audioMeters[t].id;
	},
	6621: (e, t, n) => {
		n.d(t, {
			BI: () => a,
			vl: () => i
		});
		var o = n(23791);
		const a = () => `https://${(0, o.momentsHttpServer)()}/moments/analytics/track`, i = () => `https://${(0, o.momentsHttpServer)()}/moments/createMontage`;
	},
	6935: (e, t, n) => {
		n.d(t, {
			BI: () => r,
			ox: () => d,
			pY: () => i
		});
		var o = n(55881), a = n(48469);
		async function i(e) {
			const t = new URLSearchParams();
			t.append("email", e), t.append("source", "gg-giveaways");
			const { data: n } = await o.y.post(a.Ey, null, {
				headers: {
					"Content-Type": "application/x-www-form-urlencoded",
					"X-Requested-With": "XMLHttpRequest"
				},
				body: t
			});
			return n;
		}
		const s = "giveaways.showNewsletter";
		function r() {
			const e = localStorage.getItem(s);
			return "true" === e || null === e;
		}
		const c = "giveaways.showNewsletterSuccess";
		function d() {
			return "true" === localStorage.getItem(c);
		}
	},
	7695: (e, t, n) => {
		n.d(t, {
			$f: () => s,
			O2: () => r,
			hG: () => i
		});
		var o = n(55881), a = n(3423);
		async function i() {
			const { data: e } = await o.y.get((0, a.vP)());
			return e.subApps || {};
		}
		async function s(e, t) {
			const { data: n } = await o.y.post((0, a.wJ)(), {
				name: e,
				isEnabled: t
			});
			return n;
		}
		async function r(e) {
			const { data: t } = await o.y.post((0, a.vP)(), {
				name: e.name,
				isEnabled: e.isEnabled,
				isMacSupported: e.isMacSupported,
				isWindowsSupported: e.isWindowsSupported,
				executableName: e.executableName,
				toggleViaSettings: e.toggleViaSettings,
				autoStart: e.autoStart
			});
			return t;
		}
	},
	7974: (e, t, n) => {
		n.d(t, {
			Gv: () => c,
			s4: () => r
		});
		var o = n(2543), a = n(25508), i = n(91750);
		const s = (0, a.Mz)([i._w, (e) => e.bloom.effects.effects], ((e, t) => t.filter(((t) => t.layer === e)))), r = (e, t) => s(e).find(((e) => e.id === t)), c = (e, t) => {
			const n = t.map(((t) => ((e, t) => {
				const n = s(e).filter(((e) => e.zones.includes(t)));
				return n.length > 1 && console.log("found multiple effects", n), n[0];
			})(e, t))).filter(((e) => void 0 !== e));
			return (0, o.unionBy)(n, ((e) => e.id));
		};
	},
	8566: (e, t, n) => {
		n.d(t, {
			B7: () => a,
			LD: () => o,
			O8: () => i,
			qD: () => s
		});
		const o = "SET_DEVICE_MOVEMENT_DRAG_OFFSET", a = "REMOVE_DEVICE_MOVEMENT_DRAG_OFFSET", i = "SET_DEVICE_MOVEMENT_CURRENT_DRAGGED_DEVICE", s = "REMOVE_DEVICE_MOVEMENT_CURRENT_DRAGGED_DEVICE";
	},
	9368: (e, t, n) => {
		n.d(t, {
			D9: () => a,
			Gi: () => o,
			VY: () => r,
			X9: () => s,
			s8: () => i
		});
		const o = "SUBSCRIBE_TO_GIVEAWAYS_NEWSLETTER", a = "SET_DISPLAY_GIVEAWAYS_NEWSLETTER";
		function i(e) {
			return {
				type: a,
				shouldDisplay: e
			};
		}
		const s = "SET_DISPLAY_GIVEAWAYS_NEWSLETTER_SUCCESS";
		function r(e) {
			return {
				type: s,
				shouldDisplay: e
			};
		}
	},
	9413: (e, t, n) => {
		n.d(t, {
			AQ: () => E,
			EJ: () => s,
			Me: () => p,
			Rl: () => r,
			VX: () => u,
			Xr: () => a,
			cN: () => A,
			dB: () => i,
			eS: () => _,
			fc: () => o,
			lr: () => l,
			oL: () => c,
			sq: () => S,
			ub: () => T,
			wg: () => d,
			yY: () => g
		});
		const o = "OPEN_CLIP_FOR_EDITING", a = "CLOSE_EDITOR", i = "SET_SHARE_DETAILS_OPEN";
		function s(e) {
			return {
				type: i,
				value: e
			};
		}
		const r = "SET_REMOVE_EFFECT_MODAL_OPEN", c = "SET_IS_EFFECTS_NUDGE_VISIBLE", d = "SET_FULL_SCREEN", u = "TAKE_SCREENSHOT", l = "TAKE_SCREENSHOT_SUCCESS";
		function E(e) {
			return {
				type: l,
				path: e
			};
		}
		const S = "CREATE_TRIM", _ = "CREATE_TRIM_FINISH";
		function A() {
			return { type: _ };
		}
		const g = "ADD_NON_LOADED_EFFECT", p = "CREATE_TRIM_RESET";
		function T(e) {
			return {
				type: p,
				trimId: e
			};
		}
	},
	9581: (e, t, n) => {
		n(75942), n(18284), n(55881), n(47864);
	},
	11317: (e, t, n) => {
		n.d(t, {
			$q: () => V,
			A4: () => G,
			AN: () => d,
			BQ: () => S,
			B_: () => u,
			Dc: () => y,
			Gx: () => l,
			Ii: () => i,
			N2: () => C,
			Nx: () => _,
			Ps: () => U,
			RD: () => r,
			Sk: () => p,
			WY: () => f,
			XW: () => A,
			Zy: () => P,
			bv: () => s,
			bw: () => o,
			dR: () => m,
			du: () => w,
			gh: () => h,
			ky: () => I,
			lf: () => N,
			lj: () => c,
			mb: () => R,
			mq: () => D,
			r5: () => E,
			u5: () => L,
			uZ: () => O,
			uo: () => g,
			v3: () => T,
			vC: () => M,
			wf: () => a,
			zv: () => v
		});
		const o = "SONAR_FETCH_REDIRECTIONS";
		function a() {
			return { type: o };
		}
		const i = "SONAR_SET_REDIRECTION", s = "SONAR_SET_CLASSIC_RENDER_REDIRECTIONS", r = "SONAR_UPDATE_CLASSIC_REDIRECTIONS";
		function c(e) {
			return {
				type: r,
				redirections: e
			};
		}
		const d = "SONAR_REDIRECTION_IS_ENABLED", u = "SONAR_FETCH_STREAM_MONITORING_STATE";
		function l() {
			return { type: u };
		}
		const E = "SONAR_SET_STREAM_MONITORING_STATE", S = "SONAR_FETCH_STREAM_MONITORING_LOCK_STATE";
		function _() {
			return { type: S };
		}
		const A = "SONAR_FETCH_STREAMER_OUTPUT_SETTINGS";
		function g() {
			return { type: A };
		}
		const p = "SONAR_SET_STREAMER_OUTPUT_VOLUME", T = "SONAR_SET_STREAMER_MASTER_VOLUME", O = "SONAR_SET_STREAMER_MASTER_MUTE", m = "SONAR_SET_STREAMER_OUTPUT_MUTE", I = "SONAR_UPDATE_STREAMER_OUTPUT_SETTINGS";
		function N(e) {
			return {
				type: I,
				streamerOutputSettings: e
			};
		}
		const D = "SONAR_FETCH_CLASSIC_OUTPUT_SETTINGS";
		function C() {
			return { type: D };
		}
		const R = "SONAR_SET_CLASSIC_MASTER_VOLUME", M = "SONAR_SET_CLASSIC_VOLUME", v = "SONAR_SET_CLASSIC_MASTER_MUTE", f = "SONAR_SET_CLASSIC_MUTE", L = "SONAR_UPDATE_CLASSIC_VOLUME_SETTINGS";
		function y(e) {
			return {
				type: L,
				classicOutputSettings: e
			};
		}
		const P = "SONAR_SET_DEVICE_VOLUME", G = "SONAR_FETCH_DEVICE_VOLUMES";
		function h() {
			return { type: G };
		}
		const U = "SONAR_UPDATE_DEVICE_VOLUMES";
		function w(e) {
			return {
				type: U,
				deviceVolumes: e
			};
		}
		const V = "SONAR_SET_PREFERRED_DEVICE_AS_TARGET";
	},
	11622: (e, t, n) => {
		n.d(t, {
			F8: () => i,
			FY: () => r,
			OZ: () => u,
			SU: () => d,
			ZB: () => s,
			t8: () => c
		});
		var o = n(25508), a = n(2543);
		const i = (e, t) => (0, a.values)(e.soundstage.configs.configs[t]), s = (e) => e.soundstage.configs.configsFetched, r = (e) => e.soundstage.configs.selectedConfigFetched, c = (e, t, n) => e.soundstage.configs.configs[t][n], d = (e, t) => e.soundstage.configs.selectedConfigs[t], u = (0, o.Mz)([i], ((e) => e.filter(((e) => e.isFavorite))));
		(0, o.Mz)(((e) => e.soundstage.configs.options), ((e, t) => t), ((e, t) => e[t]));
	},
	11682: (e, t, n) => {
		n.d(t, {
			Ak: () => u,
			DW: () => s,
			W3: () => d,
			WI: () => o,
			f4: () => E,
			l6: () => r,
			oc: () => i,
			q0: () => a,
			qK: () => l,
			vT: () => c
		});
		const o = "SONAR_SET_MIC_AUDIO_PATH", a = "SONAR_GET_MIC_AUDIO_PATH", i = "SONAR_GET_DEVICE_OUT_DATA";
		function s() {
			return { type: i };
		}
		const r = "SONAR_GET_MIC_VOLUME_SETTING", c = "SONAR_SET_MIC_VOLUME_SETTING", d = "SONAR_GET_MIC_MUTE_SETTING", u = "SONAR_SET_MIC_MUTE_SETTING", l = "SONAR_UPDATE_MIC_DEVICE_OUT_SETTINGS";
		function E(e) {
			return {
				type: l,
				audioPath: e.feature,
				volumeSetting: e.volume,
				muteSetting: e.mute
			};
		}
	},
	11944: (e, t, n) => {
		n.d(t, {
			$j: () => d,
			Gn: () => l,
			I5: () => A,
			Yk: () => u,
			eT: () => i,
			iz: () => a,
			kW: () => r,
			lD: () => c,
			oY: () => E,
			ww: () => s,
			xI: () => S,
			y5: () => _
		});
		var o = n(23791);
		const a = () => new Promise(((e, t) => {
			let n = 0;
			const a = function() {
				return (0, o.isPrismSyncV2ServerResolved)() ? e() : (n++, n >= 30 ? t("Unable to resolve PrismSync V2 server") : void setTimeout(a, 1e3));
			};
			a();
		})), i = () => (0, o.prismSyncV2HttpServer)(), s = () => `https://${i()}/devices/count`, r = () => `https://${i()}/devices/connected`, c = () => `https://${i()}/devices/connected/includeDisabled/count`, d = () => `https://${i()}/presets`, u = () => `https://${i()}/configs`, l = () => `wss://${(0, o.prismSyncWebsocketServer)()}`, E = () => `https://${i()}/settings`, S = () => `https://${i()}/devices/firstTimeConnections/count`, _ = () => `https://${i()}/devices/firstTimeConnections/clear`, A = () => `https://${i()}/multimediaDevices`;
	},
	12432: (e, t, n) => {
		n.d(t, {
			oO: () => s,
			rn: () => i
		});
		var o = n(25508), a = n(76808);
		const i = (e) => e.soundstage.devicesOnboarding.currentOnboardingStep, s = (0, o.Mz)(i, ((e) => e === a.LR[a.LR.length - 1]));
	},
	12850: (e, t, n) => {
		n.d(t, {
			ME: () => o,
			Vs: () => c,
			dS: () => i,
			fu: () => s,
			jK: () => r,
			rL: () => d,
			sL: () => u,
			vW: () => a
		});
		const o = "INIT_CREATE_MONTAGE", a = "REMOVE_PENDING_MONTAGE";
		function i(e) {
			return {
				type: a,
				idSession: e
			};
		}
		const s = "CREATE_MONTAGE_SUCCESS";
		function r(e) {
			return {
				type: s,
				montageSession: e
			};
		}
		const c = "CREATE_MONTAGE_FAILED";
		function d(e) {
			return {
				type: c,
				idSession: e
			};
		}
		const u = "REMOVE_MONTAGE_SESSION";
	},
	13333: (e, t, n) => {
		n.d(t, { _l: () => o });
		const o = (e, t) => {
			const n = e.soundstage.acousticEchoCanceling.aec.find(((e) => e.id === t));
			return void 0 === n ? {
				id: t,
				state: !1,
				isSync: !0
			} : n;
		};
	},
	13427: (e, t, n) => {
		n.d(t, {
			FH: () => a,
			Ro: () => d,
			Ux: () => s,
			VM: () => i,
			dy: () => o,
			eG: () => r,
			qO: () => c
		});
		const o = "CHECKING", a = "DOWNLOADING", i = "FAILURE", s = "INSTALLING", r = "PENDING", c = "SUCCESS", d = "UP_TO_DATE";
	},
	14233: (e, t, n) => {
		n.d(t, { Ay: () => l });
		var o = n(20038), a = n(38289);
		n(94856), n(62976);
		const i = {
			isOpen: !1,
			selectedTab: a.vb.All
		}, s = (0, o.Z0)({
			name: "gameLibrary",
			initialState: i,
			reducers: {
				setSelectedGameLibraryTab(e, t) {
					e.selectedTab = t.payload;
				},
				setIsGameLibraryOpen(e, t) {
					e.isOpen = t.payload;
				}
			},
			selectors: {
				getIsGameLibraryOpen: (e) => e.isOpen,
				getSelectedTab: (e) => e.selectedTab
			}
		}), { setSelectedGameLibraryTab: r, setIsGameLibraryOpen: c } = s.actions, { getIsGameLibraryOpen: d, getSelectedTab: u } = s.getSelectors(((e) => s.selectSlice(e.loadouts))), l = s.reducer;
	},
	14678: (e, t, n) => {
		n.d(t, {
			Wi: () => S,
			X8: () => T
		});
		var o = n(25508), a = n(93750), i = n(11622), s = n(51759), r = n(54917), c = n(85884), d = n(2277), u = n(13593), l = n(76808), E = n(27434);
		const S = (e) => e.soundstage.app.mode, _ = (0, o.Mz)(u.Sy, ((e) => {
			var t;
			return (null === (t = e[E.O.Sonar]) || void 0 === t ? void 0 : t.isBeingEnabled) || !1;
		})), A = (0, o.Mz)(u.hG, ((e) => {
			var t;
			return (null === (t = e[E.O.Sonar]) || void 0 === t ? void 0 : t.isEnabled) || !1;
		})), g = (0, o.Mz)(u.hG, ((e) => {
			var t;
			return null === (t = e[E.O.Sonar]) || void 0 === t ? void 0 : t.exitCode;
		})), p = (e) => (0, u.wd)(e, E.O.Sonar), T = (0, o.Mz)(u.hG, ((e) => {
			var t;
			return null === (t = e[E.O.Sonar]) || void 0 === t ? void 0 : t.isReady;
		})), O = (0, o.Mz)(g, ((e) => e !== l.Mw)), m = (0, o.Mz)(u.hG, a.fm, i.ZB, i.FY, s.hs, ((e) => e.soundstage.app.modeFetched), c.O8, c.rQ, d.VQ, ((e, t, n, o, a, i, s, r, c) => {
			var d;
			return (null === (d = e[E.O.Sonar]) || void 0 === d ? void 0 : d.isReady) && t && n && o && a && i && s && r && c;
		})), I = ((0, o.Mz)(a.fm, T, r.NL, ((e, t, n) => e && t && n)), (0, o.Mz)(A, p, _, ((e, t, n) => !e && t && !n)));
		(0, o.Mz)(O, A, I, s.sq, s.rF, s.hs, ((e, t, n, o, a, i) => !(e || n || t && (!i || o || a)))), (0, o.Mz)(O, p, A, m, s.sq, r.NL, ((e, t, n, o, a, i) => e || t || n && (!o || !a && !i))), (0, o.Mz)(O, p, A, m, ((e, t, n, o) => e ? l.Ul : t || n && !o ? l.dR : void 0)), (0, o.Mz)(((e, t) => t), s.Mt, O, ((e, t, n) => !(e && t || n)));
	},
	15033: (e, t, n) => {
		n.d(t, {
			ND: () => Ne,
			Ni: () => Ce,
			Nx: () => Me,
			U$: () => Re,
			UW: () => De
		}), n(82281), n(45834);
		var o = n(40866), a = n.n(o);
		const i = "momentsCapture", s = "momentsToggleMic", r = "momentsToggleDesktopCaptureMode", c = "momentsEnabled", d = "momentsToggleReactionClip", u = "sonarMasterVolumeUp", l = "sonarMasterVolumeDown", E = "sonarMasterVolumeMute", S = "sonarMicVolumeUp", _ = "sonarMicVolumeDown", A = "sonarMicVolumeMute", g = "sonarChatVolumeUp", p = "sonarChatVolumeDown", T = "sonarChatVolumeMute", O = "sonarMediaVolumeUp", m = "sonarMediaVolumeDown", I = "sonarMediaVolumeMute", N = "sonarGameVolumeUp", D = "sonarGameVolumeDown", C = "sonarGameVolumeMute", R = "sonarAuxVolumeUp", M = "sonarAuxVolumeDown", v = "sonarAuxVolumeMute", f = "sonarGamePreviousDevice", L = "sonarGameNextDevice", y = "sonarChatPreviousDevice", P = "sonarChatNextDevice", G = "sonarMediaPreviousDevice", h = "sonarMediaNextDevice", U = "sonarAuxPreviousDevice", w = "sonarAuxNextDevice", V = "sonarMicPreviousDevice", b = "sonarMicNextDevice", F = "sonarStreamer", B = F + "MasterMonitorVolumeUp", z = F + "MasterMonitorVolumeDown", k = F + "MasterMonitorVolumeMute", x = F + "MasterStreamVolumeUp", W = F + "MasterStreamVolumeDown", H = F + "MasterStreamVolumeMute", q = F + "MicMonitorVolumeUp", Y = F + "MicMonitorVolumeDown", $ = F + "MicMonitorVolumeMute", Q = F + "MicStreamVolumeUp", K = F + "MicStreamVolumeDown", Z = F + "MicStreamVolumeMute", j = F + "ChatMonitorVolumeUp", X = F + "ChatMonitorVolumeDown", J = F + "ChatMonitorVolumeMute", ee = F + "ChatStreamVolumeUp", te = F + "ChatStreamVolumeDown", ne = F + "ChatStreamVolumeMute", oe = F + "MediaMonitorVolumeUp", ae = F + "MediaMonitorVolumeDown", ie = F + "MediaMonitorVolumeMute", se = F + "MediaStreamVolumeUp", re = F + "MediaStreamVolumeDown", ce = F + "MediaStreamVolumeMute", de = F + "GameMonitorVolumeUp", ue = F + "GameMonitorVolumeDown", le = F + "GameMonitorVolumeMute", Ee = F + "GameStreamVolumeUp", Se = F + "GameStreamVolumeDown", _e = F + "GameStreamVolumeMute", Ae = F + "AuxMonitorVolumeUp", ge = F + "AuxMonitorVolumeDown", pe = F + "AuxMonitorVolumeMute", Te = F + "AuxStreamVolumeUp", Oe = F + "AuxStreamVolumeDown", me = F + "AuxStreamVolumeMute", Ie = "quicksetSwitchProfile", Ne = Ie + "1", De = Ie + "2", Ce = Ie + "3", Re = Ie + "4", Me = Ie + "5", ve = "performanceCoachGameClient", fe = {
			[i]: 0,
			[s]: 1,
			[r]: 2,
			[c]: 3,
			[d]: 58,
			[u]: 4,
			[l]: 5,
			[E]: 6,
			[S]: 7,
			[_]: 8,
			[A]: 9,
			[g]: 10,
			[p]: 11,
			[T]: 12,
			[O]: 13,
			[m]: 14,
			[I]: 15,
			[N]: 16,
			[D]: 17,
			[C]: 18,
			[R]: 19,
			[M]: 20,
			[v]: 21,
			[B]: 22,
			[z]: 23,
			[k]: 24,
			[x]: 25,
			[W]: 26,
			[H]: 27,
			[q]: 28,
			[Y]: 29,
			[$]: 30,
			[Q]: 31,
			[K]: 32,
			[Z]: 33,
			[j]: 34,
			[X]: 35,
			[J]: 36,
			[ee]: 37,
			[te]: 38,
			[ne]: 39,
			[oe]: 40,
			[ae]: 41,
			[ie]: 42,
			[se]: 43,
			[re]: 44,
			[ce]: 45,
			[de]: 46,
			[ue]: 47,
			[le]: 48,
			[Ee]: 49,
			[Se]: 50,
			[_e]: 51,
			[Ae]: 52,
			[ge]: 53,
			[pe]: 54,
			[Te]: 55,
			[Oe]: 56,
			[me]: 57,
			[f]: 59,
			[L]: 60,
			[y]: 61,
			[P]: 62,
			[G]: 63,
			[h]: 64,
			[U]: 65,
			[w]: 66,
			[V]: 67,
			[b]: 68,
			[Ne]: 69,
			[De]: 70,
			[Ce]: 71,
			[Re]: 72,
			[Me]: 73,
			[ve]: 74
		};
		a()(fe);
	},
	15970: (e, t, n) => {
		n.d(t, {
			$z: () => l,
			DO: () => s,
			F$: () => u,
			G6: () => d,
			MU: () => o,
			VG: () => a,
			au: () => i,
			dJ: () => _,
			kn: () => r,
			xy: () => c,
			zE: () => S,
			zh: () => E
		});
		const o = "SELECT_MOVE_TOOL", a = "DESELECT_MOVE_TOOL", i = "SELECT_ZONE_SELECTION_TOOL", s = "DESELECT_ZONE_SELECTION_TOOL", r = "SELECT_PAN_TOOL", c = "DESELECT_PAN_TOOL", d = "select", u = "pan", l = "move", E = "EXCLUSIVE_SELECT_ZONE_SELECTION_TOOL", S = "EXCLUSIVE_SELECT_MOVE_TOOL", _ = "EXCLUSIVE_SELECT_PAN_TOOL";
	},
	16976: (e, t, n) => {
		n.d(t, {
			$d: () => o,
			iT: () => i,
			xX: () => a
		});
		const o = "SONAR_SET_AEC_LOCAL_STATE", a = "SONAR_SET_AEC_SYNC", i = "SONAR_DISMISS_AEC_POPPER";
	},
	17385: (e, t, n) => {
		n.d(t, {
			Ay: () => _,
			Cn: () => r,
			DY: () => c,
			a3: () => s,
			b0: () => a,
			lI: () => d,
			vK: () => i
		});
		const o = (0, n(20038).Z0)({
			name: "whatsNew",
			initialState: {
				error: void 0,
				release: "",
				contentLoading: !0,
				content: void 0,
				hasBeenViewed: !0
			},
			reducers: {
				setContentSuccess(e, t) {
					e.content = {
						...e.content,
						...t.payload.content
					}, e.contentLoading = !1, e.release = t.payload.content.release, e.hasBeenViewed = t.payload.hasBeenViewed;
				},
				setContentFailure(e, t) {
					e.error = t.payload, e.contentLoading = !1;
				},
				setContentSeenSuccess(e, t) {
					e.hasBeenViewed = t.payload;
				},
				setContentSeenFailure(e, t) {
					e.error = t.payload;
				},
				fetchWhatsNewContent: () => {},
				setContentSeen: (e, t) => {}
			},
			selectors: {
				getRelease: (e) => e.release,
				getWhatsNewContent: (e) => e.content,
				getContentLoading: (e) => e.contentLoading,
				getHasWhatsNewBeenViewed: (e) => e.hasBeenViewed
			}
		}), { setContentSeen: a, setContentSuccess: i, setContentFailure: s, setContentSeenSuccess: r, setContentSeenFailure: c, fetchWhatsNewContent: d } = o.actions, { getRelease: u, getWhatsNewContent: l, getContentLoading: E, getHasWhatsNewBeenViewed: S } = o.selectors, _ = o.reducer;
	},
	19772: (e, t, n) => {
		n.d(t, {
			B1: () => o,
			BU: () => l,
			CK: () => i,
			Dl: () => r,
			Jq: () => s,
			Rd: () => E,
			Sr: () => u,
			of: () => c,
			rw: () => d,
			zY: () => a
		});
		const o = "SONAR_FETCH_DEVICES_APPLICATIONS", a = "SONAR_SET_APP_DEFAULT_ENDPOINT", i = "SONAR_SET_DRAGGED_ITEM", s = "SONAR_RESET_DRAGGED_ITEM", r = "SONAR_OPEN_DEVICE_APPLICATION";
		function c(e) {
			return {
				type: r,
				sessionData: e
			};
		}
		const d = "SONAR_CLOSE_DEVICE_APPLICATION";
		function u(e) {
			return {
				type: d,
				sessionData: e
			};
		}
		const l = "SONAR_UPDATE_DEVICES_APPLICATION";
		function E(e) {
			return {
				type: l,
				sessionData: e
			};
		}
	},
	20121: (e, t, n) => {
		n.d(t, { L: () => o });
		const o = "SONAR_GET_IN_APP_TOAST_CONTENT";
	},
	20152: (e, t, n) => {
		n.d(t, {
			KE: () => i,
			KJ: () => s
		});
		var o = n(55881), a = n(3423);
		async function i(e) {
			const { data: t } = await o.y.get((0, a.qj)() + "/" + e);
			return t.hasContentBeenViewed;
		}
		async function s(e) {
			const { data: t } = await o.y.post((0, a.qj)() + "/" + e);
			return t;
		}
	},
	20320: (e, t, n) => {
		n.d(t, {
			$w: () => p,
			BM: () => D,
			CC: () => l,
			CF: () => L,
			DY: () => O,
			E3: () => d,
			Em: () => m,
			Et: () => a,
			Fh: () => y,
			G3: () => o,
			Jm: () => I,
			LX: () => g,
			Nc: () => f,
			S4: () => _,
			V4: () => i,
			_K: () => M,
			_T: () => A,
			b8: () => R,
			gg: () => S,
			go: () => N,
			iu: () => C,
			jg: () => T,
			kC: () => u,
			l$: () => r,
			mT: () => s,
			mn: () => v,
			sg: () => c,
			z7: () => E
		});
		const o = "SONAR_IS_FALLBACK_ENABLED";
		function a() {
			return { type: o };
		}
		const i = "SONAR_SET_IS_FALLBACK_ENABLED";
		function s(e) {
			return {
				type: i,
				updatedValue: e
			};
		}
		const r = "SONAR_IS_WIRELESS_DEVICE_CONNECTION_TRIGGER_ENABLED";
		function c() {
			return { type: r };
		}
		const d = "SONAR_SET_IS_WIRELESS_DEVICE_CONNECTION_TRIGGER_ENABLED", u = "SONAR_IS_FALLBACK_ON_REBOOT_ENABLED";
		function l() {
			return { type: u };
		}
		const E = "SONAR_SET_IS_FALLBACK_ON_REBOOT_ENABLED", S = "SONAR_SET_SHOW_ACTIVE_FALLBACK_DEVICES_ONLY", _ = "SONAR_GET_FALLBACK_LISTS";
		function A() {
			return { type: _ };
		}
		const g = "SONAR_INCLUDE_DEVICE_FALLBACK", p = "SONAR_EXCLUDE_DEVICE_FALLBACK", T = "SONAR_MOVE_FALLBACK_INCLUDED_DEVICE", O = "SONAR_UPDATE_FALLBACK";
		function m(e) {
			return {
				type: O,
				fallbackList: e
			};
		}
		const I = "SONAR_UPDATE_ALL_FALLBACK_LISTS";
		function N(e) {
			return {
				type: I,
				lists: e
			};
		}
		const D = "SONAR_INCLUDE_DEVICE_FALLBACK_IN_ALL", C = "SONAR_EXCLUDE_DEVICE_FALLBACK_FROM_ALL", R = "SONAR_MOVE_FALLBACK_INCLUDED_DEVICE_IN_ALL", M = "SONAR_SELECT_DEVICE_MANAGER_TAB", v = "SONAR_SET_DEVICE_MANAGER_OPENED";
		function f(e) {
			return {
				type: v,
				isOpen: e
			};
		}
		const L = "SONAR_SET_DEVICE_MANAGER_ONBOARDING_OPENED", y = "SONAR_SET_DEVICE_MANAGER_CLOSE_ESC";
	},
	20562: (e, t, n) => {
		n.d(t, {
			Vh: () => a,
			xl: () => o
		});
		const o = "PreviousDevice", a = "NextDevice";
	},
	20748: (e, t, n) => {
		n.d(t, {
			H$: () => i,
			QT: () => s,
			VH: () => d,
			iW: () => c,
			or: () => r,
			v4: () => a,
			vG: () => o
		});
		const o = "UPDATE_SETTING", a = "FETCH_PRISM_SETTINGS";
		function i() {
			return { type: a };
		}
		const s = "SET_AUDIOVISUALIZER_AMPLITUDE";
		function r(e) {
			return {
				type: s,
				value: e
			};
		}
		const c = "SET_AUDIOVISUALIZER_PREFERRED_VAD";
		function d(e) {
			return {
				type: c,
				value: e
			};
		}
	},
	21396: (e, t, n) => {
		n.d(t, {
			R$: () => r,
			df: () => i,
			dz: () => a,
			ii: () => o,
			pc: () => s,
			zI: () => c
		});
		const o = (e) => e.bloom.lightingPreview.previewAnimation.frameIndex, a = (e) => e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.frameCount, i = (e) => e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.delayMs, s = (e) => {
			const t = e.bloom.lightingPreview.previewAnimation.frameIndex;
			return e.bloom.lightingPreview.previewAnimation.cachedLightingPreview && e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.frames && e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.frames[t] ? e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.frames[t] : {};
		}, r = (e) => e.bloom.lightingPreview.currentlyPreviewing, c = (e) => e.bloom.lightingPreview.previewAnimation.cachedLightingPreview.configId;
	},
	22566: (e, t, n) => {
		n.d(t, {
			Fj: () => u,
			Sq: () => r,
			Xr: () => i,
			f0: () => d,
			mX: () => s,
			wv: () => c
		});
		var o = n(92627), a = n(11944);
		async function i() {
			await (0, a.iz)();
			const { data: e } = await o.y.get((0, a.kW)());
			return e;
		}
		async function s() {
			await (0, a.iz)();
			const { data: e } = await o.y.get((0, a.lD)());
			return e;
		}
		async function r() {
			await (0, a.iz)();
			const { data: e } = await o.y.get((0, a.ww)());
			return e;
		}
		async function c() {
			await (0, a.iz)();
			const { data: e } = await o.y.get((0, a.xI)());
			return e;
		}
		async function d() {
			await (0, a.iz)();
			const { data: e } = await o.y.post((0, a.y5)());
			return e;
		}
		async function u() {
			await (0, a.iz)();
			const { data: e } = await o.y.get((0, a.I5)());
			return e;
		}
	},
	24145: (e, t, n) => {
		n.d(t, {
			GE: () => i,
			Hv: () => o,
			Mh: () => s,
			bO: () => a
		});
		const o = "SOUNDSTAGE_START_RECORDING", a = "SOUNDSTAGE_STOP_RECORDING", i = "SOUNDSTAGE_UPDATE_RECORDING_STATE";
		function s() {
			return { type: i };
		}
	},
	24341: (e, t, n) => {
		n.d(t, { A: () => r });
		var o = n(20038), a = n(20258);
		const i = (0, o.Z0)({
			name: "pinnableTab",
			initialState: [],
			reducers: {},
			extraReducers(e) {
				e.addCase(a.I.fulfilled, ((e, t) => t.payload));
			},
			selectors: { getPinnableTabs: (e) => e }
		}), { getPinnableTabs: s } = i.getSelectors(((e) => i.selectSlice(e.gg))), r = i.reducer;
	},
	24900: (e, t, n) => {
		n.d(t, {
			Fj: () => i,
			Mz: () => r,
			N: () => d,
			RF: () => s,
			S3: () => o,
			Vv: () => l,
			Y: () => E,
			_x: () => c,
			dU: () => S,
			n0: () => u,
			wH: () => a
		});
		const o = "LOGIN", a = "SET_IS_LOGGING_IN";
		function i(e) {
			return {
				type: a,
				isLoggingIn: e
			};
		}
		const s = "LOGIN_ERROR";
		function r(e) {
			return {
				type: s,
				loginError: e
			};
		}
		const c = "LOGIN_SUCCESS", d = "CLEAR_LOGIN_ERROR";
		function u() {
			return { type: d };
		}
		const l = "ABORTING_LOGIN_MODAL", E = "VERIFY_LOGIN_SUCCESS", S = "ABORTING_VERIFY_LOGIN_MODAL";
	},
	25270: (e, t, n) => {
		n.d(t, {
			Dz: () => i,
			Fp: () => o,
			Gl: () => E,
			LD: () => u,
			Lh: () => l,
			Qb: () => g,
			Sj: () => S,
			TM: () => A,
			av: () => c,
			be: () => a,
			cQ: () => s,
			k4: () => r,
			kE: () => _,
			wT: () => d
		});
		const o = "SONAR_GET_ONBOARDING_STATE";
		function a() {
			return { type: o };
		}
		const i = "SONAR_CLOSE_ONBOARDING";
		function s(e) {
			return {
				type: i,
				isClosed: e
			};
		}
		const r = "SONAR_CONFIGURE_APPLICATION", c = "SONAR_FINISH_ONBOARDING", d = "SONAR_RESET_ONBOARDING";
		function u() {
			return { type: d };
		}
		const l = "SONAR_CONFIRM_ONBOARDING";
		function E(e) {
			return {
				type: l,
				isConfirmed: e
			};
		}
		const S = "SONAR_SET_ONBOARDING_IS_IN_PROGRESS";
		function _(e) {
			return {
				type: S,
				isInProgress: e
			};
		}
		const A = "SONAR_ONBOARDING_SET_IS_FINISHED";
		function g(e) {
			return {
				type: A,
				isFinished: e
			};
		}
	},
	25896: (e, t, n) => {
		n.d(t, {
			Ay: () => S,
			jf: () => d,
			xF: () => u
		});
		var o = n(20038), a = n(76767);
		const i = (0, o.Z0)({
			name: "devices",
			initialState: {
				devices: [],
				loading: !1,
				error: null,
				hasLoadedOnce: !1
			},
			reducers: {},
			extraReducers: (e) => {
				e.addCase(a.zy, ((e) => {
					e.loading = !0, e.error = null;
				})).addCase(a.Xp, ((e, t) => {
					e.loading = !1, e.devices = t.payload, e.hasLoadedOnce = !0;
				})).addCase(a.wj, ((e, t) => {
					e.loading = !1, e.error = t.payload, e.hasLoadedOnce = !0;
				}));
			},
			selectors: {
				getDevices: (e) => e.devices,
				getDeviceById: (e, t) => e.devices.find(((e) => e.id === t)),
				getNumDevices: (e) => e.devices.length,
				getHasNoDevices: (e) => 0 === e.devices.length,
				getHasLoadedDevices: (e) => e.hasLoadedOnce,
				getIsDeviceConnected: (e, t) => {
					const n = e.devices.find(((e) => e.id === t));
					return !!n && 1 === n.connected;
				},
				getDeviceName: (e, t) => {
					const n = e.devices.find(((e) => e.id === t));
					return n ? n.display_name : "Unknown Device";
				}
			}
		}), { getDevices: s, getDeviceById: r, getNumDevices: c, getHasNoDevices: d, getHasLoadedDevices: u, getIsDeviceConnected: l, getDeviceName: E } = i.getSelectors(((e) => i.selectSlice(e.engine))), S = i.reducer;
	},
	26342: (e, t, n) => {
		n.r(t), n.d(t, {
			getFreshStore: () => A,
			getStore: () => _
		});
		var o = n(20038), a = n(85525), i = n(83207), s = n(17470), r = n(98772), c = n(82397), d = n(24900), u = n(38718), l = n(52602);
		function E() {
			const e = (0, o.U1)({
				reducer: i.A,
				devTools: (0, a.yz)(),
				middleware: (e) => {
					const t = e({
						serializableCheck: {
							ignoreState: !0,
							ignoredActions: [d.S3]
						},
						immutableCheck: !1,
						actionCreatorCheck: !0
					});
					if (t.push(r.LP.middleware), t.push(s.d), t.push(u.J.middleware), (0, a.yz)()) {
						const { createLogger: e } = n(79448);
						t.push(e({
							collapsed: (e, t, n) => !n?.error,
							predicate: (e, t) => ![
								c.gM,
								c.Fn,
								c.WY
							].includes(t.type)
						}));
					}
					return t;
				}
			});
			return (0, s.x)(s.d), e;
		}
		const S = E();
		function _() {
			return S;
		}
		function A() {
			return E();
		}
		(0, l.N)();
	},
	27547: (e, t, n) => {
		n.d(t, { C4: () => i });
		var o = n(55881), a = n(47864);
		async function i() {
			return (await o.y.get((0, a.VS)())).data;
		}
	},
	28453: (e, t, n) => {
		n.d(t, {
			Ay: () => u,
			Pu: () => a,
			hU: () => s,
			kb: () => i
		});
		const o = (0, n(20038).Z0)({
			name: "onBoardingDevice",
			initialState: {
				wirelessDeviceConnectionStatus: [],
				shouldEnableEngineAdvancedFeature: !1
			},
			reducers: {
				setWirelessDeviceConnectionStatus: (e, t) => {
					e.wirelessDeviceConnectionStatus = t.payload;
				},
				setWirelessDeviceIsConnected: (e, t) => {
					const n = e.wirelessDeviceConnectionStatus.find(((e) => e.deviceId === t.payload.deviceId));
					n ? n.isConnected = t.payload.isConnected : e.wirelessDeviceConnectionStatus.push(t.payload);
				},
				fetchWirelessDeviceConnectionStatusAction: () => {},
				setShouldEnableEngineAdvancedFeature: (e, t) => {
					e.shouldEnableEngineAdvancedFeature = t.payload;
				}
			},
			selectors: {
				getWirelessDeviceConnectionStatus: (e, t) => e.wirelessDeviceConnectionStatus.find(((e) => e.deviceId === t))?.isConnected,
				getShouldEnableEngineAdvancedFeature: (e) => e.shouldEnableEngineAdvancedFeature
			}
		}), { setWirelessDeviceConnectionStatus: a, setWirelessDeviceIsConnected: i, fetchWirelessDeviceConnectionStatusAction: s, setShouldEnableEngineAdvancedFeature: r } = o.actions, { getWirelessDeviceConnectionStatus: c, getShouldEnableEngineAdvancedFeature: d } = o.getSelectors(((e) => o.selectSlice({ onBoardingDevice: e.onboardingDevice }))), u = o.reducer;
	},
	31026: (e, t, n) => {
		n.d(t, { u0: () => o });
		const o = (e) => e.moments.encodeClip.sessionId;
	},
	31986: (e, t, n) => {
		n.d(t, { L8: () => o });
		const o = (e) => e.soundstage.overlays.settings;
	},
	32813: (e, t, n) => {
		n.d(t, {
			$w: () => l,
			B5: () => u,
			FI: () => i,
			G9: () => r,
			Iz: () => a,
			Sc: () => o,
			Uc: () => s,
			Zl: () => E,
			a$: () => S,
			nw: () => _,
			xp: () => c,
			yh: () => d,
			zl: () => A
		});
		const o = "SAVE_SETTINGS", a = "SAVE_SETTINGS_AND_REGRAB_CLIPS", i = "FETCH_SETTINGS";
		function s() {
			return { type: i };
		}
		const r = "FETCH_AUTO_CLIP_SETTINGS";
		function c() {
			return { type: r };
		}
		const d = "FETCH_REACTION_CLIP_SETTINGS";
		function u() {
			return { type: d };
		}
		const l = "SAVE_AUTO_CLIP_SETTINGS", E = "SAVE_REACTION_CLIP_SETTINGS", S = "FETCH_DESKTOP_MODE_SETTINGS";
		function _() {
			return { type: S };
		}
		const A = "SET_DESKTOP_MODE_SETTING";
	},
	34007: (e, t, n) => {
		n.d(t, {
			Q5: () => i,
			ds: () => a,
			r5: () => s,
			tW: () => o
		});
		const o = "CANCEL_APP_UPDATE", a = "CHECK_FOR_APP_UPDATE", i = "INSTALL_APP_UPDATE", s = "START_APP_UPDATE";
	},
	34059: (e, t, n) => {
		n.d(t, { c: () => o });
		const o = (e) => e.moments.montage.pendingMontages;
	},
	34308: (e, t, n) => {
		n.d(t, {
			BS: () => i,
			Bt: () => S,
			D1: () => p,
			E1: () => d,
			GW: () => M,
			H6: () => C,
			HY: () => D,
			Qi: () => N,
			R$: () => _,
			Sy: () => T,
			VO: () => c,
			fU: () => O,
			fq: () => E,
			gu: () => g,
			hU: () => R,
			kc: () => s,
			mt: () => l,
			n0: () => v,
			og: () => u,
			qo: () => r,
			t5: () => A,
			uz: () => m,
			yB: () => I
		});
		var o = n(3423), a = n(51357);
		async function i() {
			return await (0, a.Jt)((0, o.zK)());
		}
		async function s() {
			return (0, a.bE)((0, o.cM)());
		}
		async function r() {
			return (0, a.bE)((0, o.iq)());
		}
		async function c(e) {
			const { session: t, clipId: n, clipStartPoint: i, clipEndPoint: s, effects: r, clipParams: c, exportPath: d, textBase64s: u, fetchParams: l } = e, E = {
				session: t,
				id: n,
				clip_start_point: i,
				clip_end_point: s,
				effects: r,
				params: c,
				export_path: d,
				textBase64s: u
			};
			return (await (0, a.bE)((0, o.e5)(), E, l)).clip;
		}
		async function d(e, t, n, i, s, r, c) {
			const d = {
				session: e,
				clip_id: n,
				upload_service: t,
				title: i,
				description: s,
				params: r,
				textBase64s: c
			};
			return { url: (await (0, a.bE)((0, o.Tc)(), d)).uploadClip.url };
		}
		async function u(e, t) {
			return await (0, a.bE)((0, o.KX)(), {
				clip_id: e,
				upload_service: t
			});
		}
		async function l() {
			return (await (0, a.Jt)((0, o.wh)())).momentsSettings;
		}
		async function E() {
			return (await (0, a.Jt)((0, o.w$)())).get_autoclip_settings;
		}
		async function S() {
			return (await (0, a.Jt)((0, o.oJ)())).get_autoclip_settings_options;
		}
		async function _(e) {
			return (0, a.bE)((0, o.w$)(), e);
		}
		async function A(e) {
			return (0, a.bE)((0, o.Jg)(), e);
		}
		async function g(e) {
			return (await (0, a.bE)((0, o.wh)(), e)).updateMomentsSettings;
		}
		function p() {
			return (0, a.bE)((0, o.qd)());
		}
		function T() {
			return (0, a.bE)((0, o.$I)());
		}
		async function O(e) {
			const t = await (0, a.bE)((0, o.T1)(), { id: e });
			return await t;
		}
		async function m() {
			return (await (0, a.Jt)((0, o.Zk)())).effectsSchemaVersion;
		}
		function I() {
			return (0, a.Jt)((0, o.gi)());
		}
		async function N() {
			return (await (0, a.Jt)((0, o.M)())).promosContent;
		}
		async function D() {
			return (await (0, a.Jt)((0, o.pi)())).get_desktopmode_settings;
		}
		async function C(e) {
			return (0, a.bE)((0, o.pi)(), e);
		}
		async function R() {
			return (await (0, a.Jt)((0, o.MJ)())).MomentsGamesenseGameNames;
		}
		async function M(e) {
			return (await (0, a.bE)((0, o.xg)(), e)).screenShotPath;
		}
		async function v(e) {
			try {
				return (await (0, a.bE)((0, o.VY)(), e)).clip.id;
			} catch (e) {
				console.log("Trim failed");
			}
		}
	},
	34997: (e, t, n) => {
		n.d(t, { J: () => o });
		const o = "SOUNDSTAGE_CLOSE_FW_UPDATE_MODAL";
	},
	36708: (e, t, n) => {
		n.d(t, { p: () => i });
		var o = n(55881), a = n(47864);
		async function i() {
			return (await o.y.get((0, a.Gg)())).data;
		}
	},
	39564: (e, t, n) => {
		n.d(t, {
			Ay: () => _,
			h6: () => S,
			hr: () => u,
			lW: () => r
		});
		var o = n(20038), a = n(15350);
		n(58309);
		const i = {
			balance: 0,
			state: a.a2.NoDeviceSelected,
			pendingRequestIds: []
		}, s = (0, o.Z0)({
			name: "chatMix",
			initialState: i,
			reducers: {
				setChatMix: (e, t) => {
					e.balance = t.payload.balance, e.state = t.payload.state;
				},
				setChatMixBalance: (e, t) => {
					e.balance = t.payload;
				},
				enqueueRequestId: (e, t) => {
					e.pendingRequestIds.push(t.payload);
				},
				dequeueRequestId: (e, t) => {
					e.pendingRequestIds = e.pendingRequestIds.filter(((e) => e !== t.payload));
				}
			},
			selectors: {
				getChatMixBalance: (e) => e.balance,
				getChatMixState: (e) => e.state,
				isRequestIdEnqueued: (e, t) => e.pendingRequestIds.includes(t)
			}
		}), { setChatMix: r, setChatMixBalance: c, enqueueRequestId: d, dequeueRequestId: u } = s.actions, { getChatMixBalance: l, getChatMixState: E, isRequestIdEnqueued: S } = s.getSelectors(((e) => s.selectSlice(e.loadouts))), _ = s.reducer;
	},
	40007: (e, t, n) => {
		n.d(t, {
			$h: () => a,
			Y5: () => o,
			uj: () => i,
			zv: () => s
		});
		const o = "INITIATE_CLIP_ENCODE", a = "CANCEL_CLIP_ENCODE", i = "ENCODE_ERROR";
		function s(e, t) {
			return {
				type: i,
				errorMessage: t,
				errorType: e
			};
		}
	},
	40321: (e, t, n) => {
		n.d(t, {
			SX: () => E,
			Y_: () => i,
			Z3: () => s,
			_R: () => r,
			cP: () => _,
			fN: () => A,
			iS: () => l,
			io: () => d,
			jA: () => S,
			p6: () => u,
			zg: () => c
		});
		var o = n(51357), a = n(98299);
		async function i() {
			return await (0, o.Jt)((0, a.C_)());
		}
		async function s(e) {
			return await (0, o.bE)((0, a.C_)(), e);
		}
		async function r(e) {
			return await (0, o.yJ)((0, a.C_)(), e);
		}
		async function c(e) {
			return await (0, o.yJ)((0, a.C_)() + `/${e}/select`);
		}
		async function d(e) {
			return await (0, o.yH)((0, a.C_)() + `/${e}`);
		}
		async function u() {
			return await (0, o.Jt)((0, a.C_)() + "/selected");
		}
		async function l(e, t) {
			return await (0, o.bE)((0, a.C_)() + `/${e}/export`, { name: t });
		}
		async function E(e) {
			return await (0, o.Jt)((0, a.C_)() + `/retrieveFromUrlHash?hash=${e}`);
		}
		async function S(e, t) {
			return await (0, o.bE)(`${(0, a.C_)()}/${e}/isFavorite/${t}`);
		}
		async function _(e, t) {
			return await (0, o.bE)(`${(0, a.C_)()}/${e}/setFavoritePosition/${t}`);
		}
		async function A() {
			return await (0, o.Jt)(`${(0, a.C_)()}/options`);
		}
	},
	41381: (e, t, n) => {
		n.d(t, { Ay: () => d });
		var o = n(20038), a = n(40354);
		const i = (0, o.Z0)({
			name: "promos",
			initialState: {
				activePromos: [],
				errorStatusCode: null,
				errorMessage: null,
				promosCodes: []
			},
			reducers: { resetPromoError(e, t) {
				const n = e.promosCodes.find(((e) => e.promo === t.payload));
				n && (n.error_code = null, n.error_message = null);
			} },
			extraReducers(e) {
				e.addCase(a.N.fulfilled, ((e, t) => {
					e.activePromos = t.payload, e.errorStatusCode = null, e.errorMessage = null, e.promosCodes = t.payload.map(((e) => ({
						promo: e,
						promo_code: "",
						error_code: null,
						error_message: null
					})));
				})), e.addCase(a.f.fulfilled, ((e, t) => {
					const n = e.promosCodes.find(((e) => e.promo === t.payload.promo));
					n && (n.promo_code = t.payload.promoCode);
				})), e.addCase(a.f.rejected, ((e, t) => {
					const n = t.payload;
					if (n) {
						const t = e.promosCodes.find(((e) => e.promo === n.promo));
						t && (t.error_code = n.statusCode, t.error_message = n.errorMessage);
					}
				}));
			},
			selectors: {
				getActivePromos: (e) => e.activePromos,
				getPromoCodes: (e) => e.promosCodes
			}
		}), { resetPromoError: s } = i.actions, { getActivePromos: r, getPromoCodes: c } = i.getSelectors(((e) => i.selectSlice(e.gg))), d = i.reducer;
	},
	42710: (e, t, n) => {
		n.d(t, { j: () => o });
		const o = "SET_WELCOME_MODAL_OPEN";
	},
	43470: (e, t, n) => {
		n.d(t, { $_: () => i });
		var o = n(47864), a = n(51357);
		async function i() {
			return await (0, a.Jt)((0, o.jR)());
		}
	},
	44073: (e, t, n) => {
		n.d(t, {
			$f: () => d,
			AA: () => u,
			Hx: () => s,
			Wl: () => a,
			XW: () => i,
			pL: () => o,
			sB: () => c,
			yx: () => r
		});
		const o = "SET_CLIP_SORT", a = "SET_CLIP_FILTERS", i = "SET_CLIPS_TO_SHOW", s = "SELECT_CLIPS", r = "SET_CLIP_SELECTED", c = "CLEAR_CLIP_SELECTION", d = "SET_CLIP_SEARCH_STRING", u = "ACTIVATE_CREATE_MONTAGE_SELECTION";
	},
	45663: (e, t, n) => {
		n.d(t, {
			sp: () => r.s,
			Xh: () => i.X,
			D0: () => s.D
		});
		var o, a, i = n(21935), s = (n(90062), n(36705)), r = (n(9971), n(40328));
		n(86181), function(e) {
			e.Error = "error", e.Warning = "warning";
		}(o || (o = {})), function(e) {
			e.Classic = "classic", e.Stream = "stream";
		}(a || (a = {}));
	},
	46940: (e, t, n) => {
		n.d(t, { k: () => i });
		var o = n(25508), a = n(93750);
		const i = (0, o.Mz)(a.qt, ((e) => {
			let t = !1;
			return e.forEach(((e) => {
				e.fwUpdateRequired && (t = !0);
			})), t;
		}));
	},
	47039: (e, t, n) => {
		n.d(t, {
			KG: () => r,
			SG: () => s,
			Uh: () => i
		});
		var o = n(55881), a = n(3423);
		async function i() {
			return (await o.y.get((0, a.Qw)())).data.scannedGames;
		}
		async function s() {
			await o.y.post((0, a.BJ)(), { extract_icons_synchronously: !0 });
		}
		async function r(e, t) {
			await o.y.put((0, a.VA)(e), { tags: t });
		}
		n(47864);
	},
	47979: (e, t, n) => {
		n.d(t, { uC: () => o });
		const o = (e) => e.moments.momentsProcess.momentsIsEnabling;
	},
	49379: (e, t, n) => {
		var o, a;
		n.d(t, { N: () => a }), function(e) {
			e[e.Mouse = 0] = "Mouse", e[e.Keyboard = 2] = "Keyboard";
		}(o || (o = {})), function(e) {
			e.Alphanumeric = "alphanumeric", e.Numpad = "numpad", e.KeyFunction = "function", e.Modifiers = "modifiers", e.Symbols = "symbols", e.Navigation = "navigation", e.Arrows = "arrows", e.Editing = "editing", e.TypingMode = "typingMode", e.Commands = "commands", e.NonUS = "non-us", e.PlatformDependent = "platformDependent", e.ExtraFunction = "extraFunction", e.Exclusive = "exclusive", e.Media = "media", e.Deprecated = "deprecated", e.PageSevenOnly = "pageSevenOnly", e.Reserved = "reserved";
		}(a || (a = {}));
	},
	49432: (e, t, n) => {
		n.d(t, {
			Bv: () => u,
			Go: () => s,
			N8: () => a,
			jb: () => d,
			kJ: () => c,
			sK: () => o,
			td: () => r,
			zm: () => i
		});
		const o = "SONAR_STEELSERIES_ONBOARDING_LOADING_PROGRESS_1";
		function a() {
			return { type: o };
		}
		const i = "SONAR_STEELSERIES_ONBOARDING_LOADING_PROGRESS_2";
		function s() {
			return { type: i };
		}
		const r = "SONAR_SET_PREFERRED_STEELSERIES_DEVICE_NAME", c = "SONAR_SET_IS_PREFERRED_STEELSERIES_DEVICE_FETCHED";
		function d(e) {
			return {
				type: c,
				isFetched: e
			};
		}
		const u = "SONAR_FETCH_PREFERRED_STEELSERIES_DEVICE";
	},
	49573: (e, t, n) => {
		n.d(t, { k: () => o });
		const o = (e) => e.soundstage.chatMix.state;
	},
	49723: (e, t, n) => {
		n.d(t, { t6: () => o });
		const o = (e) => e.bloom.devices.devices;
	},
	50319: (e, t, n) => {
		n.d(t, {
			Kk: () => a,
			VM: () => r,
			eG: () => o,
			qO: () => s,
			wS: () => i
		});
		const o = "pending", a = "encoding", i = "canceled", s = "success", r = "failure";
	},
	50796: (e, t, n) => {
		n.d(t, { Ay: () => c });
		var o = n(20038), a = n(25508), i = n(60379);
		const s = (0, o.Z0)({
			name: "loadoutBannerSlice",
			initialState: { autoFlattenBannerDismissed: {} },
			reducers: { setEQFlattenBannerDismissed: (e, t) => {
				e.autoFlattenBannerDismissed[t.payload] = !0;
			} }
		}), { setEQFlattenBannerDismissed: r } = s.actions, c = s.reducer;
		(0, a.Mz)(((e) => (0, i.oD)(e)), ((e) => e.loadouts.loadoutBannerSlice), ((e, t) => {
			const n = {};
			return e.forEach(((e) => {
				var o, a;
				n[e.name] = {
					firmwareUpdate: e.needsFirmwareUpdate,
					autoFlattenEQ: e.shouldAutoFlattenEQ && (o = t, a = e.name, !o.autoFlattenBannerDismissed[a])
				};
			})), n;
		}));
	},
	51395: (e, t, n) => {
		n.d(t, { T5: () => s });
		const o = 1048576, a = 0, i = new Map([
			[a, {
				readableSize: "Original",
				estimatedRef: 1
			}],
			[10 * o, {
				readableSize: "10 MB",
				estimatedRef: 14
			}],
			[50 * o, {
				readableSize: "50 MB",
				estimatedRef: 12
			}],
			[100 * o, {
				readableSize: "100 MB",
				estimatedRef: 9
			}]
		]);
		function s(e) {
			const t = function(e) {
				return i.has(e) ? e : a;
			}(e);
			return i.get(t);
		}
	},
	52940: (e, t, n) => {
		n.d(t, {
			bH: () => s,
			qo: () => r
		}), n(46783);
		var o = n(77035), a = n(5154);
		const i = {
			[a.P.ENGINE]: a.v.ENGINE,
			[a.P.MOMENTS]: a.v.MOMENTS,
			[a.P.SONAR]: a.v.SONAR,
			[a.P.AIM_TOOLS]: a.v.AIM_TOOLS,
			[a.P.PRISMSYNCV2]: a.v.PRISMSYNCV2,
			[a.P.QUICKSET]: a.v.QUICKSET,
			[a.P.SAMPLE_SUB_APP]: a.v.SAMPLE_SUB_APP,
			[a.P.NEWS]: a.v.NEWS,
			[a.P.GIVEAWAYS]: a.v.GIVEAWAYS
		}, s = {
			[a.P.ENGINE]: o.ENGINE,
			[a.P.MOMENTS]: o.MOMENTS,
			[a.P.SONAR]: o.SONAR,
			[a.P.AIM_TOOLS]: o.AIM_TOOLS,
			[a.P.PRISMSYNCV2]: o.PRISMSYNCV2,
			[a.P.QUICKSET]: o.QUICKSET,
			[a.P.SAMPLE_SUB_APP]: o.SAMPLE_SUB_APP,
			[a.P.NEWS]: o.NEWS,
			[a.P.GIVEAWAYS]: o.GIVEAWAYS
		};
		function r(e) {
			if (function(e) {
				return e.startsWith(o.NEWS);
			}(e)) return a.v.NEWS;
			if (function(e) {
				return e.startsWith(o.GIVEAWAYS);
			}(e)) return a.v.GIVEAWAYS;
			if (function(e) {
				return e.startsWith(o.LOGIN);
			}(e)) return a.v.GG;
			const t = Object.keys(s).find(((t) => function(e, t) {
				const n = s[t];
				return e.startsWith(n);
			}(e, t)));
			if (t) {
				return i[t] || a.v.GG;
			}
			return a.v.GG;
		}
	},
	53100: (e, t, n) => {
		n.d(t, {
			Mi: () => s,
			XF: () => i,
			ob: () => r,
			pO: () => a,
			zi: () => o
		});
		const o = "SOUNDSTAGE_FETCH_KEYBOARD_SHORTCUTS";
		function a() {
			return { type: o };
		}
		const i = "SOUNDSTAGE_SAVE_KEYBOARD_SHORTCUT", s = "SOUNDSTAGE_UPDATE_KEYBOARD_SHORTCUTS";
		function r(e) {
			return {
				type: s,
				keyboardShortcuts: e
			};
		}
	},
	54917: (e, t, n) => {
		n.d(t, {
			NL: () => i,
			O3: () => s,
			qg: () => a
		});
		var o = n(25508);
		const a = (e) => e.soundstage.steelseriesOnboarding.preferredSteelSeriesDevice, i = (e) => e.soundstage.steelseriesOnboarding.isPreferredSteelSeriesDeviceFetched.isFetched, s = (0, o.Mz)(a, ((e) => null !== e.name && (null !== e.renderId || null !== e.captureId)));
	},
	56333: (e, t, n) => {
		n.d(t, { B: () => o.BI });
		var o = n(98299);
	},
	56851: (e, t, n) => {
		n.d(t, { A: () => s });
		var o, a = n(24900);
		!function(e) {
			e.PasswordTooCommon = "PASSWORD_TOO_COMMON", e.MaxLength = "MAX_LENGTH", e.PasswordTooShort = "PASSWORD_TOO_SHORT", e.PasswordEntirelyNumeric = "PASSWORD_ENTIRELY_NUMERIC", e.Unique = "UNIQUE", e.InvalidLogin = "invalid_login", e.InvalidLogin3DATOnly = "invalid_login_3dat_only";
		}(o || (o = {}));
		const i = {
			loginError: null,
			isLoggingIn: !1
		}, s = (e = i, t) => {
			switch (t.type) {
				case a.wH: return {
					...e,
					isLoggingIn: t.isLoggingIn
				};
				case a.N: return {
					...e,
					loginError: null
				};
				case a.RF: return {
					...e,
					loginError: t.loginError
				};
				default: return e;
			}
		};
	},
	57370: (e, t, n) => {
		n.d(t, {
			Bl: () => M,
			C2: () => g,
			L6: () => r,
			MB: () => D,
			NX: () => G,
			Og: () => P,
			Op: () => i,
			Rf: () => w,
			V: () => T,
			Wt: () => s,
			Xb: () => d,
			YN: () => O,
			ZM: () => F,
			cd: () => y,
			dZ: () => m,
			j7: () => f,
			jN: () => u,
			jP: () => V,
			jh: () => _,
			kD: () => R,
			l0: () => a,
			m: () => L,
			mZ: () => b,
			nB: () => h,
			nH: () => v,
			nO: () => p,
			p9: () => C,
			qF: () => l,
			qt: () => I,
			ti: () => S,
			xP: () => c,
			yg: () => U,
			z: () => A,
			zw: () => E
		});
		var o = n(74725);
		const a = "SET_LAYER", i = "SET_EFFECT_TYPE";
		function s(e) {
			return {
				type: i,
				effectType: e
			};
		}
		const r = "SET_WAVE_DIRECTION", c = "SET_SPEED", d = "SET_SIZE", u = "SET_PRESET_ID";
		function l(e) {
			return {
				type: u,
				presetIds: e
			};
		}
		const E = "DEPLOY_EFFECTS", S = "DEPLOY_EFFECTS_DETAIL";
		function _({ effectType: e, layer: t, color: n, colors: o, zoneIds: a, duration: i, size: s, waveDirection: r, presetId: c, deviceCenterCoordinates: d, samplingArea: u, colorProfileId: l, dimFactorOnMonitorSleep: E }) {
			return {
				type: S,
				effectType: e,
				layer: t,
				color: n,
				colors: o,
				zoneIds: a,
				duration: i,
				size: s,
				waveDirection: r,
				presetId: c,
				deviceCenterCoordinates: d,
				samplingArea: u,
				colorProfileId: l,
				dimFactorOnMonitorSleep: E
			};
		}
		const A = "SET_DEPLOY_SEQUENCE_ID";
		function g(e) {
			return {
				type: A,
				id: e
			};
		}
		const p = "LOAD_PALETTE_FOR_SELECTED_ZONES";
		function T() {
			return { type: p };
		}
		const O = "ADD_COLOR", m = "REMOVE_SELECTED_COLOR", I = "UPDATE_COLOR_POSITION", N = (e) => e.map(((e) => ({
			...e,
			id: (0, o.A)()
		}))), D = "SET_COLORS", C = "SET_SELECTED_COLOR_ID", R = "UPDATE_COLOR_BY_ID", M = "LOAD_WHOLE_EFFECT";
		function v({ size: e, speed: t, effectType: n, presetId: o, waveDirection: a, colors: i, samplingArea: s, colorProfileId: r, dimFactorOnMonitorSleep: c }) {
			const d = N(i);
			return {
				type: M,
				size: e,
				speed: t,
				effectType: [n],
				presetId: o,
				waveDirection: a,
				colors: d,
				samplingAreas: [s],
				colorProfileIds: [r],
				dimFactorOnMonitorSleep: c
			};
		}
		const f = "SET_SELECTED_PALETTE_TAB";
		function L(e) {
			return {
				type: f,
				selectedPaletteTab: e
			};
		}
		const y = "SET_SAMPLING_AREAS";
		function P(e) {
			return {
				type: y,
				samplingAreas: e
			};
		}
		const G = "PALETTE_LOAD_COMPLETED";
		function h() {
			return { type: G };
		}
		const U = "SET_COLOR_PROFILE_IDS";
		function w(e) {
			return {
				type: U,
				colorProfileIds: e
			};
		}
		const V = "SET_AVAILABLE_RENDER_VADS";
		function b(e) {
			return {
				type: V,
				renderVADs: e
			};
		}
		const F = "SET_DIM_FACTOR_ON_MONITOR_SLEEP";
	},
	57726: (e, t, n) => {
		n.d(t, {
			aT: () => a,
			s5: () => o
		});
		const o = {
			NEWEST: "NEWEST",
			OLDEST: "OLDEST"
		}, a = 50;
	},
	58309: (e, t, n) => {
		n.d(t, {
			Ay: () => c,
			m_: () => a
		});
		const o = (0, n(20038).Z0)({
			name: "sonarStatus",
			initialState: { sonarStatus: {} },
			reducers: { setSonarStatus: (e, t) => {
				e.sonarStatus = t.payload;
			} },
			selectors: {
				getSonarStatus: (e) => e.sonarStatus,
				getSelectedConfigName: (e, t) => e.sonarStatus?.devices.find(((e) => e.virtualAudioDevice === t))?.config.name,
				isDeviceTargetDeviceForVad: (e, t, n) => e.sonarStatus?.devices?.some(((e) => e.virtualAudioDevice === n && e.streamRedirectionDeviceName === t)) || !1
			}
		}), { setSonarStatus: a } = o.actions, { getSonarStatus: i, getSelectedConfigName: s, isDeviceTargetDeviceForVad: r } = o.getSelectors(((e) => o.selectSlice(e.loadouts))), c = o.reducer;
	},
	60379: (e, t, n) => {
		n.d(t, {
			Ay: () => I,
			Co: () => u,
			L6: () => E,
			eA: () => d,
			oD: () => _,
			s9: () => l,
			yu: () => S
		});
		var o = n(20038), a = n(25508);
		function i(e, t) {
			const n = function(e) {
				return e.devices;
			}(e);
			return n.find(((e) => e.name === t));
		}
		const s = (0, a.Mz)(((e) => e.devices), ((e) => e.autoFlattenEQMap), ((e, t) => e.filter(((e) => e.connected && e.configurationMetadata.length > 0)).map(((e) => ({
			...e,
			shouldAutoFlattenEQ: t[e.name]
		}))))), r = (0, a.Mz)(((e) => e.devices), ((e) => e.autoFlattenEQMap), ((e, t) => e.filter(((e) => !e.connected && e.configurationMetadata.length > 0)).map(((e) => ({
			...e,
			shouldAutoFlattenEQ: t[e.name]
		}))))), c = (0, o.Z0)({
			name: "devices",
			initialState: {
				devices: [],
				devicesFamily: [],
				deviceStatusMap: {},
				devicePropertiesMap: {},
				autoFlattenEQMap: {}
			},
			reducers: {
				setLoadoutDevices(e, t) {
					e.devices = t.payload;
				},
				setLoadoutDevicesFamily(e, t) {
					e.devicesFamily = t.payload;
				},
				updateDeviceStatus(e, t) {
					const { deviceName: n, batteryLevels: o, wirelessConnection: a, firmwareInfo: i } = t.payload;
					e.deviceStatusMap[n] || (e.deviceStatusMap[n] = {}), o && (e.deviceStatusMap[n].batteryLevels = o), a && (e.deviceStatusMap[n].wirelessConnection = a), i && (e.deviceStatusMap[n].firmwareInfo = i);
				},
				updateDeviceProperties(e, t) {
					const { deviceName: n, eq_twoFourGhz: o, eq_bt: a, eq_microphone: i, chatmix: s } = t.payload;
					e.devicePropertiesMap[n] || (e.devicePropertiesMap[n] = {}), o && (e.devicePropertiesMap[n].eq_twoFourGhz = o), a && (e.devicePropertiesMap[n].eq_bt = a), i && (e.devicePropertiesMap[n].eq_microphone = i), s && (e.devicePropertiesMap[n].chatmix = s);
				},
				setAutoFlattenEQ(e, t) {
					const { deviceName: n, shouldAutoFlatten: o } = t.payload;
					e.autoFlattenEQMap[n] = o;
				}
			},
			selectors: {
				getLoadoutDevices: s,
				getDisconnectedLoadoutDevices: r,
				getDeviceByName: i,
				getDeviceStatus: function(e, t) {
					const n = i(e, t);
					return n && e.deviceStatusMap[n.name] || {};
				},
				getDeviceProperties: function(e, t) {
					const n = i(e, t);
					return n && e.devicePropertiesMap[n.name] || {};
				},
				getAutoFlattenEQ: function(e, t) {
					const n = i(e, t);
					return !!n && e.autoFlattenEQMap[n.name];
				},
				getLoadoutDevicesFamily: (e) => e.devicesFamily
			}
		}), { setLoadoutDevices: d, setLoadoutDevicesFamily: u, updateDeviceStatus: l, updateDeviceProperties: E, setAutoFlattenEQ: S } = c.actions, { getLoadoutDevices: _, getDisconnectedLoadoutDevices: A, getDeviceStatus: g, getDeviceByName: p, getDeviceProperties: T, getAutoFlattenEQ: O, getLoadoutDevicesFamily: m } = c.getSelectors(((e) => c.selectSlice(e.loadouts))), I = c.reducer;
	},
	62202: (e, t, n) => {
		n.d(t, { l: () => o });
		const o = "SONAR_SET_VAD_ENABLED ";
	},
	62976: (e, t, n) => {
		n.d(t, {
			Ay: () => S,
			RJ: () => _,
			Tm: () => c,
			_9: () => A
		});
		var o = n(20038), a = n(99837);
		const i = (e) => e.presets;
		function s(e, t) {
			if (e.highlighted && !t.highlighted) return -1;
			if (t.highlighted && !e.highlighted) return 1;
			{
				const n = e.name.toUpperCase(), o = t.name.toUpperCase();
				return n < o ? -1 : n > o ? 1 : 0;
			}
		}
		const r = (0, o.Z0)({
			name: "presets",
			initialState: { presets: [] },
			reducers: { setLoadoutPresets: (e, t) => {
				e.presets = t.payload;
			} },
			selectors: {
				getLoadoutEnginePresetsWithGameSorting: (e, t) => ((e) => i(e).filter(((e) => e.preset_type === a.EY.Engine)))(e).map(((e) => ({
					...e,
					highlighted: !(!t || !e.game_ids.includes(t))
				}))).sort(s),
				getLoadoutPrismPresetsWithGameSorting: (e, t) => ((e) => i(e).filter(((e) => e.preset_type === a.EY.Prism)))(e).map(((e) => ({
					...e,
					highlighted: !(!t || !e.game_ids.includes(t))
				}))).sort(s),
				getLoadoutPresetGameIds(e) {
					const t = new Set();
					return i(e).forEach(((e) => {
						e.game_ids.forEach(((e) => {
							t.add(e);
						}));
					})), Array.from(t);
				},
				getPresetsByGameId: (e, t) => i(e).filter(((e) => e.game_ids.includes(t)))
			}
		}), { setLoadoutPresets: c } = r.actions, { getLoadoutEnginePresetsWithGameSorting: d, getLoadoutPrismPresetsWithGameSorting: u, getLoadoutPresetGameIds: l, getPresetsByGameId: E } = r.getSelectors(((e) => r.selectSlice(e.loadouts))), S = r.reducer, _ = "CREATE_ENGINE_CONFIG_FROM_LOADOUT_PRESET", A = "CREATE_PRISM_CONFIG_FROM_LOADOUT_PRESET";
	},
	65427: (e, t, n) => {
		n.d(t, { Ay: () => c });
		var o = n(20038), a = n(81717);
		const i = (0, o.Z0)({
			name: "overlays",
			initialState: {
				loading: !1,
				error: void 0,
				saving: !1,
				settings: {},
				productsettings: []
			},
			reducers: {},
			extraReducers(e) {
				e.addCase(a.a.pending, ((e) => {
					e.loading = !0;
				})), e.addCase(a.a.fulfilled, ((e, t) => {
					e.error = void 0, e.settings = t.payload.settings, e.productsettings = t.payload.productsettings, e.loading = !1;
				})), e.addCase(a.a.rejected, ((e, t) => {
					e.error = t.error.message ?? void 0, e.loading = !1;
				})), e.addCase(a.v.pending, ((e) => {
					e.saving = !0;
				})), e.addCase(a.v.fulfilled, ((e) => {
					e.error = void 0, e.saving = !1;
				})), e.addCase(a.v.rejected, ((e, t) => {
					e.error = t.error.message ?? void 0, e.saving = !1;
				}));
			},
			selectors: {
				getOverlaysSettings: (e) => e.settings,
				getOverlaySubAppSettings: (e) => e.productsettings
			}
		}), { getOverlaysSettings: s, getOverlaySubAppSettings: r } = i.getSelectors(((e) => i.selectSlice(e.gg))), c = i.reducer;
	},
	66447: (e, t, n) => {
		n.d(t, {
			Ap: () => i,
			FJ: () => d,
			K7: () => c,
			U6: () => a,
			dw: () => s,
			nv: () => r,
			ur: () => o
		});
		const o = "SONAR_SET_CONFIRM_MODAL_OPENED", a = "SONAR_SET_SOURCE_ROLE", i = "SONAR_SET_SOURCE_SCREEN_NAME", s = "SONAR_IS_RENDER_LINK_ALL_ENABLED";
		function r() {
			return { type: s };
		}
		const c = "SONAR_LINK_ALL_RENDER_DEVICES", d = "SONAR_UNLINK_ALL_RENDER_DEVICES";
	},
	66603: (e, t, n) => {
		n.d(t, {
			Ai: () => s,
			ES: () => o,
			P3: () => i,
			YM: () => a
		});
		const o = "SET_AUTOMATIC_GAME_SCAN", a = "TOGGLED_AUTOMATIC_GAME_SCAN", i = "SAVE_ENGINE_SETTINGS", s = "FETCH_ENGINE_SETTINGS";
	},
	67452: (e, t, n) => {
		n(96540);
	},
	68457: (e, t, n) => {
		n.d(t, {
			LT: () => r,
			St: () => a,
			bz: () => s,
			qA: () => i,
			s$: () => c,
			u2: () => o
		});
		const o = "SOUNDSTAGE_FETCH_AUDIO_SAMPLES";
		function a(e) {
			return {
				type: o,
				role: e
			};
		}
		const i = "SONAR_ACTIVATE_AUDIO_SAMPLE", s = "SONAR_STOP_AUDIO_PLAYERS", r = "SONAR_RESET_STORED_PLAYING_STATE";
		function c(e) {
			return {
				type: r,
				role: e
			};
		}
	},
	69060: (e, t, n) => {
		n.d(t, {
			Ay: () => D,
			Bn: () => c
		});
		var o = n(20038), a = n(62405);
		const i = (0, o.Z0)({
			name: "settings",
			initialState: {
				locale: "system_default",
				loadoutsEligible: !1,
				betaUpdatesEnabled: !1,
				personalizationEnabled: !1,
				shouldAutoStart: !0,
				overlayEnabled: !0,
				autoDeployLoadouts: !0,
				autoApplyQuicksetPresets: !1,
				autoApplyQuicksetMousePresets: !1,
				autoApplyQuicksetSonarPresets: !0,
				quicksetProfilesEnabled: !1,
				quicksetBlinkingButton: "none",
				autoFlattenEQEnabled: !0,
				advancedAudioFirstViewDate: "",
				enableAutomaticGameScanning: !0,
				deviceOwner: !1,
				engineAdvancedFeature: !0
			},
			reducers: {},
			extraReducers(e) {
				e.addCase(a.D.fulfilled, ((e, t) => t.payload)), e.addCase(a.U.fulfilled, ((e, t) => t.payload));
			},
			selectors: {
				getIsBetaUpdatesEnabled: (e) => e.betaUpdatesEnabled,
				getLocale: (e) => e.locale,
				getLoadoutsEligible: (e) => e.loadoutsEligible,
				getPersonalizationEnabled: (e) => e.personalizationEnabled,
				getShouldAutoStart: (e) => e.shouldAutoStart,
				getOverlayEnabled: (e) => e.overlayEnabled,
				getAutoDeployLoadouts: (e) => e.autoDeployLoadouts,
				getAutoApplyQuicksetPresets: (e) => e.autoApplyQuicksetPresets,
				getAutoApplyQuicksetMousePresets: (e) => e.autoApplyQuicksetMousePresets,
				getAutoApplyQuicksetSonarPresets: (e) => e.autoApplyQuicksetSonarPresets,
				getQuicksetProfilesEnabled: (e) => e.quicksetProfilesEnabled,
				getAutoFlattenEQEnabled: (e) => e.autoFlattenEQEnabled,
				getAdvancedAudioFirstViewDate: (e) => new Date(e.advancedAudioFirstViewDate),
				getQuicksetBlinkingButton: (e) => e.quicksetBlinkingButton,
				getAutomaticGameScanning: (e) => e.enableAutomaticGameScanning,
				getDeviceOwner: (e) => e.deviceOwner,
				getEngineAdvancedFeature: (e) => e.engineAdvancedFeature
			}
		}), { getIsBetaUpdatesEnabled: s, getLocale: r, getLoadoutsEligible: c, getPersonalizationEnabled: d, getShouldAutoStart: u, getOverlayEnabled: l, getAutoDeployLoadouts: E, getAutoApplyQuicksetPresets: S, getAutoApplyQuicksetMousePresets: _, getAutoApplyQuicksetSonarPresets: A, getQuicksetProfilesEnabled: g, getAutoFlattenEQEnabled: p, getAdvancedAudioFirstViewDate: T, getQuicksetBlinkingButton: O, getAutomaticGameScanning: m, getDeviceOwner: I, getEngineAdvancedFeature: N } = i.getSelectors(((e) => i.selectSlice(e.gg))), D = i.reducer;
	},
	69295: (e, t, n) => {
		n.d(t, {
			$y: () => c,
			HK: () => o,
			L8: () => a,
			WM: () => r,
			cw: () => s,
			mc: () => i,
			q$: () => d,
			vh: () => u
		});
		const o = "SONAR_GET_OVERLAYS_SETTINGS";
		function a() {
			return { type: o };
		}
		const i = "SONAR_GET_HARDWARE_TRIGGERED_OVERLAYS_ENABLED";
		function s() {
			return { type: i };
		}
		const r = "SONAR_SET_HARDWARE_TRIGGERED_OVERLAYS_ENABLED", c = "SONAR_SET_OVERLAYS_ENABLED", d = "SONAR_SET_OVERLAY_ENABLED", u = "SONAR_SET_OVERLAYS_POSITION";
	},
	69874: (e, t, n) => {
		n.d(t, { tl: () => o });
		const o = (e) => e.soundstage.linkAll.isRenderLinkAllEnabled;
	},
	70003: (e, t, n) => {
		n.d(t, {
			Cl: () => A,
			Dd: () => g,
			Dw: () => M,
			F0: () => u,
			H_: () => N,
			J$: () => L,
			Ms: () => f,
			Ro: () => i,
			Ry: () => S,
			Y7: () => R,
			Zi: () => r,
			Zk: () => o,
			_v: () => I,
			aX: () => l,
			i7: () => C,
			k0: () => _,
			kT: () => T,
			l9: () => d,
			nF: () => E,
			p9: () => v,
			r8: () => c,
			sq: () => a,
			tx: () => O,
			uL: () => s,
			uM: () => m,
			vX: () => p,
			zl: () => D
		});
		const o = "SOUNDSTAGE_FETCH_CONFIGS";
		function a() {
			return { type: o };
		}
		const i = "SOUNDSTAGE_SAVE_CONFIG", s = "SOUNDSTAGE_SELECT_CONFIG", r = "SOUNDSTAGE_CREATE_NEW_CONFIG", c = "SOUNDSTAGE_DELETE_CONFIG", d = "SOUNDSTAGE_FETCH_SELECTED_CONFIGS";
		function u() {
			return { type: d };
		}
		const l = "SOUNDSTAGE_UPDATE_CONFIG_DATA", E = "SOUNDSTAGE_SAVE_CONFIG_TO_CLOUD", S = "SOUNDSTAGE_SAVE_CONFIG_TO_CLOUD_RESET", _ = "SOUNDSTAGE_GET_CONFIG_FROM_HASH", A = "SOUNDSTAGE_IMPORT_NEW_CONFIG", g = "SOUNDSTAGE_IMPORT_CONFIG_RESET", p = "SOUNDSTAGE_SET_ACTIVE_CONFIG_MODAL", T = "SOUNDSTAGE_SET_IS_BROWSE_MODAL_OPEN", O = "SOUNDSTAGE_SET_ACTIVE_CONFIG", m = "SONAR_SET_IS_FAVORITE_CONFIG", I = "SONAR_SET_FAVORITE_CONFIG_POSITION", N = "SONAR_FETCH_CONFIG_OPTIONS";
		function D() {
			return { type: N };
		}
		const C = "SONAR_UPDATE_CONFIG_OPTIONS";
		function R(e) {
			return {
				type: C,
				configOptions: e
			};
		}
		const M = "SONAR_UPDATE_SELECTED_CONFIG";
		function v(e) {
			return {
				type: M,
				config: e
			};
		}
		const f = "SONAR_REMOVE_CONFIG_NEW_TAG";
		function L(e) {
			return {
				type: f,
				config: e
			};
		}
	},
	71081: (e, t, n) => {
		n.d(t, {
			Ef: () => s,
			gC: () => r,
			yb: () => i
		});
		var o = n(5556), a = n.n(o);
		a().shape({
			id: a().string.isRequired,
			name: a().string.isRequired,
			zones: a().object
		});
		const i = "audioVisualizerAmplitude", s = "high", r = "audioVisualizerPreferredRenderVAD";
	},
	71251: (e, t, n) => {
		n.d(t, {
			DF: () => o,
			yE: () => a
		});
		const o = (e) => e.bloom.zones.zones, a = (e, t) => o(e).filter(((e) => e.deviceId === t));
	},
	71337: (e, t, n) => {
		n.d(t, {
			VP: () => s,
			ig: () => i
		});
		var o = n(92627), a = n(11944);
		async function i(e, t, n) {
			await (0, a.iz)(), await o.y.put(`${(0, a.$j)()}/base/${e}`, {
				selectionInfo: t,
				presetUpdate: n
			});
		}
		async function s(e, t, n) {
			await (0, a.iz)(), await o.y.put(`${(0, a.$j)()}/idle/${e}`, {
				selectionInfo: t,
				presetUpdate: n
			});
		}
	},
	71351: (e, t, n) => {
		n.d(t, {
			az: () => a,
			gZ: () => i,
			hn: () => o
		});
		const o = "SET_PRISM_ONBOARDING_COMPLETE";
		function a(e) {
			return {
				type: o,
				onboardingComplete: e
			};
		}
		const i = "COMPLETE_PRISM_ONBOARDING";
	},
	72651: (e, t, n) => {
		n.d(t, {
			A3: () => h,
			Au: () => S,
			Ay: () => V,
			Bb: () => C,
			I0: () => T,
			Lg: () => D,
			PT: () => p,
			VR: () => G,
			Vj: () => I,
			cH: () => N,
			jw: () => A,
			kk: () => M,
			kr: () => E,
			mH: () => _,
			rJ: () => a,
			rY: () => g,
			u1: () => O
		});
		var o, a, i = n(20038), s = n(5154), r = n(98772), c = n(134);
		!function(e) {
			e.GRID = "GRID", e.LIST = "LIST";
		}(o || (o = {})), function(e) {
			e.Start = "Start", e.ChannelSetup = "ChannelSetup", e.CoreProps = "CoreProps", e.EngineStarted = "EngineStarted", e.Localization = "Localization", e.DeviceScan = "DeviceScan", e.LoadSettings = "LoadSettings", e.InitSubApps = "InitSubApps", e.MainLoop = "MainLoop";
		}(a || (a = {}));
		const d = {
			galleryView: o.GRID,
			localeLoaded: !1,
			currentLocale: {
				language: "English",
				iso: "en_US"
			},
			supportedLocales: [],
			settingsLoaded: !1,
			initialUserLoaded: !1,
			activeApplication: s.v.NEWS,
			skipLoginModalOpen: !1,
			verifyLoginModalStatus: {
				isOpen: !1,
				verifyRequestId: "",
				functionalityName: ""
			},
			initializationStep: a.Start,
			UIReady: !1,
			loginScreenReady: !1,
			homeApp: s.P.NEWS
		}, u = (0, i.Z0)({
			name: "UI",
			initialState: d,
			reducers: {
				setGalleryView(e, t) {
					e.galleryView = t.payload;
				},
				setLocaleLoaded(e) {
					e.localeLoaded = !0;
				},
				setCurrentLocale(e, t) {
					e.currentLocale = t.payload;
				},
				setSupportedLocales(e, t) {
					e.supportedLocales = t.payload;
				},
				setSettingsLoaded: (e) => {
					e.settingsLoaded = !0;
				},
				setInitialUserLoaded: (e) => {
					e.initialUserLoaded = !0;
				},
				setActiveApplication(e, t) {
					e.activeApplication = t.payload.activeApplication;
				},
				setSkipLoginModalOpen(e, t) {
					e.skipLoginModalOpen = t.payload.isOpen;
				},
				setVerifyLoginModalStatus(e, t) {
					e.verifyLoginModalStatus = t.payload;
				},
				clearVerifyLoginModalStatus: (e) => {
					e.verifyLoginModalStatus = {
						isOpen: !1,
						verifyRequestId: "",
						functionalityName: ""
					};
				},
				setUIReady(e, t) {
					e.UIReady = t.payload;
				},
				setHomeApp(e, t) {
					e.homeApp = t.payload;
				},
				setLoginScreenReady(e, t) {
					e.loginScreenReady = t.payload;
				},
				setInitStep(e, t) {
					e.initializationStep = t.payload;
				}
			},
			selectors: {
				getGalleryView: (e) => e.galleryView,
				getCurrentLocale: (e) => e.currentLocale,
				getSupportedLocales: (e) => e.supportedLocales.filter(((e) => "system_default" !== e.iso)),
				getActiveApplication: (e) => e.activeApplication,
				getIsSkipLoginModalOpen: (e) => e.skipLoginModalOpen,
				getIsVerifyLoginModalStatus: (e) => e.verifyLoginModalStatus,
				getLocaleLoaded: (e) => e.localeLoaded,
				getUIReady: (e) => e.UIReady,
				getLoginScreenReady: (e) => e.loginScreenReady,
				getHomeApp: (e) => e.homeApp,
				getInitStep: (e) => e.initializationStep
			}
		}), { setGalleryView: l, setLocaleLoaded: E, setCurrentLocale: S, setSupportedLocales: _, setSettingsLoaded: A, setInitialUserLoaded: g, setActiveApplication: p, setSkipLoginModalOpen: T, setVerifyLoginModalStatus: O, clearVerifyLoginModalStatus: m, setInitStep: I, setUIReady: N, setLoginScreenReady: D, setHomeApp: C } = u.actions, { getGalleryView: R, getCurrentLocale: M, getSupportedLocales: v, getActiveApplication: f, getIsSkipLoginModalOpen: L, getIsVerifyLoginModalStatus: y, getLocaleLoaded: P, getInitStep: G, getUIReady: h, getHomeApp: U, getLoginScreenReady: w } = u.getSelectors(((e) => u.selectSlice(e.gg)));
		(0, r.Zv)({
			actionCreator: I,
			effect: (e) => {
				(0, c.logMessage)(`UI Initialization step: ${e.payload}`);
			}
		});
		const V = u.reducer;
	},
	72806: (e, t, n) => {
		n.d(t, {
			H2: () => p,
			Iq: () => r,
			M6: () => E,
			Mb: () => u,
			O4: () => c,
			Oq: () => D,
			P$: () => N,
			YY: () => _,
			Zw: () => o,
			_r: () => a,
			gG: () => S,
			hN: () => d,
			hj: () => i,
			j5: () => l,
			ll: () => s,
			sJ: () => O,
			wM: () => g,
			zn: () => I
		});
		const o = "INITIALIZE_UPLOAD";
		function a(e, t, n, a) {
			return {
				type: o,
				file: t,
				fileSize: n,
				service: a,
				id: e
			};
		}
		const i = "UPDATE_UPLOAD_STATUS";
		function s(e, t, n, o) {
			return {
				type: i,
				progress: n,
				step: o,
				service: t,
				id: e
			};
		}
		const r = "UPDATE_ENCODE_STATUS";
		function c(e, t, n, o) {
			return {
				type: r,
				progress: n,
				step: o,
				service: t,
				id: e
			};
		}
		const d = "FAIL_UPLOAD";
		function u(e, t, n, o) {
			return {
				type: d,
				serverResponseCode: n,
				reasonForError: o,
				service: t,
				id: e
			};
		}
		const l = "SUCCEED_UPLOAD";
		function E(e, t, n) {
			return {
				type: l,
				url: n,
				service: t,
				id: e
			};
		}
		const S = "FETCH_UPLOAD_SERVICES";
		function _() {
			return { type: S };
		}
		const A = "CANCEL_UPLOAD";
		function g(e) {
			return {
				type: A,
				id: e
			};
		}
		const p = "CLEAR_SERVICE_DATA", T = "CLEAR_SERVICE_DATA_SUCCESS";
		function O(e) {
			return {
				type: T,
				serviceId: e
			};
		}
		const m = "CLEAR_SERVICE_DATA_FAILURE";
		function I(e) {
			return {
				type: m,
				error: e
			};
		}
		const N = "UPLOAD_CLIP_TO_SERVICE", D = "CANCEL_UPLOAD_CLIP_TO_SERVICE";
	},
	73088: (e, t, n) => {
		n.d(t, {
			CB: () => o,
			Ch: () => r,
			J4: () => i,
			pG: () => a,
			qr: () => s
		});
		const o = "SOUNDSTAGE_GET_CHATMIX";
		function a() {
			return { type: o };
		}
		const i = "SOUNDSTAGE_SET_CHATMIX_BALANCE", s = "SOUNDSTAGE_SET_CHATMIX_BALANCE_FROM_HW";
		function r(e) {
			return {
				type: s,
				balance: e
			};
		}
	},
	76015: (e, t, n) => {
		n.d(t, {
			Ay: () => l,
			Jl: () => i,
			zn: () => a
		});
		const o = (0, n(20038).Z0)({
			name: "audioLite",
			initialState: {
				isEngineAdvancedFeatureEnabled: !1,
				isAudioLiteActivable: !1,
				isOnboardingFinished: !1,
				compatibleDeviceNames: [],
				mustShowDeviceOnboarding: !1
			},
			reducers: {
				setAudioLiteStatus: (e, t) => {
					e.isEngineAdvancedFeatureEnabled = t.payload.isEngineAdvancedFeatureEnabled, e.compatibleDeviceNames = t.payload.compatibleDeviceNames, e.isAudioLiteActivable = t.payload.isAudioLiteActivable, e.isOnboardingFinished = t.payload.isOnboardingFinished, e.mustShowDeviceOnboarding = t.payload.mustShowDeviceOnboarding;
				},
				fetchAudioLiteStatusAction: () => {}
			},
			selectors: {
				getIsEngineAdvancedFeatureEnabled: (e) => e.isEngineAdvancedFeatureEnabled,
				getCompatibleDeviceNames: (e) => e.compatibleDeviceNames,
				getIsAudioLiteActivable: (e) => e.isAudioLiteActivable,
				getIsOnboardingFinished: (e) => e.isOnboardingFinished,
				getMustShowDeviceOnboarding: (e) => e.mustShowDeviceOnboarding
			}
		}), { setAudioLiteStatus: a, fetchAudioLiteStatusAction: i } = o.actions, { getIsEngineAdvancedFeatureEnabled: s, getCompatibleDeviceNames: r, getIsAudioLiteActivable: c, getIsOnboardingFinished: d, getMustShowDeviceOnboarding: u } = o.selectors, l = o.reducer;
	},
	76828: (e, t, n) => {
		n.d(t, {
			UJ: () => s,
			oz: () => i,
			ql: () => o,
			yp: () => a
		});
		const o = "SONAR_SET_IS_SNOOZABLE_TARGET_DEVICE_MODAL_OPEN";
		function a(e) {
			return {
				type: o,
				isModalOpen: e
			};
		}
		const i = "SONAR_FETCH_SNOOZABLE_TARGET_DEVICE", s = "SONAR_SNOOZE_TARGET_DEVICE";
	},
	77035: (e, t, n) => {
		n.r(t), n.d(t, {
			AIM_TOOLS: () => p,
			DEBUG_TOOLS: () => A,
			DEFAULT_STARTUP_PATH: () => I,
			DEVICE_ONBOARDING: () => i,
			ENGINE: () => u,
			ENGINE_DEVICECONFIG: () => T,
			ERROR: () => r,
			GIVEAWAYS: () => E,
			HOME: () => c,
			INITIAL_URL: () => m,
			LOGIN: () => s,
			MOMENTS: () => l,
			NEWS: () => d,
			ONBOARDING: () => a,
			PREFERRED_DEVICE_NAME_QUERY_PARAM: () => D,
			PRISMSYNCV2: () => g,
			QUICKSET: () => O,
			SAMPLE_SUB_APP: () => N,
			SONAR: () => S,
			SONAR_GAME_TAB: () => _,
			deepLinkURL: () => C
		});
		var o = n(4953);
		const a = "/onboarding", i = "/onboarding/device", s = "/login", r = "/error", c = "/gg/home", d = "/gg/news", u = "/gg/engine", l = "/gg/moments", E = "/gg/giveaways", S = "/gg/sonar", _ = "/gg/sonar/gaming", A = "/gg/debugTools", g = "/gg/bloom", p = "/gg/aimTools", T = "/gg/engine/deviceConfig", O = "/gg/quickset", m = c, I = c, N = "/gg/sampleSubApp", D = "preferredSteelSeriesDeviceName";
		function C(e, t) {
			return t ? `${o.Q}:/${e}?${D}=${t}` : `${o.Q}:/${e}`;
		}
	},
	77492: (e, t, n) => {
		n.d(t, {
			DZ: () => a,
			OT: () => o
		});
		const o = "TAB_GEAR", a = "SET_SELECTED_TAB";
	},
	77704: (e, t, n) => {
		n.r(t), n.d(t, {
			whenServerIsAvailable: () => s,
			whenServerIsAvailableAfterRestart: () => c,
			whenServerIsAvailablePromise: () => r
		});
		var o = n(23791), a = n(33406), i = n(75216);
		function s(e) {
			return (0, o.loadProperties)((() => {
				const t = new Promise(((e, t) => {
					(0, i.waitTillConnectionIsEstablished)(e);
				})), n = new Promise(((e, t) => {
					(0, a.waitTillConnectionIsEstablished)(e);
				}));
				Promise.all([t, n]).then(e);
			}));
		}
		async function r() {
			await (0, o.loadProperties)();
			const e = new Promise(((e, t) => {
				(0, i.waitTillConnectionIsEstablished)(e);
			})), t = new Promise(((e, t) => {
				(0, a.waitTillConnectionIsEstablished)(e);
			}));
			return Promise.all([e, t]);
		}
		function c(e) {
			return (0, o.completelyReloadProperties)((() => {
				(0, i.close)(), (0, a.close)();
				const t = new Promise(((e, t) => {
					(0, i.waitTillConnectionIsEstablished)(e);
				})), n = new Promise(((e, t) => {
					(0, a.waitTillConnectionIsEstablished)(e);
				}));
				Promise.all([t, n]).then(e);
			}));
		}
	},
	77862: (e, t, n) => {
		n.d(t, {
			Ay: () => c,
			gu: () => r
		});
		var o = n(20038), a = n(52638);
		const i = (0, o.Z0)({
			name: "appsTray",
			initialState: { isEnabled: !1 },
			reducers: { appsTrayEnableChanged(e, t) {
				e.isEnabled = t.payload;
			} },
			extraReducers(e) {
				e.addCase(a.V.fulfilled, ((e, t) => t.payload));
			},
			selectors: { isAppsTrayEnabled: (e) => e.isEnabled }
		}), { isAppsTrayEnabled: s } = i.getSelectors(((e) => i.selectSlice(e.gg))), { appsTrayEnableChanged: r } = i.actions, c = i.reducer;
	},
	78116: (e, t, n) => {
		n.d(t, {
			L3: () => o,
			pr: () => a
		});
		const o = "VOICE_DETECT", a = (e) => e.moments.momentsSettings.settings;
	},
	78484: (e, t, n) => {
		n.d(t, {
			T$: () => i,
			qH: () => o,
			zq: () => a
		});
		const o = "SONAR_SET_AUDIO_METERS_DATA_LOADED", a = "SONAR_UPDATE_VAD_AUDIO_METER_RATIO", i = "SONAR_CLOSE_AUDIO_METERS";
	},
	79307: (e, t, n) => {
		n.r(t), n.d(t, {
			default: () => O,
			getAccountEmail: () => d,
			getAccountName: () => u,
			getAvatarUrl: () => g,
			getCreatedAt: () => A,
			getDiscriminator: () => S,
			getIsLoggedIn: () => r,
			getIsLoggedInWithoutRefreshToken: () => p,
			getIsLoginSkipped: () => c,
			getIsUsernameChanged: () => _,
			getIsUsernameDefined: () => E,
			getUserUuid: () => T,
			getUsername: () => l,
			logoutSuccess: () => i,
			setApplicationAccess: () => s,
			setUser: () => a
		});
		const o = (0, n(20038).Z0)({
			name: "account",
			initialState: {
				loggedIn: !1,
				loginSkipped: !1,
				email: void 0,
				name: void 0,
				username: void 0,
				isUsernameChanged: !1,
				discriminator: void 0,
				avatarSmallUrl: void 0,
				id: void 0,
				uuid: void 0,
				applicationAccess: [],
				createdAt: void 0,
				loggedInWithoutRefreshToken: !1
			},
			reducers: {
				setUser(e, t) {
					const { loggedIn: n, loginSkipped: o, applicationAccess: a, loggedInWithoutRefreshToken: i } = t.payload;
					e.loggedIn = void 0 !== n ? n : e.loggedIn, e.loginSkipped = void 0 !== o ? o : e.loginSkipped, e.id = t.payload.id, e.email = t.payload.email, e.name = t.payload.name, e.username = t.payload.username || "", e.discriminator = t.payload.discriminator, e.applicationAccess = void 0 !== a ? a : e.applicationAccess, e.createdAt = t.payload.createdAt, e.avatarSmallUrl = t.payload.avatarSmallUrl, e.uuid = t.payload.uuid, e.loggedInWithoutRefreshToken = void 0 !== i ? i : e.loggedInWithoutRefreshToken;
				},
				logoutSuccess(e) {
					e.loggedIn = !1;
				},
				setApplicationAccess(e, t) {
					e.applicationAccess = t.payload;
				}
			},
			selectors: {
				getIsLoggedIn: (e) => e.loggedIn,
				getIsLoginSkipped: (e) => e.loginSkipped,
				getAccountEmail: (e) => e.email,
				getAccountName: (e) => e.name,
				getUsername: (e) => e.username || "[No Username]",
				getIsUsernameDefined: (e) => "" !== e.username,
				getDiscriminator: (e) => e.discriminator,
				getIsUsernameChanged: (e) => e.isUsernameChanged,
				getCreatedAt: (e) => e.createdAt,
				getAvatarUrl: (e) => e.avatarSmallUrl,
				getIsLoggedInWithoutRefreshToken: (e) => e.loggedInWithoutRefreshToken,
				getUserUuid: (e) => e.uuid
			}
		}), { setUser: a, logoutSuccess: i, setApplicationAccess: s } = o.actions, { getIsLoggedIn: r, getIsLoginSkipped: c, getAccountEmail: d, getAccountName: u, getUsername: l, getIsUsernameDefined: E, getDiscriminator: S, getIsUsernameChanged: _, getCreatedAt: A, getAvatarUrl: g, getIsLoggedInWithoutRefreshToken: p, getUserUuid: T } = o.getSelectors(((e) => o.selectSlice(e.account))), O = o.reducer;
	},
	79843: (e, t, n) => {
		n.d(t, {
			N3: () => i,
			QF: () => a,
			Qj: () => r,
			cu: () => c,
			h9: () => s,
			i$: () => d,
			xR: () => o
		});
		const o = "SONAR_FETCH_MODE";
		function a() {
			return { type: o };
		}
		const i = "SONAR_SET_MODE", s = "SONAR_SET_STREAM_MIXER_ONBOARDING_OPEN", r = "SONAR_SET_SELECTED_DEVICE_TAB";
		function c(e) {
			return {
				type: r,
				tabId: e
			};
		}
		const d = "SONAR_SET_IS_DISABLE_MODAL_OPEN";
	},
	80833: (e, t, n) => {
		n.d(t, {
			O9: () => r,
			Z2: () => o,
			eG: () => i,
			hC: () => s,
			me: () => a
		});
		const o = "SOUNDSTAGE_FETCH_FEATURES";
		function a() {
			return { type: o };
		}
		const i = "SOUNDSTAGE_FETCH_FEATURE", s = "SONAR_UPDATE_FEATURE";
		function r(e) {
			return {
				type: s,
				feature: e.id,
				state: e.isEnabled,
				data: e.data
			};
		}
	},
	81861: (e, t, n) => {
		n.d(t, { N: () => a });
		const o = {
			BAD_REQUEST: "badRequest",
			UNAUTHORIZED: "unauthorized",
			FORBIDDEN: "forbidden",
			NOT_FOUND: "notFound",
			REQUEST_TIMEOUT: "requestTimeout",
			UNKNOWN: "unknown",
			UPLOAD_LIMIT_EXCEEDED: "uploadLimitExceeded",
			YOUTUBE_SIGNUP_REQUIRED: "youtubeSignupRequired"
		};
		function a(e, t) {
			let n;
			return n = function(e) {
				switch (e) {
					case "uploadLimitExceeded": return o.UPLOAD_LIMIT_EXCEEDED;
					case "youtubeSignupRequired": return o.YOUTUBE_SIGNUP_REQUIRED;
					default: console.error(`Failed to upload. Server returned unknown reason for error: ${e}`);
				}
			}(t), null == n && (n = function(e) {
				switch (e) {
					case 400: return o.BAD_REQUEST;
					case 401: return o.UNAUTHORIZED;
					case 403: return o.FORBIDDEN;
					case 404: return o.NOT_FOUND;
					case 408: return o.REQUEST_TIMEOUT;
					default: return console.error(`Failed to upload. Server returned unknown response code: ${e}`), o.UNKNOWN;
				}
			}(e)), n;
		}
	},
	82397: (e, t, n) => {
		n.d(t, {
			Fn: () => g,
			GQ: () => A,
			JG: () => p,
			KU: () => r,
			L_: () => S,
			Ok: () => d,
			Q_: () => a,
			Qi: () => s,
			W4: () => u,
			WY: () => T,
			Xo: () => E,
			c$: () => O,
			gM: () => _,
			qV: () => c,
			tB: () => l,
			vp: () => i,
			yG: () => o
		});
		const o = "START_BLOOM_PREVIEW";
		function a() {
			return { type: o };
		}
		const i = "REPLAY_BLOOM_PREVIEW", s = "STOP_BLOOM_PREVIEW";
		function r() {
			return { type: s };
		}
		const c = "STOP_ADVANCING_FRAMES";
		function d() {
			return { type: c };
		}
		const u = "SET_CACHED_LIGHTING_PREVIEW";
		function l(e) {
			return {
				type: u,
				previewData: e
			};
		}
		const E = "SET_CURRENTLY_PREVIEWING";
		function S(e) {
			return {
				type: E,
				currentlyPreviewing: e
			};
		}
		const _ = "SET_FRAME_INDEX";
		function A(e) {
			return {
				type: _,
				frameIndex: e
			};
		}
		const g = "SET_ZONE_DISPLAY";
		function p(e) {
			return {
				type: g,
				zoneData: e
			};
		}
		const T = "ADVANCE_PREVIEW_FRAME";
		function O() {
			return { type: T };
		}
	},
	83243: (e, t, n) => {
		n.d(t, {
			iT: () => r,
			q0: () => c
		});
		var o = n(55881), a = n(3423), i = n(53110), s = n(5154);
		async function r() {
			const { data: e } = await o.y.get((0, a.zA)());
			return e.applicationMetadata;
		}
		async function c() {
			return async function(e, t = "") {
				try {
					const { data: n } = await o.y.get(`${(0, a.W9)()}?app=${s.v.GG}&key=${e}`);
					return n?.appKey?.value ?? t;
				} catch (e) {
					if (e instanceof i.pe && 404 === e.response?.status) return t;
					throw e;
				}
			}("lastVisitedRoute", "");
		}
	},
	83799: (e, t, n) => {
		n.d(t, { BC: () => o.A }), n(96540), n(23669), n(67452), n(97215);
		var o = n(31583);
		n(75398), n(84673), n(34993), n(28967);
	},
	84410: (e, t, n) => {
		n.d(t, {
			Ah: () => s,
			aG: () => i,
			hm: () => r,
			qK: () => o,
			yN: () => a
		});
		const o = "START_BLOOM_LIFECYCLE", a = "STOP_BLOOM_LIFECYCLE", i = "DEVICE_CHANGED", s = "CONFIG_CHANGED";
		function r() {
			return { type: s };
		}
	},
	85884: (e, t, n) => {
		n.d(t, {
			AY: () => g,
			O8: () => S,
			PN: () => A,
			pE: () => _,
			rQ: () => E
		});
		var o = n(25508), a = n(2543), i = (n(76808), n(93750)), s = n(47523);
		const r = (e) => e.soundstage.redirections.classic, c = ((0, o.Mz)(i.Xc, r, ((e, t) => Object.fromEntries(Object.entries(t).filter((([t]) => e.some(((e) => (0, s.S)(e.role) === t))))))), (0, o.Mz)(r, ((e, t) => t), ((e, t) => (0, a.get)(e, t)))), d = ((0, o.Mz)([c], ((e) => e.deviceId)), (0, o.Mz)([c], ((e) => e.isRunning)), (e) => e.soundstage.redirections.stream.monitoring), u = (e) => e.soundstage.redirections.stream.streaming, l = (0, o.Mz)(d, ((e) => e.deviceId)), E = ((0, o.Mz)(i.Xc, ((e) => e.soundstage.redirections.stream), l, ((e, t, n) => Object.fromEntries(Object.entries(t).filter((([t]) => e.some(((e) => (0, s.O)(e.role, "" === n) === t))))))), (0, o.Mz)(u, ((e) => e.deviceId)), (0, o.Mz)(d, ((e) => e.game.isEnabled)), (0, o.Mz)(d, ((e) => e.chatRender.isEnabled)), (0, o.Mz)(d, ((e) => e.media.isEnabled)), (0, o.Mz)(d, ((e) => e.aux.isEnabled)), (0, o.Mz)(d, ((e) => e.chatCapture.isEnabled)), (0, o.Mz)(u, ((e) => e.game.isEnabled)), (0, o.Mz)(u, ((e) => e.chatRender.isEnabled)), (0, o.Mz)(u, ((e) => e.media.isEnabled)), (0, o.Mz)(u, ((e) => e.aux.isEnabled)), (0, o.Mz)(u, ((e) => e.chatCapture.isEnabled)), (e) => e.soundstage.redirections.streamMonitoringEnabledFetched), S = (e) => e.soundstage.redirections.streamMonitoringLockedFetched, _ = ((0, o.Mz)(d, ((e, t) => t), ((e, t) => (0, a.get)(e, `${t}.volume`))), (0, o.Mz)(d, ((e, t) => t), ((e, t) => (0, a.get)(e, `${t}.isMuted`))), (0, o.Mz)(u, ((e, t) => t), ((e, t) => (0, a.get)(e, `${t}.volume`))), (0, o.Mz)(u, ((e, t) => t), ((e, t) => (0, a.get)(e, `${t}.isMuted`))), (0, o.Mz)(d, ((e) => e.isMasterMuted)), (0, o.Mz)(u, ((e) => e.isMasterMuted)), (0, o.Mz)(d, ((e) => e.masterVolume))), A = (0, o.Mz)(u, ((e) => e.masterVolume)), g = (e) => e.soundstage.redirections.classic.master;
	},
	86628: (e, t, n) => {
		n.d(t, {
			Rz: () => Ie,
			fd: () => me
		});
		var o = n(40866), a = n.n(o), i = n(20562);
		n(15033);
		const s = "sonarMasterVolumeUp", r = "sonarMasterVolumeDown", c = "sonarMasterVolumeMute", d = "sonarMicVolumeUp", u = "sonarMicVolumeDown", l = "sonarMicVolumeMute", E = "sonarChatVolumeUp", S = "sonarChatVolumeDown", _ = "sonarChatVolumeMute", A = "sonarMediaVolumeUp", g = "sonarMediaVolumeDown", p = "sonarMediaVolumeMute", T = "sonarGameVolumeUp", O = "sonarGameVolumeDown", m = "sonarGameVolumeMute", I = "sonarAuxVolumeUp", N = "sonarAuxVolumeDown", D = "sonarAuxVolumeMute", C = "sonarGamePreviousDevice", R = "sonarGameNextDevice", M = "sonarChatPreviousDevice", v = "sonarChatNextDevice", f = "sonarMediaPreviousDevice", L = "sonarMediaNextDevice", y = "sonarAuxPreviousDevice", P = "sonarAuxNextDevice", G = "sonarMicPreviousDevice", h = "sonarMicNextDevice", U = "sonarStreamer", w = U + "MasterMonitorVolumeUp", V = U + "MasterMonitorVolumeDown", b = U + "MasterMonitorVolumeMute", F = U + "MasterStreamVolumeUp", B = U + "MasterStreamVolumeDown", z = U + "MasterStreamVolumeMute", k = U + "MicMonitorVolumeUp", x = U + "MicMonitorVolumeDown", W = U + "MicMonitorVolumeMute", H = U + "MicStreamVolumeUp", q = U + "MicStreamVolumeDown", Y = U + "MicStreamVolumeMute", $ = U + "ChatMonitorVolumeUp", Q = U + "ChatMonitorVolumeDown", K = U + "ChatMonitorVolumeMute", Z = U + "ChatStreamVolumeUp", j = U + "ChatStreamVolumeDown", X = U + "ChatStreamVolumeMute", J = U + "MediaMonitorVolumeUp", ee = U + "MediaMonitorVolumeDown", te = U + "MediaMonitorVolumeMute", ne = U + "MediaStreamVolumeUp", oe = U + "MediaStreamVolumeDown", ae = U + "MediaStreamVolumeMute", ie = U + "GameMonitorVolumeUp", se = U + "GameMonitorVolumeDown", re = U + "GameMonitorVolumeMute", ce = U + "GameStreamVolumeUp", de = U + "GameStreamVolumeDown", ue = U + "GameStreamVolumeMute", le = U + "AuxMonitorVolumeUp", Ee = U + "AuxMonitorVolumeDown", Se = U + "AuxMonitorVolumeMute", _e = U + "AuxStreamVolumeUp", Ae = U + "AuxStreamVolumeDown", ge = U + "AuxStreamVolumeMute", pe = {
			[s]: 4,
			[r]: 5,
			[c]: 6,
			[d]: 7,
			[u]: 8,
			[l]: 9,
			[G]: 67,
			[h]: 68,
			[E]: 10,
			[S]: 11,
			[_]: 12,
			[M]: 61,
			[v]: 62,
			[A]: 13,
			[g]: 14,
			[p]: 15,
			[f]: 63,
			[L]: 64,
			[T]: 16,
			[O]: 17,
			[m]: 18,
			[C]: 59,
			[R]: 60,
			[I]: 19,
			[N]: 20,
			[D]: 21,
			[y]: 65,
			[P]: 66,
			[w]: 22,
			[V]: 23,
			[b]: 24,
			[F]: 25,
			[B]: 26,
			[z]: 27,
			[k]: 28,
			[x]: 29,
			[W]: 30,
			[H]: 31,
			[q]: 32,
			[Y]: 33,
			[$]: 34,
			[Q]: 35,
			[K]: 36,
			[Z]: 37,
			[j]: 38,
			[X]: 39,
			[J]: 40,
			[ee]: 41,
			[te]: 42,
			[ne]: 43,
			[oe]: 44,
			[ae]: 45,
			[ie]: 46,
			[se]: 47,
			[re]: 48,
			[ce]: 49,
			[de]: 50,
			[ue]: 51,
			[le]: 52,
			[Ee]: 53,
			[Se]: 54,
			[_e]: 55,
			[Ae]: 56,
			[ge]: 57
		}, Te = a()(pe), Oe = [
			C,
			R,
			M,
			v,
			f,
			L,
			y,
			P
		];
		function me(e) {
			return Oe.includes(Te[e]);
		}
		function Ie(e) {
			return Te[e].includes(i.xl) ? i.xl : i.Vh;
		}
	},
	86730: (e, t, n) => {
		n.d(t, {
			Cs: () => i,
			ji: () => a
		});
		var o = n(23791);
		const a = () => `https://${(0, o.ggHttpServer)()}/home/bucketContent/content`, i = () => `https://${(0, o.ggHttpServer)()}/home/bucketContent/layout`;
	},
	86846: (e, t, n) => {
		n.d(t, {
			$U: () => a,
			Ay: () => d,
			v9: () => i
		});
		const o = (0, n(20038).Z0)({
			name: "audioLite",
			initialState: { audioLiteDeviceStatus: {
				deviceName: "",
				deviceDisplayName: "",
				isDeviceActive: !1,
				isDeviceDefaulted: !1,
				isDeviceApoAssociated: !1,
				isChatActive: !1,
				isChatDefaulted: !1
			} },
			reducers: {
				setAudioLiteDeviceStatus: (e, t) => {
					e.audioLiteDeviceStatus = t.payload;
				},
				fetchAudioLiteDeviceStatusAction: () => {}
			},
			selectors: {
				getAudioLiteDeviceStatus: (e) => e.audioLiteDeviceStatus,
				getIsChatEndpointSetup: (e) => e.audioLiteDeviceStatus?.isChatActive && e.audioLiteDeviceStatus?.isChatDefaulted,
				getIsAudioLiteDeviceSetup: (e) => e.audioLiteDeviceStatus?.isDeviceActive && e.audioLiteDeviceStatus?.isDeviceDefaulted
			}
		}), { setAudioLiteDeviceStatus: a, fetchAudioLiteDeviceStatusAction: i } = o.actions, { getAudioLiteDeviceStatus: s, getIsChatEndpointSetup: r, getIsAudioLiteDeviceSetup: c } = o.getSelectors(((e) => o.selectSlice(e.loadouts))), d = o.reducer;
	},
	87728: (e, t, n) => {
		let o;
		n.r(t), n.d(t, {
			getRouter: () => a,
			setRouter: () => i
		});
		const a = () => o, i = (e) => {
			o = e;
		};
	},
	89018: (e, t, n) => {
		n.d(t, {
			$P: () => r,
			F9: () => I,
			GN: () => o,
			In: () => d,
			Km: () => O,
			RL: () => p,
			YG: () => N,
			_9: () => T,
			_c: () => E,
			aY: () => u,
			ax: () => g,
			by: () => m,
			gG: () => s,
			gL: () => i,
			lu: () => l,
			nY: () => c,
			uR: () => _,
			wb: () => a,
			wn: () => A
		});
		const o = "TOGGLE_MOMENTS_STATUS";
		function a(e) {
			return {
				type: o,
				isCaptureEnabled: e
			};
		}
		const i = "FETCH_MOMENTS_STATUS";
		function s() {
			return { type: i };
		}
		const r = "ENABLE_MOMENTS_CAPTURE";
		function c() {
			return { type: r };
		}
		const d = "DISABLE_MOMENTS_CAPTURE", u = "TOGGLE_MOMENTS_STATUS_MENU", l = "TOGGLE_MOMENTS_AUTOCLIP_MENU", E = "TOGGLE_MOMENTS_CLIP_SETTINGS_MENU", S = "INITIALIZE_MOMENTS";
		function _() {
			return { type: S };
		}
		const A = "START_MOMENTS_DESKTOP_MODE", g = "STOP_MOMENTS_DESKTOP_MODE", p = "MOMENTS_ENABLING";
		function T() {
			return { type: p };
		}
		const O = "MOMENTS_ENABLED";
		function m() {
			return { type: O };
		}
		const I = "MOMENTS_DISABLED";
		function N() {
			return {
				type: I,
				momentsIsEnabling: !1,
				isRunning: !1,
				isCaptureEnabled: !1
			};
		}
	},
	90488: (e, t, n) => {
		n.d(t, {
			Ay: () => D,
			DQ: () => E,
			d0: () => S
		});
		var o = n(25508), a = n(20038), i = n(72771), s = n(35231);
		const r = (e) => e.games, c = (e) => e.newGameIDs, d = (0, o.Mz)([c, r], ((e = [], t = []) => t.map(((t) => ({
			...t,
			new: e.includes(t.id)
		}))).sort(((e, t) => {
			if (e.new && !t.new) return -1;
			if (!e.new && t.new) return 1;
			const n = (e.name || "").toLowerCase(), o = (t.name || "").toLowerCase();
			return n < o ? -1 : n > o ? 1 : 0;
		})))), u = (0, a.Z0)({
			name: "games",
			initialState: {
				loading: !1,
				scanning: !1,
				adding: !1,
				error: null,
				games: [],
				processes: [],
				newGameIDs: [],
				scanComplete: !1
			},
			reducers: {
				clearNewGames(e) {
					e.newGameIDs = [];
				},
				markGamesNew(e, t) {
					const n = t.payload;
					e.newGameIDs.includes(n) || e.newGameIDs.push(n);
				},
				setScanComplete(e, t) {
					e.scanComplete = t.payload;
				}
			},
			selectors: {
				getGames: r,
				getNewGameIDs: c,
				getGamesWithNewFlag: d,
				getProcesses: (e) => e.processes,
				getGamesLoading: (e) => e.loading,
				getGamesError: (e) => e.error,
				getGamesScanning: (e) => e.scanning,
				getGamesAdding: (e) => e.adding,
				getShowScanComplete: (e) => e.scanComplete
			},
			extraReducers: (e) => {
				e.addCase(s.mb.pending, ((e) => {
					e.loading = !0;
				})).addCase(s.mb.fulfilled, ((e, t) => {
					e.games = t.payload, e.loading = !1;
				})).addCase(s.mb.rejected, ((e, t) => {
					e.loading = !0, e.error = t.payload;
				})).addCase(s.Cf.pending, ((e) => {
					e.adding = !0;
				})).addCase(s.Cf.fulfilled, ((e) => {
					e.error = null, e.adding = !1;
				})).addCase(s.Cf.rejected, ((e, t) => {
					e.error = t.payload, e.adding = !1;
				})).addCase(s.UZ.fulfilled, ((e, t) => {
					e.games = e.games.map(((e) => e.moments_game_id !== t.payload.gameID ? e : {
						...e,
						capture_enabled: t.payload.enabled
					}));
				})).addCase(i.openSettings.type, ((e) => {
					e.newGameIDs = [];
				})).addCase(s.Cr.fulfilled, ((e, t) => {
					e.newGameIDs = t.payload;
				})).addCase(s.rP.pending, ((e) => {
					e.scanning = !0, e.scanComplete = !1;
				})).addCase(s.rP.fulfilled, ((e) => {
					e.scanning = !1;
				})).addCase(s.rP.rejected, ((e) => {
					e.scanning = !1;
				}));
			}
		}), { clearNewGames: l, markGamesNew: E, setScanComplete: S } = u.actions, { getGames: _, getNewGameIDs: A, getGamesWithNewFlag: g, getProcesses: p, getGamesLoading: T, getGamesError: O, getGamesScanning: m, getGamesAdding: I, getShowScanComplete: N } = u.getSelectors(((e) => u.selectSlice(e.gg))), D = u.reducer;
	},
	91750: (e, t, n) => {
		n.d(t, {
			Cl: () => S,
			I_: () => l,
			Og: () => g,
			SY: () => _,
			Xk: () => A,
			YC: () => E,
			_w: () => s,
			jM: () => d,
			kf: () => p,
			sC: () => u,
			tP: () => c,
			ud: () => r
		});
		var o = n(33906), a = n(14715), i = (n(78212), n(2543));
		const s = (e) => e.bloom.lightingPalette.layer, r = (e) => e.bloom.lightingPalette.effectType, c = (e) => e.bloom.lightingPalette.waveDirection, d = (e) => {
			let t = (0, i.sortBy)(((e) => e.bloom.lightingPalette.colors)(e), ["position"]);
			return r(e).includes(a.kx.Breathe) && (t = (0, o.BIe)(t)), t;
		}, u = (e) => e.bloom.lightingPalette.colors[0] || (0, o.YKs)(), l = (e) => e.bloom.lightingPalette.speed, E = (e) => e.bloom.lightingPalette.size, S = (e) => e.bloom.lightingPalette.presetIds, _ = (e) => e.bloom.lightingPalette.samplingAreas, A = (e) => e.bloom.lightingPalette.colorProfileIds, g = (e) => e.bloom.lightingPalette.deploySequenceId, p = (e) => e.bloom.lightingPalette.dimFactorOnMonitorSleep;
	},
	91841: (e, t, n) => {
		n.d(t, {
			Ju: () => r,
			KN: () => i,
			SW: () => a,
			bg: () => o,
			gN: () => E,
			iG: () => l,
			lM: () => d,
			tF: () => c,
			yv: () => s,
			ze: () => u
		});
		const o = "SONAR_SET_ONBOARDING_SLIDE";
		function a(e) {
			return {
				type: o,
				nextSlide: e
			};
		}
		const i = "SONAR_NEXT_ONBOARDING_SLIDE", s = "SONAR_PREVIOUS_ONBOARDING_SLIDE", r = "SONAR_ONBOARDING_GAME_DEVICE_SET";
		function c() {
			return { type: r };
		}
		const d = "SONAR_ONBOARDING_CHAT_DEVICE_SET";
		function u() {
			return { type: d };
		}
		const l = "SONAR_ONBOARDING_MIC_DEVICE_SET";
		function E() {
			return { type: l };
		}
	},
	92257: (e, t, n) => {
		n.d(t, {
			Fc: () => i,
			Ii: () => s,
			bc: () => c,
			jw: () => r,
			xo: () => a
		});
		var o = n(2543);
		const a = "SELECT_ALL_ZONES", i = "SET_SELECTED_ZONE_IDS";
		function s(e) {
			const t = (0, o.uniq)(e.filter(((e) => !!e)));
			return {
				type: i,
				zoneIds: t
			};
		}
		const r = "ADD_ZONE_IDS_TO_SELECTION", c = "FINALIZE_ZONE_SELECTION";
	},
	92298: (e, t, n) => {
		n.d(t, {
			EE: () => s,
			L1: () => i,
			LK: () => r,
			MB: () => u,
			ke: () => c,
			wc: () => l,
			xb: () => d
		});
		var o = n(92627), a = n(11944);
		async function i(e, t) {
			return await (0, a.iz)(), { data: (await o.y.put(`${(0, a.Yk)()}/base`, {
				configurationUpdateData: e,
				selectionInfo: t
			})).data };
		}
		async function s(e, t) {
			return await (0, a.iz)(), { data: (await o.y.put(`${(0, a.Yk)()}/idle`, {
				configurationUpdateData: e,
				selectionInfo: t
			})).data };
		}
		async function r(e, t) {
			return await (0, a.iz)(), { data: (await o.y.put(`${(0, a.Yk)()}/reactive`, {
				configurationUpdateData: e,
				selectionInfo: t
			})).data };
		}
		async function c() {
			return await (0, a.iz)(), (await l()).basePreview;
		}
		async function d() {
			return await (0, a.iz)(), (await l()).idlePreview;
		}
		async function u() {
			return await (0, a.iz)(), (await l()).reactivePreview;
		}
		async function l() {
			return await (0, a.iz)(), (await o.y.get(`https://${(0, a.eT)()}/configs/current`)).data;
		}
	},
	93750: (e, t, n) => {
		n.d(t, {
			MI: () => r,
			XD: () => l,
			Xc: () => E,
			fm: () => s,
			qt: () => c
		});
		var o = n(25508), a = n(76808);
		const i = (e) => e.soundstage.audioDevices.devices, s = (e) => e.soundstage.audioDevices.devicesFetched, r = (e, t, n = a.xd) => i(e).find(((e) => e.role === t && e.dataFlow === n)), c = (0, o.Mz)(i, ((e) => e.filter(((e) => e.role === a.ti)))), d = (0, o.Mz)(c, ((e) => e.filter(((e) => e.dataFlow === a.Rh)))), u = (0, o.Mz)(c, ((e) => e.filter(((e) => e.dataFlow === a.xd)))), l = ((0, o.Mz)(u, ((e) => e.find(((e) => e.defaultRole === a.NF || e.defaultRole === a.nM)))), (0, o.Mz)(u, ((e) => e.find(((e) => e.defaultRole === a.ac || e.defaultRole === a.nM)))), (0, o.Mz)(d, ((e) => e.find(((e) => e.defaultRole === a.ac || e.defaultRole === a.nM)))), (0, o.Mz)(u, ((e) => e.find(((e) => e.defaultRole === a.NF || e.defaultRole === a.nM)))), (0, o.Mz)(((e) => {
			const t = i(e).find(((e) => e.role === a.Sr));
			return (null == t ? void 0 : t.defaultRole) === a.NF || (null == t ? void 0 : t.defaultRole) === a.nM;
		}), ((e) => {
			const t = i(e).find(((e) => e.role === a.F3));
			return (null == t ? void 0 : t.defaultRole) === a.ac || (null == t ? void 0 : t.defaultRole) === a.nM;
		}), ((e) => {
			const t = i(e).find(((e) => e.role === a.xC && e.dataFlow === a.Rh));
			return (null == t ? void 0 : t.defaultRole) === a.NF || (null == t ? void 0 : t.defaultRole) === a.nM;
		}), ((e, t, n) => e && t && n)), (0, o.Mz)(((e, t) => t), i, ((e, t) => void 0 !== t.find(((t) => t.role === e))))), E = (0, o.Mz)(i, ((e) => e.filter(((e) => e.role !== a.ti))));
	},
	94640: (e, t, n) => {
		n.d(t, {
			N0: () => d,
			lO: () => r,
			vC: () => c
		});
		var o = n(25508), a = n(2543), i = n(76808);
		n(85884);
		const s = (0, o.Mz)([(e) => e.soundstage.audioSamplePlayer, (e, t) => t], ((e, t) => e[t])), r = (0, o.Mz)([s], ((e) => (0, a.values)(e.samples))), c = (0, o.Mz)([r], ((e) => (0, a.some)(e, { isPlaying: !0 }))), d = (e) => c(e, i.xC);
	},
	94856: (e, t, n) => {
		n.d(t, {
			Ay: () => O,
			Oi: () => l,
			Qn: () => N,
			Uo: () => E,
			ZI: () => u,
			_Y: () => d,
			fU: () => _,
			kp: () => m,
			qm: () => I,
			rR: () => D
		});
		var o = n(20038), a = n(38289);
		function i(e, t) {
			return e.find(((e) => e.unique_identifier === t));
		}
		function s(e, t) {
			return r(e).find(((e) => e.unique_identifier === t));
		}
		function r(e) {
			return e.games.map(((e) => ({
				...e,
				isFavorite: e.tags.includes(a.p2.FAVORITE)
			})));
		}
		const c = (0, o.Z0)({
			name: "games",
			initialState: {
				scanning: {
					waitingForResults: !1,
					waitingForMinimumDelay: !1
				},
				games: [],
				runningGame: void 0
			},
			reducers: {
				startScanning(e) {
					e.scanning = {
						waitingForResults: !0,
						waitingForMinimumDelay: !0
					};
				},
				scanResultsReceived(e) {
					e.scanning.waitingForResults = !1;
				},
				scanMinimumDelayExpired(e) {
					e.scanning.waitingForMinimumDelay = !1;
				},
				setGames(e, t) {
					e.games = t.payload;
				},
				setGameFavorite(e, t) {
					const n = i(e.games, t.payload.gameId), o = n?.tags || [];
					e.games = function(e, t, n) {
						const o = e.filter(((e) => e.unique_identifier !== t)), a = i(e, t);
						return a && o.push({
							...a,
							tags: n
						}), o;
					}(e.games, t.payload.gameId, t.payload.isFavorite ? function(e, t) {
						return e.includes(t) ? e : [...e, t];
					}(o, a.p2.FAVORITE) : function(e, t) {
						return e.filter(((e) => e !== t));
					}(o, a.p2.FAVORITE));
				}
			},
			selectors: {
				getTagsForGame(e, t) {
					const n = s(e, t);
					return n?.tags || [];
				},
				getAllGames: r,
				getFavoriteGames: (e) => r(e).filter(((e) => e.isFavorite)),
				getGameByUID: s,
				getIsCurrentlyScanning: (e) => e.scanning.waitingForResults && e.scanning.waitingForMinimumDelay
			}
		}), { startScanning: d, scanResultsReceived: u, scanMinimumDelayExpired: l, setGames: E, setGameFavorite: S } = c.actions, { getTagsForGame: _, getAllGames: A, getFavoriteGames: g, getGameByUID: p, getIsCurrentlyScanning: T } = c.getSelectors(((e) => c.selectSlice(e.loadouts))), O = c.reducer, m = "SCAN_GAMES", I = "GAMES_SCANNED_EVENT";
		function N(e) {
			return {
				type: I,
				payload: e
			};
		}
		const D = "SAVE_GAME_TAGS";
	},
	97215: (e, t, n) => {
		n(96540);
	},
	97665: (e, t, n) => {
		n.d(t, { tS: () => o }), n(76808), n(86628);
		const o = (e) => e.soundstage.keyboardShortcuts.keyboardShortcuts;
	},
	98228: (e, t, n) => {
		n.d(t, { Y: () => i });
		var o = n(51357), a = n(3423);
		async function i(e) {
			return (await (0, o.Jt)((0, a.do)(e))).shouldAutoFlatten;
		}
	},
	98942: (e, t, n) => {
		n.d(t, {
			$L: () => u,
			CS: () => d,
			LR: () => c,
			NU: () => r,
			Pp: () => i,
			S0: () => l,
			oc: () => o,
			wH: () => a,
			xV: () => s
		});
		const o = "EDIT_USERNAME", a = "SET_IS_EDITING_USERNAME";
		function i(e) {
			return {
				type: a,
				isEditingUsername: e
			};
		}
		const s = "EDIT_USERNAME_ERROR";
		function r(e) {
			return {
				type: s,
				error: e
			};
		}
		const c = "CLEAR_EDIT_USERNAME_ERROR";
		function d() {
			return { type: c };
		}
		const u = "SET_IS_EDIT_USERNAME_MODAL_OPEN";
		function l(e) {
			return {
				type: u,
				isOpen: e
			};
		}
	},
	99971: (e, t, n) => {
		n.d(t, {
			W2: () => i,
			cc: () => r,
			ez: () => s,
			sp: () => c
		});
		var o = n(5556), a = n.n(o);
		const i = "running", s = "enabled", r = 100, c = 0;
		var d;
		!function(e) {
			e[e.Low = 6] = "Low", e[e.Medium = 5] = "Medium", e[e.High = 3] = "High";
		}(d || (d = {})), a().shape({
			name: a().string.isRequired,
			game_id: a().number.isRequired,
			game_name: a().string.isRequired,
			clip_trigger: a().string.isRequired,
			size: a().number.isRequired,
			start_point: a().number.isRequired,
			end_point: a().number.isRequired,
			full_length: a().number.isRequired
		});
	}
}]);
//# sourceMappingURL=542.js.map
