/*! For license information please see 147.js.LICENSE.txt */
!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "54c648b6-db50-40be-9111-cb20ef137cb6", e._sentryDebugIdIdentifier = "sentry-dbid-54c648b6-db50-40be-9111-cb20ef137cb6");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[147], {
	16280: (e, t, n) => {
		var o, r;
		o = [
			n(44921),
			n(75216),
			n(73180),
			n(134),
			n(3162)
		], void 0 === (r = ((e, t, n, o, r) => {
			const { getDeviceFromId: i } = n;
			function a(t) {
				return e.update(`device/${t}/firmware`);
			}
			function c(t, n) {
				return e.update(`device/${t}/physicalDevice/${n}/firmware`);
			}
			function l(t, n) {
				return e.submit("device/writeCommandWithLightingPause", n, t, n);
			}
			function d({ onProgressUpdate: e, deviceName: n, currentFirmwareVersion: o, targetFirmwareVersion: r }) {
				let i, a;
				return new Promise(((c, l) => {
					i = (d) => function({ status: c, progress: l }, d, s) {
						"error" === c && (t.unregister("firmwareUpdateProgress", i), s(new Error(`Firmware update for device ${n} from v${o} → v${r} failed at ${a}%`))), "finished" === c && (t.unregister("firmwareUpdateProgress", i), d()), "progress" === c && l !== a && (e(l), a = l);
					}(d, c, l), t.register("firmwareUpdateProgress", i);
				}));
			}
			const s = async (t) => (await e.submit(`device/${t}/function/get_fw_version/checkBootloader`)).function_data, u = async (t) => (await e.submit(`device/${t}/function/engine_fw_versions`)).function_data, g = (e) => e.split(".").map(((e) => parseInt(e, 10)));
			function m(e) {
				return e.split("/");
			}
			const f = (e) => {
				const t = !g(e).some(((e) => Number.isNaN(e)));
				return t || console.warn(`Invalid firmware version found: '${e}'`), t;
			}, p = (e, t) => "string" == typeof e && "string" == typeof t && (e = e.split("+")[0], t = t.split("+")[0], !(!f(e) || !f(t)) && ((e, t) => {
				const n = g(e);
				if (!n.some(((e) => e))) return !1;
				const o = g(t);
				if (n.length !== o.length) return !1;
				let r = !1;
				for (let e = 0; e < n.length; e++) {
					const t = n[e], i = o[e];
					if (t < i) {
						r = !0;
						break;
					}
					if (t !== i) break;
				}
				return r;
			})(e, t));
			function v(e, t) {
				const n = m(e), o = m(t);
				for (let e = 0; e < n.length; e++) if (p(n[e], o[e])) return !0;
				return !1;
			}
			return {
				updateFirmwareForDevice: a,
				updateFirmwareForPhysicalDevice: c,
				updateFirmwareForDeviceCommand: l,
				registerFirmwareUpdateProgressHandler: d,
				updateFirmwareForDeviceAndTrackProgress: async function({ deviceId: e, deviceName: t, currentFirmwareVersion: n, targetFirmwareVersion: o, onProgressUpdate: r }) {
					let i = !1;
					if (p(n, o)) {
						const c = d({
							deviceName: t,
							currentFirmwareVersion: n,
							targetFirmwareVersion: o,
							onProgressUpdate: r
						}).then((() => {
							i = !0;
						}));
						await a(e), await c;
					}
					return i;
				},
				updateFirmwareForBootloaderDeviceAndTrackProgress: async function({ deviceId: e, deviceName: t, targetFirmwareVersion: n, onProgressUpdate: o }) {
					let r = !1;
					const i = d({
						deviceName: t,
						currentFirmwareVersion: "N/A",
						targetFirmwareVersion: n,
						onProgressUpdate: o
					}).then((() => {
						r = !0;
					}));
					return await a(e), await i, r;
				},
				updateFirmwareForPhysicalDeviceAndTrackProgress: async function({ deviceId: e, physicalDeviceId: t, currentFirmwareVersion: n, targetFirmwareVersion: o, onProgressUpdate: r, isBootloaderMode: a = !1 }) {
					let l = !1;
					if (a || p(n, o)) {
						const { device: a } = await i(e), { full_name: s } = a, u = d({
							deviceName: s,
							currentFirmwareVersion: n,
							targetFirmwareVersion: o,
							onProgressUpdate: r
						}).then((() => {
							l = !0;
						}));
						await c(e, t), await u;
					}
					return l;
				},
				updateFirmwareForDeviceAndTrackProgressCommand: async function({ deviceId: e, currentFirmwareVersion: t, targetFirmwareVersion: n, onProgressUpdate: o, payload: r }) {
					if (p(t, n)) {
						const { device: a } = await i(e), { full_name: c } = a, s = d({
							deviceName: c,
							currentFirmwareVersion: t,
							targetFirmwareVersion: n,
							onProgressUpdate: o
						});
						return l(r, o), s;
					}
					return !1;
				},
				getFirmwareVersionOnDevice: s,
				getFirmwareVersionOnPhysicalDevice: async function({ deviceId: t, physicalDeviceId: n }) {
					return (await e.submit(`device/${t}/physicalDevice/${n}/function/get_fw_version/checkBootloader`)).function_data;
				},
				getFirmwareVersionInEngineForDevice: u,
				parseMultipleFirmwareVersion: m,
				isFirmwareUpdateRequired: p,
				isMultipleFirmwareUpdateRequired: v,
				getIsFirmwareUpdateRequiredForDevice: async function(e) {
					const t = await s(e), n = await u(e);
					return new Promise(((o, r) => {
						null != t && null != n ? o(p(t, n)) : r(`Unable to retrieve current and target firmware version for device ${e}`);
					}));
				},
				getIsMultipleFirmwareUpdateRequiredForDevice: async function(e) {
					const t = await s(e), n = await u(e);
					return new Promise(((o, r) => {
						null != t && null != n ? o(v(t, n)) : r(`Unable to retrieve current and target firmware version for device ${e}`);
					}));
				},
				wirelessHeadsetFirmwareVersionToLocalizedText: function(e) {
					const [t, n] = m(e);
					return [[r.data.main.transmitterFwVersion, t], [r.data.main.headsetFwVersion, n]];
				}
			};
		}).apply(t, o)) || (e.exports = r);
	},
	18058: (e, t, n) => {
		var o, r;
		o = [n(51786), n(74692)], void 0 === (r = function(e, t) {
			let n = function(n, o) {
				let r = e.utils.unwrapObservable(o()), i = t(n).find(".snapSetting");
				i.removeClass("angle0 angle1 angle2 angle3 angle4 angle5 angle6 angle7 angle8 angle9 angle10");
				let a = `angle${r}`;
				return i.addClass(a);
			};
			return e.bindingHandlers.angleSnap = { update(e, t) {
				n(e, t);
			} }, { setAngle: n };
		}.apply(t, o)) || (e.exports = r);
	},
	20642: (e, t, n) => {
		var o, r;
		o = [n(74692), n(51786)], void 0 === (r = ((e, t) => t.bindingHandlers.dblclick = { init(n, o, r, i) {
			e(n).on("dblclick", ((e) => o()(i, e))), t.utils.domNodeDisposal.addDisposeCallback(n, (() => e(n).off("dblclick")));
		} }).apply(t, o)) || (e.exports = r);
	},
	27486: (e, t, n) => {
		"use strict";
		n.d(t, {
			G1: () => p,
			He: () => v,
			NF: () => E,
			Pe: () => i,
			Xv: () => r,
			fA: () => T,
			kT: () => h,
			w_: () => f
		});
		var o = n(3162);
		const r = "Aeon Pro", i = 342, a = 272110654, c = 272110652, l = 272110662, d = 272110660, s = 272110667, u = 272110666, g = 272110665, m = 272110664, f = Object.freeze({
			[a]: Object.freeze([c, u]),
			[s]: Object.freeze([c, u]),
			[l]: Object.freeze([d, m]),
			[g]: Object.freeze([d, m])
		}), p = Object.freeze({
			[c]: Object.freeze([a, s]),
			[u]: Object.freeze([a, s]),
			[d]: Object.freeze([l, g]),
			[m]: Object.freeze([l, g])
		}), v = "generic_button", b = Object.freeze({
			DPAD_UP: {
				id: "dpad_up",
				get name() {
					return o.default.data.controller.dpadUp;
				},
				abbr: "D-Up",
				icon: "DpadUp"
			},
			DPAD_DOWN: {
				id: "dpad_down",
				get name() {
					return o.default.data.controller.dpadDown;
				},
				abbr: "D-Down",
				icon: "DpadDown"
			},
			DPAD_LEFT: {
				id: "dpad_left",
				get name() {
					return o.default.data.controller.dpadLeft;
				},
				abbr: "D-Left",
				icon: "DpadLeft"
			},
			DPAD_RIGHT: {
				id: "dpad_right",
				get name() {
					return o.default.data.controller.dpadRight;
				},
				abbr: "D-Right",
				icon: "DpadRight"
			},
			BUTTON_A: {
				id: "button_a",
				get name() {
					return "A " + o.default.data.common.button;
				},
				abbr: "A",
				icon: "ButtonA"
			},
			BUTTON_B: {
				id: "button_b",
				get name() {
					return "B " + o.default.data.common.button;
				},
				abbr: "B",
				icon: "ButtonB"
			},
			BUTTON_X: {
				id: "button_x",
				get name() {
					return "X " + o.default.data.common.button;
				},
				abbr: "X",
				icon: "ButtonX"
			},
			BUTTON_Y: {
				id: "button_y",
				get name() {
					return "Y " + o.default.data.common.button;
				},
				abbr: "Y",
				icon: "ButtonY"
			},
			LEFT_SHOULDER_BUTTON: {
				id: "button_left_shoulder",
				get name() {
					return o.default.data.controller.leftBumper;
				},
				abbr: "LB",
				icon: "ShoulderLB"
			},
			RIGHT_SHOULDER_BUTTON: {
				id: "button_right_shoulder",
				get name() {
					return o.default.data.controller.rightBumper;
				},
				abbr: "RB",
				icon: "ShoulderRB"
			},
			LEFT_STICK_BUTTON: {
				id: "button_left_stick",
				get name() {
					return o.default.data.widgets.stratus.leftStick + " " + o.default.data.common.button;
				},
				abbr: "LS",
				icon: "StickLS"
			},
			RIGHT_STICK_BUTTON: {
				id: "button_right_stick",
				get name() {
					return o.default.data.widgets.stratus.rightStick + " " + o.default.data.common.button;
				},
				abbr: "RS",
				icon: "StickRS"
			},
			TOP_LEFT_PADDLE: {
				id: "paddle_top_left",
				get name() {
					return o.default.data.moments.settings.overlaysNotifications.overlayPositions.topLeft + " " + o.default.data.common.paddle;
				},
				abbr: "P1",
				icon: "PaddleSL1"
			},
			BOTTOM_LEFT_PADDLE: {
				id: "paddle_bottom_left",
				get name() {
					return o.default.data.moments.settings.overlaysNotifications.overlayPositions.bottomLeft + " " + o.default.data.common.paddle;
				},
				abbr: "P2",
				icon: "PaddleSL2"
			},
			TOP_RIGHT_PADDLE: {
				id: "paddle_top_right",
				get name() {
					return o.default.data.moments.settings.overlaysNotifications.overlayPositions.topRight + " " + o.default.data.common.paddle;
				},
				abbr: "P3",
				icon: "PaddleSR1"
			},
			BOTTOM_RIGHT_PADDLE: {
				id: "paddle_bottom_right",
				get name() {
					return o.default.data.moments.settings.overlaysNotifications.overlayPositions.bottomRight + " " + o.default.data.common.paddle;
				},
				abbr: "P4",
				icon: "PaddleSR2"
			},
			LEFT_DIGITAL_TRIGGER: {
				id: "button_left_trigger",
				get name() {
					return o.default.data.widgets.stratus.leftTrigger;
				},
				abbr: "LT",
				icon: "TriggerLT"
			},
			RIGHT_DIGITAL_TRIGGER: {
				id: "button_right_trigger",
				get name() {
					return o.default.data.widgets.stratus.rightTrigger;
				},
				abbr: "RT",
				icon: "TriggerRT"
			},
			GG: {
				id: "gg_action",
				name: "GGICO",
				abbr: "GGACTION",
				icon: "GGICO"
			},
			MOMENTS: {
				id: "moments_action",
				name: "MomentsICO",
				abbr: "GGACTION",
				icon: "MomentsICO"
			},
			SONAR: {
				id: "sonar_action",
				name: "SonarICO",
				abbr: "GGACTION",
				icon: "SonarICO"
			},
			UNMAPPED: {
				id: "unmapped",
				get name() {
					return o.default.data.common.unmapped;
				},
				abbr: "Unmapped",
				icon: "Unmapped"
			}
		}), E = Object.freeze({
			0: b.DPAD_UP,
			1: b.DPAD_DOWN,
			2: b.DPAD_LEFT,
			3: b.DPAD_RIGHT,
			4: b.BUTTON_A,
			5: b.BUTTON_B,
			6: b.BUTTON_X,
			7: b.BUTTON_Y,
			8: b.LEFT_SHOULDER_BUTTON,
			9: b.RIGHT_SHOULDER_BUTTON,
			10: b.LEFT_STICK_BUTTON,
			11: b.RIGHT_STICK_BUTTON,
			12: b.TOP_LEFT_PADDLE,
			13: b.BOTTOM_LEFT_PADDLE,
			14: b.TOP_RIGHT_PADDLE,
			15: b.BOTTOM_RIGHT_PADDLE,
			20: b.LEFT_DIGITAL_TRIGGER,
			21: b.RIGHT_DIGITAL_TRIGGER
		}), h = Object.freeze({
			0: b.DPAD_UP,
			1: b.DPAD_DOWN,
			2: b.DPAD_LEFT,
			3: b.DPAD_RIGHT,
			4: b.BUTTON_A,
			5: b.BUTTON_B,
			6: b.BUTTON_X,
			7: b.BUTTON_Y,
			8: b.LEFT_SHOULDER_BUTTON,
			9: b.RIGHT_SHOULDER_BUTTON,
			10: b.LEFT_STICK_BUTTON,
			11: b.RIGHT_STICK_BUTTON,
			20: b.LEFT_DIGITAL_TRIGGER,
			21: b.RIGHT_DIGITAL_TRIGGER,
			239: b.UNMAPPED,
			241: b.GG,
			242: b.MOMENTS,
			243: b.SONAR
		}), T = {
			get WIRELESS_NOT_CONNECTED() {
				return {
					text: o.default.data.main.reconnectController,
					classes: "iconWarning"
				};
			},
			get WIRELESS_CONNECTED() {
				return {
					text: o.default.data.main.wirelessconnected,
					classes: ""
				};
			},
			get WIRED() {
				return {
					text: o.default.data.common.wired,
					classes: ""
				};
			},
			get BATTERY_NOT_CHARGING() {
				return {
					text: o.default.data.main.chargeMode.remaining,
					classes: "iconBatteryTenSteps"
				};
			},
			get BATTERY_CHARGING() {
				return {
					text: o.default.data.main.chargeMode.charging,
					classes: "iconBatteryTenSteps iconBatteryIsCharging"
				};
			}
		};
	},
	32638: (e, t, n) => {
		"use strict";
		n.d(t, {
			BI: () => o.BI,
			YK: () => o.YK,
			bV: () => o.bV,
			de: () => o.de,
			fv: () => o.fv
		}), n(2967), n(46306);
		var o = n(91572);
	},
	34247: function(e, t, n) {
		var o, r, i;
		r = [n(74692)], void 0 === (i = "function" == typeof (o = function(e) {
			var t = {
				vertical: {
					x: !1,
					y: !0
				},
				horizontal: {
					x: !0,
					y: !1
				},
				both: {
					x: !0,
					y: !0
				},
				x: {
					x: !0,
					y: !1
				},
				y: {
					x: !1,
					y: !0
				}
			}, n = {
				duration: "fast",
				direction: "both",
				viewPadding: 0
			}, o = /^(?:html)$/i, r = function(t, n) {
				n = n || (document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(t, null) : t.currentStyle);
				var o = !(!document.defaultView || !document.defaultView.getComputedStyle), r = {
					top: parseFloat(o ? n.borderTopWidth : e.css(t, "borderTopWidth")) || 0,
					left: parseFloat(o ? n.borderLeftWidth : e.css(t, "borderLeftWidth")) || 0,
					bottom: parseFloat(o ? n.borderBottomWidth : e.css(t, "borderBottomWidth")) || 0,
					right: parseFloat(o ? n.borderRightWidth : e.css(t, "borderRightWidth")) || 0
				};
				return {
					top: r.top,
					left: r.left,
					bottom: r.bottom,
					right: r.right,
					vertical: r.top + r.bottom,
					horizontal: r.left + r.right
				};
			}, i = function(t) {
				var n = t[0], i = o.test(n.nodeName), a = i ? e(window) : t;
				return {
					border: i ? {
						top: 0,
						left: 0,
						bottom: 0,
						right: 0
					} : r(n),
					scroll: {
						top: a.scrollTop(),
						left: a.scrollLeft(),
						maxtop: n.scrollHeight - n.clientHeight,
						maxleft: n.scrollWidth - n.clientWidth
					},
					scrollbar: i ? {
						right: 0,
						bottom: 0
					} : {
						right: a.innerWidth() - n.clientWidth,
						bottom: a.innerHeight() - n.clientHeight
					},
					rect: i ? {
						top: 0,
						left: 0,
						bottom: n.clientHeight,
						right: n.clientWidth
					} : n.getBoundingClientRect()
				};
			};
			e.fn.extend({ scrollintoview: function(r) {
				(r = e.extend({}, n, r)).direction = t["string" == typeof r.direction && r.direction.toLowerCase()] || t.both, "number" == typeof r.viewPadding ? r.viewPadding = {
					x: r.viewPadding,
					y: r.viewPadding
				} : "object" == typeof r.viewPadding && (null == r.viewPadding.x && (r.viewPadding.x = 0), null == r.viewPadding.y && (r.viewPadding.y = 0));
				var a = "";
				!0 === r.direction.x && (a = "horizontal"), !0 === r.direction.y && (a = a ? "both" : "vertical");
				var c = this.eq(0), l = c.parent().closest(":scrollable(" + a + ")");
				if (l.length > 0) {
					l = l.eq(0);
					var d = {
						e: i(c),
						s: i(l)
					}, s = {
						top: d.e.rect.top - (d.s.rect.top + d.s.border.top),
						bottom: d.s.rect.bottom - d.s.border.bottom - d.s.scrollbar.bottom - d.e.rect.bottom,
						left: d.e.rect.left - (d.s.rect.left + d.s.border.left),
						right: d.s.rect.right - d.s.border.right - d.s.scrollbar.right - d.e.rect.right
					}, u = {};
					if (!0 === r.direction.y && (s.top < 0 ? u.scrollTop = Math.max(0, d.s.scroll.top + s.top - r.viewPadding.y) : s.top > 0 && s.bottom < 0 && (u.scrollTop = Math.min(d.s.scroll.top + Math.min(s.top, -s.bottom) + r.viewPadding.y, d.s.scroll.maxtop))), !0 === r.direction.x && (s.left < 0 ? u.scrollLeft = Math.max(0, d.s.scroll.left + s.left - r.viewPadding.x) : s.left > 0 && s.right < 0 && (u.scrollLeft = Math.min(d.s.scroll.left + Math.min(s.left, -s.right) + r.viewPadding.x, d.s.scroll.maxleft))), e.isEmptyObject(u)) e.isFunction(r.complete) && r.complete.call(l[0]);
					else {
						var g = {}, m = l;
						function f(t) {
							e.each(g, (function(e, t) {
								Math.floor(m[e]()) != Math.floor(t) && (r.complete = null, l.stop("scrollintoview"));
							}));
						}
						o.test(l[0].nodeName) && (l = e("html,body"), m = e(window)), m.on("scroll", f), l.stop("scrollintoview").animate(u, {
							duration: r.duration,
							step: function(e, t) {
								g[t.prop] = Math.floor(e);
							},
							queue: "scrollintoview"
						}).eq(0).queue("scrollintoview", (function(t) {
							m.off("scroll", f), e.isFunction(r.complete) && r.complete.call(l[0]), t();
						})), l.dequeue("scrollintoview");
					}
				}
				return this;
			} });
			var a = {
				auto: !0,
				scroll: !0,
				visible: !1,
				hidden: !1
			};
			e.expr[":"].scrollable = e.expr.createPseudo((function(e) {
				return function(n) {
					return function(e, n) {
						n = t["string" == typeof n && n.toLowerCase()] || t.both;
						var r = document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(e, null) : e.currentStyle, i = {
							x: a[r.overflowX.toLowerCase()] || !1,
							y: a[r.overflowY.toLowerCase()] || !1,
							isRoot: o.test(e.nodeName)
						};
						if (!i.x && !i.y && !i.isRoot) return !1;
						var c = {
							height: {
								scroll: e.scrollHeight,
								client: e.clientHeight
							},
							width: {
								scroll: e.scrollWidth,
								client: e.clientWidth
							},
							scrollableX: function() {
								return (i.x || i.isRoot) && this.width.scroll > this.width.client;
							},
							scrollableY: function() {
								return (i.y || i.isRoot) && this.height.scroll > this.height.client;
							}
						};
						return n.y && c.scrollableY() || n.x && c.scrollableX();
					}(n, e);
				};
			}));
		}) ? o.apply(t, r) : o) || (e.exports = i);
	},
	36219: (e, t, n) => {
		"use strict";
		n.d(t, { l: () => R });
		var o = n(96540), r = n(20312), i = n.n(r), a = n(71736), c = n(38391), l = n(43874), d = n(38267);
		const s = d.Ay.div.withConfig({
			displayName: "BaseDialogBox__Container",
			componentId: "sc-1lpv5n2-0"
		})(["display:flex;flex-direction:column;margin:16px 20px;"]), u = d.Ay.div.withConfig({
			displayName: "BaseDialogBox__Content",
			componentId: "sc-1lpv5n2-1"
		})([
			"",
			" color:",
			";padding:16px 0;"
		], l.q2, (({ theme: e }) => e.forgeColors.text.primary));
		function g(e) {
			const t = "0px 0px 10px rgba(0, 0, 0, 0.5), 0px 4px 4px rgba(0, 0, 0, 0.25)", n = (0, o.useContext)(d.Dx), { width: r = 560, zIndex: l = 4, overlayColor: g = "#000", overlayOpacity: m = .5, boxShadow: f = t, shouldCloseOnOverlayClick: p, shouldCloseOnEsc: v = !0, overlayLeft: b = 0, overlayTop: E = 0 } = e, h = function({ width: e, zIndex: t, overlayColor: n, overlayOpacity: o, boxShadow: r, overlayLeft: i, overlayTop: c, titlebarHeight: l, backgroundColor: d }) {
				return {
					overlay: {
						position: "fixed",
						zIndex: t,
						top: `${l + c}px`,
						left: `${i}px`,
						right: 0,
						bottom: 0,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						backgroundColor: (0, a.M)(n, o)
					},
					content: {
						position: "static",
						width: `${e}px`,
						height: "auto",
						top: "auto",
						left: "auto",
						right: "auto",
						bottom: "auto",
						overflow: "auto",
						WebkitOverflowScrolling: "touch",
						border: "none",
						outline: "none",
						padding: "0",
						backgroundColor: d,
						boxShadow: r,
						borderRadius: "3px"
					}
				};
			}({
				width: r,
				zIndex: l,
				overlayColor: g,
				overlayOpacity: m,
				boxShadow: f,
				overlayLeft: b,
				overlayTop: E,
				titlebarHeight: n.titlebarHeight,
				backgroundColor: c.ct.background.elevation1
			});
			return o.createElement(i(), {
				isOpen: e.isOpen,
				onRequestClose: e.onClose,
				onAfterOpen: e.onOpen,
				style: h,
				contentLabel: e.title,
				parentSelector: e.parentSelector,
				shouldCloseOnOverlayClick: p,
				shouldCloseOnEsc: v,
				shouldReturnFocusAfterClose: e.shouldReturnFocusAfterClose
			}, o.createElement(s, { className: e.className }, e.header, o.createElement(u, null, e.children), e.footer));
		}
		var m = n(92165);
		const f = d.Ay.div.withConfig({
			displayName: "HeaderWithIconAndCloseButton__Container",
			componentId: "sc-2h522k-0"
		})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;border-bottom:1px solid ", ";padding-bottom:16px;gap:12px;"], (({ theme: e }) => e.forgeColors.stroke.divider)), p = d.Ay.h3.withConfig({
			displayName: "HeaderWithIconAndCloseButton__Title",
			componentId: "sc-2h522k-1"
		})([
			"",
			" color:",
			";flex-grow:1;margin:0px;"
		], l.GP, (({ theme: e }) => e.forgeColors.text.primary)), v = (0, d.Ay)(m.s_).withConfig({
			displayName: "HeaderWithIconAndCloseButton__Close",
			componentId: "sc-2h522k-2"
		})(["margin:0px;padding:8px;"]), b = d.Ay.span.withConfig({
			displayName: "HeaderWithIconAndCloseButton__IconWrapper",
			componentId: "sc-2h522k-3"
		})(["display:inline-flex;color:", ";svg{width:24px;height:24px;}"], (({ theme: e }) => e.forgeColors.text.primary));
		function E({ className: e, title: t, onClose: n, icon: r, withCloseButton: i = !0 }) {
			return o.createElement(f, { className: e }, r && o.createElement(b, null, r), o.createElement(p, { className: "ModalTitle" }, t), i && o.createElement(v, {
				"data-test-id": "testCloseButton",
				onClick: n,
				className: "ModalCloseButton"
			}));
		}
		const h = d.Ay.div.withConfig({
			displayName: "TwoButtonFooterWithContent__Container",
			componentId: "sc-28ab73-0"
		})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;padding-top:16px;gap:12px;"]), T = d.Ay.div.withConfig({
			displayName: "TwoButtonFooterWithContent__Content",
			componentId: "sc-28ab73-1"
		})(["flex-grow:1;"]);
		function y(e) {
			return o.createElement(h, { className: e.className }, o.createElement(T, null, e.footerContent), e.secondaryButton, e.primaryButton);
		}
		var O = n(43180), C = n(78389);
		const I = d.Ay.div.withConfig({
			displayName: "Dialog__FooterContent",
			componentId: "sc-d0m4vw-0"
		})(["display:flex;justify-content:left;flex-direction:row;align-items:center;flex-grow:1;gap:8px;"]);
		var M;
		function R({ withCloseButton: e = !0, ...t }) {
			const { brandVariant: n = c.bo.PURPLE } = t, [r, i] = (0, o.useState)(!1), a = t.variant === M.CONFIGURATION_WINDOW ? -32 : 0, l = t.primaryButtonStyle ? o.createElement(C.$n, {
				brandVariant: n,
				variant: t.primaryButtonStyle,
				size: C.Mp.SMALL,
				onClick: function() {
					t.onPrimaryButtonClick && t.onPrimaryButtonClick(r), t.checkboxCallback && t.checkboxCallback(r);
				},
				disabled: t.primaryButtonDisabled
			}, t.primaryButtonLabel) : void 0, d = t.secondaryButtonStyle ? o.createElement(C.$n, {
				brandVariant: n,
				variant: t.secondaryButtonStyle,
				size: C.Mp.SMALL,
				onClick: function() {
					t.onSecondaryButtonClick && t.onSecondaryButtonClick(r);
				}
			}, t.secondaryButtonLabel) : void 0, s = o.createElement(I, null, o.createElement(O.S, {
				brandVariant: n,
				checked: r,
				onChange: () => {
					var e;
					i(!r), null === (e = t.onCheckboxChange) || void 0 === e || e.call(t, !r);
				},
				label: t.checkboxLabel
			})), u = l || d || t.checkboxLabel ? o.createElement(y, {
				footerContent: t.checkboxLabel ? s : void 0,
				primaryButton: l,
				secondaryButton: d
			}) : void 0;
			return o.createElement(g, {
				className: t.className,
				isOpen: t.isOpen,
				onOpen: t.onOpen,
				onClose: t.onClose,
				title: t.title,
				parentSelector: t.parentSelector,
				shouldCloseOnOverlayClick: t.shouldCloseOnOverlayClick,
				shouldCloseOnEsc: t.shouldCloseOnEsc,
				shouldReturnFocusAfterClose: t.shouldReturnFocusAfterClose,
				header: o.createElement(E, {
					title: t.title,
					onClose: t.onClose,
					icon: t.icon,
					withCloseButton: e
				}),
				footer: u,
				zIndex: t.zIndex,
				width: t.width,
				overlayTop: a
			}, t.children);
		}
		!function(e) {
			e.CONFIGURATION_WINDOW = "CONFIGURATION_WINDOW";
		}(M || (M = {}));
	},
	54683: (e, t, n) => {
		"use strict";
		n.d(t, {
			Ak: () => o,
			Ay: () => v,
			Mp: () => r
		});
		var o, r, i = n(96540), a = n(82812), c = n(26739), l = n(94018), d = n(38391), s = n(46545);
		function u() {
			return u = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var o in n) ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
				}
				return e;
			}, u.apply(null, arguments);
		}
		!function(e) {
			e.CONTAINED = "contained", e.OUTLINE = "outline", e.ERROR = "error", e.TEXT = "text";
		}(o || (o = {})), function(e) {
			e.SMALL = "small", e.MEDIUM = "medium";
		}(r || (r = {}));
		const g = (e) => {
			const t = (0, d.Rw)(e);
			return {
				contained: {
					backgroundColor: t.enabled,
					color: d.ct.text.onCTA,
					"&:hover": { backgroundColor: t.hover },
					"&:disabled": {
						backgroundColor: t.disabled,
						color: d.ct.text.tertiary
					}
				},
				outline: {
					backgroundColor: "transparent",
					color: d.ct.text.primary,
					border: `1px solid ${d.ct.state.transparent.border}`,
					"&:hover": { backgroundColor: d.ct.state.transparent.hover },
					"&:disabled": { color: d.ct.text.tertiary }
				},
				error: {
					backgroundColor: d.ct.state.error.enabled,
					color: d.ct.text.onCTA,
					"&:hover": { backgroundColor: d.ct.state.error.hover },
					"&:disabled": {
						backgroundColor: d.ct.state.error.disabled,
						color: d.ct.text.tertiary
					}
				},
				text: {
					backgroundColor: "transparent",
					color: d.ct.text.primary,
					"&:hover": { backgroundColor: d.ct.state.transparent.hover },
					"&:disabled": { color: d.ct.text.tertiary }
				}
			};
		}, m = {
			medium: {
				padding: "10px 8px",
				minWidth: 40,
				height: 40,
				...l.qP
			},
			small: {
				padding: "8px",
				minWidth: 32,
				height: 32,
				...l.ZD
			}
		}, f = (0, c.Ay)("span")({
			padding: "0px 4px",
			lineHeight: "normal"
		}), p = (0, c.Ay)(a.A, { shouldForwardProp: (e) => "buttonStyle" !== e && "buttonSize" !== e && "iconSize" !== e })((({ buttonStyle: e = {}, buttonSize: t = {}, iconSize: n }) => ({
			borderRadius: 4,
			...t,
			...e,
			"& .MuiButton-startIcon, & .MuiButton-endIcon": {
				margin: 0,
				"& > *:first-child": { fontSize: n }
			},
			"&.MuiButton-loading": { "& .forge-button-content, & .MuiButton-startIcon, & .MuiButton-endIcon": { opacity: 0 } }
		})));
		function v(e) {
			const { children: t, disabled: n = !1, loading: a = !1, variant: c = o.CONTAINED, size: v = r.MEDIUM, brandVariant: b = d.bo.PURPLE, ...E } = e, h = v === r.MEDIUM ? l.qP.lineHeight : l.ZD.lineHeight, T = v === r.MEDIUM ? 20 : 16, y = g(b), O = void 0 === t ? t : i.createElement(f, { className: "forge-button-content" }, t);
			return i.createElement(p, u({ className: "steelForge-button" }, E, {
				"aria-busy": a,
				buttonStyle: y[c],
				buttonSize: m[v],
				disabled: n || a,
				iconSize: h,
				loading: a,
				loadingIndicator: i.createElement(s.P, {
					color: s.B.TEXT,
					size: T
				}),
				loadingPosition: "center"
			}), O);
		}
	},
	57571: (e, t, n) => {
		"use strict";
		n.d(t, { X: () => d });
		var o = n(3162), r = n(16753), i = n.n(r), a = n(39795), c = n(51786), l = n.n(c);
		const d = (e) => {
			const t = l().observable(!1), n = l().observable({
				sender: "c",
				val: !1
			}), r = l().observable({
				sender: "c",
				val: !1
			});
			let c = e.save;
			e.save = (l) => {
				(0, a.Ho)(e.deviceId);
				let d = {
					title: o.default.data.widgets.rangeExtend.title,
					text: o.default.data.widgets.rangeExtend.savePrompt,
					accept: o.default.data.common.confirm,
					cancel: o.default.data.common.cancel,
					dialogClasses: "danger",
					onCancelCb: () => (r({
						sender: "c",
						val: !1
					}), t(!0), n({
						sender: "c",
						val: !1
					}), l())
				};
				if (!n().val) return c(l);
				i().showConfirmationDialog(d, ((e) => c((function() {
					return r({
						sender: "c",
						val: !1
					}), n({
						sender: "c",
						val: !1
					}), t(!1), e(), l();
				}))));
			};
			const d = {
				isNewValue: n,
				valueInit: r,
				cancelChanage: t
			};
			e.rangeExtendProps = d;
		};
	},
	61967: (e, t, n) => {
		var o, r;
		o = [
			n(51786),
			n(74692),
			n(3162),
			n(18404),
			n(33406),
			n(16753),
			n(87977),
			n(87990),
			n(17941),
			n(66814),
			n(72629),
			n(55489),
			n(79220),
			n(96979),
			n(78823),
			n(97265),
			n(38453),
			n(28849),
			n(20642)
		], void 0 === (r = function(e, t, n, o, r, i, a, c, l, d, s, u, g, m, f) {
			let p = function(t) {
				let n = [`${t.type}`];
				return t.highlight = e.observable(!1), t.editing = e.observable(!1), t.contextMenuOpened = e.observable(!1), t.classes = e.pureComputed((function() {
					let e = [];
					return ("delay" !== t.type && t.highlight() || t.contextMenuOpened()) && e.push("pairedHover"), t.editing() && e.push("editing"), n.concat(e).join(" ");
				})), t;
			}, v = function(e) {
				let t = {
					title: n.data.macroEditor.limitModals.title,
					text: n.data.macroEditor.limitModals.maxEventsText.replace("MAX_EVENTS", e.maxEvents),
					accept: n.data.common.ok
				};
				return i.showMessageDialog(t);
			}, b = function(e, t) {
				return e() ? (function() {
					let e = {
						text: n.data.deviceConfig.modalRevertConfigText,
						title: n.data.deviceConfig.modalRevertConfigTitle,
						accept: n.data.common.discard,
						cancel: n.data.common.cancel
					};
					i.showConfirmationDialog(e, (function(e) {
						return e(), t();
					}));
				}(), !1) : (t(), !0);
			}, E = function() {
				r.unregister("recordedDeviceEvent"), r.unregister("stoppedDeviceEventRecording");
			}, h = function(e, t, n, o) {
				return b(e, null != o ? () => o() : function() {
					return t ? n({}, (() => l.currentWindow().closeWindow())) : l.currentWindow().closeWindow();
				});
			};
			return { init(l, b) {
				let T = o.init(p);
				T.railOpen = e.observable(!0), T.useTransitionOnPanel = e.observable(!1), T.load(l, b), T.recordingMode = e.observable(!1), T.emptyAndNotRecording = e.pureComputed((() => {
					var e;
					return 0 === (null === (e = T.selectedMacro()) || void 0 === e ? void 0 : e.eventsModel.events().length) && !T.recordingMode();
				})), T.showManagePanel = function() {
					return T.useTransitionOnPanel(!0), c.config.toggleMacroEditorPanel();
				}, T.currentlyRecording = e.observable(!1), T.macroRecorded = e.pureComputed((() => {
					var e;
					return (null === (e = T.selectedMacro()) || void 0 === e ? void 0 : e.eventsModel.events().length) > 0 && !1 === T.currentlyRecording();
				})), T.macroEdited = e.pureComputed((() => {
					var e;
					return !0 === (null === (e = T.selectedMacro()) || void 0 === e ? void 0 : e.hasEditorChanged()) && !1 === T.currentlyRecording();
				})), T.revertToSavedMacro = function() {
					return T.reloadMacro(T.selectedMacro(), (() => T.selectedMacro().hasEditorChanged.reset()));
				}, T.maxEvents = 250;
				let y = function(e) {
					return e.preventDefault(), e.stopPropagation(), !1;
				}, O = function(e) {
					let n = e ? "on" : "off";
					return t(window)[n]("keydown", y), t(window)[n]("keypress", y), t(window)[n]("keyup", y);
				}, C = function() {
					return T.currentlyRecording(!1), T.recordingMode(!1), O(!1);
				};
				var I;
				T.startRecording = function() {
					return O(!0), T.selectedMacro().isFakeMacro() && T.selectMacro(T.createNewMacro()), T.clearMacro(), o.startRecording((() => T.recordingMode(!0))), r.register("recordedDeviceEvent", T.newEvent), r.register("stoppedDeviceEventRecording", (function() {
						return C(), E(), function(e) {
							e.stopRecording({ keepLastMouseEvents: !0 });
							let t = {
								title: n.data.macroEditor.limitModals.title,
								text: n.data.macroEditor.limitModals.idleTimeText,
								accept: n.data.common.ok
							};
							return i.showMessageDialog(t);
						}(T);
					})), T.selectedMacro().eventsModel.recordingOptions.isCustom() && T.selectedMacro().eventsModel.recordingOptions.update("asIs"), T.currentlyRecording(!0);
				}, T.stopRecording = function(e, t) {
					return C(), o.stopRecording((function() {
						return null != e && e.keepLastMouseEvents || T.selectedMacro().removeLastMouseEvents(), E(), T.selectedMacro().eventsModel.addMissingKeyUpEvents(), null != t && "function" == typeof t ? t() : t;
					}));
				}, T.newEvent = function(e) {
					let t = T.selectedMacro().eventsModel.getMissingKeyUpEvents();
					return T.selectedMacro().eventsModel.events().length + t.length < T.maxEvents ? T.selectedMacro().addNewEventToModel(e) : (t.length > 1 && (T.selectedMacro().eventsModel.events().push(t[0]), T.selectedMacro().eventsModel.removeEvent(t[0])), T.stopRecording(), v(T));
				}, T.addNewMacro = function() {
					return h(T.macroEdited, T.currentlyRecording, T.stopRecording, (() => T.reloadMacro(T.selectedMacro(), (function() {
						return T.selectMacro(T.createNewMacro()), T.initNewKeypressMacro();
					}))));
				}, T.addNewTextMacro = function() {
					return h(T.macroEdited, T.currentlyRecording, T.stopRecording, (() => T.reloadMacro(T.selectedMacro(), (function() {
						return T.selectMacro(T.createNewMacro(!0)), T.initNewTextMacro();
					}))));
				}, T.showInfoScreen = function() {
					return h(T.macroEdited, T.currentlyRecording, T.stopRecording, (function() {
						let e = T.macros().filter(((e) => 0 === e.id))[0];
						return T.reloadMacro(e, (() => T.selectMacro(e))), T.typeInfoPageVisible(!0);
					}));
				}, T.saveMacro = function() {
					if (T.selectedMacro().eventsModel.events().length > T.maxEvents) return v(T);
					{
						const e = T.macros().filter(((e) => !e.isFakeMacro())).filter(((e) => !e.isTextMacro())).length, t = T.macros().filter(((e) => !e.isFakeMacro())).filter(((e) => e.isTextMacro())).length;
						return m.trackEvent(f.elementClicked("save_macro", "button", {
							type: T.selectedMacro().isTextMacro() ? "text" : "keypress",
							numberOfExistingTextMacros: t,
							numberOfExistingKeypressMacros: e,
							device: window.ssenextData.name
						})), T.selectedMacro().update(), T.selectedMacro().hasEditorChanged.reset();
					}
				}, T.clearMacro = () => T.selectedMacro().eventsModel.clear(), T.clearTextMacro = () => T.selectedMacro().text(""), T.deleteMacroModal = (e) => function(e, t) {
					let o = {
						title: n.data.macroEditor.deleteMacro,
						text: n.data.macroEditor.modalText.replace("MACRO_NAME", e.name()),
						accept: n.data.common.yes,
						cancel: n.data.common.no
					};
					return i.showConfirmationDialog(o, (function(n) {
						return t.selectedMacro().id === e.id && t.selectMacro(t.nextMacro(e)), t.deleteMacro(e, (() => n()));
					}));
				}(e, T), T.renameMacroModal = (e) => function(e, t) {
					let n = t.macroModelForDialog.macro;
					return n.id = e.id, n.name(e.name()), a.show((function(o) {
						return e.name(n.name()), t.renameMacro(e), o();
					}));
				}(e, T), T.macroMenuItems = (I = T, {
					delete: {
						name: n.data.common.delete,
						icon: "delete",
						disabled: () => !1,
						callback: I.deleteMacroModal
					},
					rename: {
						name: n.data.common.rename,
						icon: "edit",
						disabled: () => !1,
						callback: I.renameMacroModal
					}
				}), T.macroModelForDialog = function(t) {
					let n = {
						macro: t.emptyMacroForDialog(),
						nameErrors: e.observableArray([])
					};
					return n.nameErrors.subscribe((function(t) {
						let n = e.utils.unwrapObservable(t);
						return a.setSaveDisabled(0 !== n.length);
					})), e.computed((function() {
						return n.macro.name(), n.macro.validate(((e) => ((e) => n.nameErrors(e.nameValidations || []))(e)));
					})), n;
				}(T), T.separatorContextMenu = function(e) {
					if (!T.currentlyRecording()) return d.forSeparator({ insert: {
						cb: () => (T.selectedMacro().eventsModel.insertDelayEventBefore(e), T.selectedMacro().eventsModel.recordingOptions.update("custom")),
						disabled: !T.selectedMacro().eventsModel.canAddDelayEventBefore(e) || T.selectedMacro().eventsModel.events().length >= T.maxEvents
					} });
				}, T.eventContextMenu = function(e, n) {
					if (T.currentlyRecording()) return;
					let o = T.selectedMacro().eventsModel.correspondingEventFor(e), r = T.selectedMacro().eventsModel.events.indexOf(o) - 1, i = T.selectedMacro().eventsModel.events.indexOf(e) - 1, a = function(t) {
						if (e.editing(t), null != o) return o.editing(t);
					}, c = function(t) {
						if (e.contextMenuOpened(t), null != o) return o.contextMenuOpened(t);
					}, l = function(e, n, o) {
						let r = "pairedEventHover", i = t("#macroEvents .event");
						return null != o ? (i.eq(e).removeClass(r), void i.eq(n).removeClass(r)) : (i.eq(e).addClass(r), i.eq(n).addClass(r));
					}, s = function(e) {
						return e.on("mouseover", ((e) => l(r, i))), e.on("mouseout", ((e) => l(r, i, !0)));
					}, u = () => T.selectedMacro().eventsModel.removeEvent(e), g = function() {
						let t = `${e.label()}`;
						return {
							onOpen: () => e.contextMenuOpened(!0),
							onClose: () => (e.contextMenuOpened(!1), c(!1)),
							delete: { cb: () => (T.selectedMacro().eventsModel.recordingOptions.update("custom"), u()) },
							edit: {
								before: () => (c(!1), e.editing(!0)),
								after(n) {
									if (e.editing(!1), null != n && "" !== n && n !== t) return e.update(n), T.selectedMacro().eventsModel.recordingOptions.update("custom"), T.selectedMacro().hasEditorChanged.markModified();
								}
							}
						};
					}, m = function(e) {
						if (null != e) {
							let t = T.selectedMacro().eventsModel.previousDelayEvent(e);
							if (null != t) return t.contextMenuOpened(!0);
						}
					}, f = function() {
						let t = T.selectedMacro().eventsModel.delayAtStartAfterRemoving(e, o);
						if (t) return t.contextMenuOpened(!0);
					}, p = () => ({
						delete: {
							before: () => (m(e), m(o), f()),
							cb: u
						},
						edit: {
							before: () => (c(!1), a(!0)),
							update(t) {
								if (e.label(t), null != o) return o.label(t);
							},
							after(t) {
								if (a(!1), null != t) return T.selectedMacro().eventsModel.update(e, t), T.selectedMacro().hasEditorChanged.markModified();
							}
						},
						onOpen: () => (c(!0), s(t(".eventContextMenu .icon-delete"))),
						onClose: () => (c(!1), l(r, i, !0))
					});
					return {
						contextmenu: {
							delay: () => d.forDelay(n, g()),
							mouseButton: () => d.forMouse(n, {
								delete: {
									cb: u,
									before: () => (m(e), m(o), f())
								},
								onOpen: () => (c(!0), s(t(".eventContextMenu .icon-delete"))),
								onClose: () => (c(!1), l(r, i, !0))
							}),
							key: () => d.forKey(n, p())
						},
						dblclick: {
							delay: () => d.editDelayEvent(n, g().edit),
							key: () => d.editKeyEvent(n, p().edit),
							mouseButton() {}
						}
					}[n.type][e.type]();
				}, T.eventFunctions = {
					onHover(e) {
						e.highlight(!0);
						let t = T.selectedMacro().eventsModel.correspondingEventFor(e);
						if (null != t) return t.highlight(!0);
					},
					onLoseFocus(e) {
						e.highlight(!1);
						let t = T.selectedMacro().eventsModel.correspondingEventFor(e);
						if (null != t) return t.highlight(!1);
					}
				}, T.closeOrSwitchAway = () => h(T.macroEdited, T.currentlyRecording, T.stopRecording, null), T.checkUnsavedChangesAndSelectMacro = function(e, t) {
					if (!1 === T.currentlyRecording()) {
						let t = (e) => T.reloadMacro(T.selectedMacro(), (() => T.selectMacro(e))), n = () => T.reloadMacro(T.selectedMacro(), (() => T.addNewMacro()));
						return e === T ? h(T.macroEdited, T.currentlyRecording, T.stopRecording, (() => n())) : T.macroEdited() && e.id !== T.selectedMacro().id ? h(T.macroEdited, T.currentlyRecording, T.stopRecording, (() => t(e))) : T.selectMacro(e);
					}
				}, T.typeInfoPageVisible = e.observable(!1), T.keypressUIVisible = e.observable(!0), T.textUIVisible = e.observable(!1), T.initNewKeypressMacro = function() {
					return T.typeInfoPageVisible(!1), T.keypressUIVisible(!0), T.textUIVisible(!1);
				}, T.initNewTextMacro = function() {
					return T.typeInfoPageVisible(!1), T.keypressUIVisible(!1), T.textUIVisible(!0);
				}, T.initMoreInfoScreen = function() {
					return T.typeInfoPageVisible(!0), T.keypressUIVisible(!1), T.textUIVisible(!1);
				}, T.selectedMacroType.subscribe((function(e) {
					return e === u.bindingTypes.textMacro ? T.initNewTextMacro() : e === u.bindingTypes.customAction ? T.initNewKeypressMacro() : T.initMoreInfoScreen();
				})), T.showRecordingOptions = function() {
					let e = T.selectedMacro().eventsModel.recordingOptions;
					var t = n.data.macroEditor.delayOptions;
					let o = (e.isCustom() || e.isNoDelay()) && T.selectedMacro().eventsModel.getNonDelayEventCount() > T.maxEvents / 2;
					return {
						className: "dataMenuTitle macroRecordingOptions",
						title: t.title,
						items: {
							sep1: "-",
							asIs: {
								name: t.asIs,
								icon: e.isAsIs() ? "check" : void 0,
								disabled: o
							},
							fixed: {
								name: `${t.fixed} (${e.delay()}ms)`,
								icon: e.isFixed() ? "check" : void 0,
								disabled: o
							},
							noDelay: {
								name: t.noDelay,
								icon: e.isNoDelay() ? "check" : void 0
							},
							custom: {
								name: t.custom,
								icon: e.isCustom() ? "check" : void 0,
								disabled: !e.isCustom()
							}
						},
						callback: (o, r) => "fixed" === o ? i.showInputDialog({
							selector: "#FixedDelayDialog",
							dialogClasses: "fixedDelayDialog",
							title: t.customDialog.title,
							accept: n.data.common.ok,
							cancel: n.data.common.cancel,
							initialvalue: e.delay(),
							cb: (t) => e.update("fixed", parseInt(t))
						}) : e.update(o)
					};
				}, T.showNewMacroTypeOptions = () => ({
					className: "dataMenuTitle macroNewType",
					items: {
						keypress: {
							name: n.data.macroEditor.keypressMacro,
							icon: "keypress"
						},
						text: {
							name: n.data.macroEditor.textMacro,
							icon: "text"
						},
						info: {
							name: n.data.common.moreInfo,
							icon: "info"
						}
					},
					callback(e, t) {
						switch (e) {
							case "keypress":
							default: return T.addNewMacro();
							case "text": return T.addNewTextMacro();
							case "info": return T.showInfoScreen();
						}
					}
				});
				let M = [s.keystrokeActionModel(), s.keystrokeActionModel()];
				T.selectedMacro.subscribe((function(e) {
					if (e.isTextMacro()) return M[0].actionCodes(e.preTextEvents()), M[1].actionCodes(e.postTextEvents());
				}));
				for (let e = 0; e < M.length; e++) {
					var R = M[e];
					!function() {
						let t = e;
						R.setActionRecordCb((function(e) {
							return 0 === t ? T.selectedMacro().preTextEvents(e) : T.selectedMacro().postTextEvents(e);
						}));
					}();
				}
				return T.keyPressRecording = (e) => function() {
					return M[1 ^ e].stopRecording(), M[e].startRecording();
				}, T.keyPressText = (t) => e.pureComputed((function() {
					return M[t].isRecording() && M[t].actionCodes().length < 1 ? n.data.widgets.recording.pressAKey : M[t].actionCodes().length < 1 ? n.data.macroEditor.recordPlaceholder : M[t].displayText();
				})), T.keyPressClasses = (t) => e.pureComputed((() => M[t].classes())), T.keyPressIsEmpty = (t) => e.pureComputed((() => 0 === M[t].actionCodes().length)), T.keyPressClear = (e) => function() {
					return M[e].stopRecording(), M[e].actionCodes([]), 0 === e ? T.selectedMacro().preTextEvents([]) : T.selectedMacro().postTextEvents([]);
				}, T.keyPressRecordingState = (t) => e.pureComputed((() => M[t].recordingState())), T.guiFinishedRender = () => t(".textMacros").off("paste").on("paste", (function(e) {
					return t(this).find(".textData").blur().focus();
				})), g.register(g.events.MACRO_ADDED, (() => {
					var e;
					return T.load(null, { selectedMacroID: null === (e = T.selectedMacro()) || void 0 === e ? void 0 : e.id });
				})), g.register(g.events.MACRO_SELECT, ((e) => T.load(null, { selectedMacroID: e }))), T;
			} };
		}.apply(t, o)) || (e.exports = r);
	},
	62749: (e, t, n) => {
		"use strict";
		n.r(t), n.d(t, {
			EFFECTS: () => i,
			EFFECT_DIRECTIONS: () => a,
			EFFECT_DIRECTION_TO_LOCALIZATION_KEY_MAPPINGS: () => d,
			EFFECT_DIRECTION_TO_VALUES_MAPPINGS: () => s,
			EFFECT_TO_EFFECT_TYPE_MAPPINGS: () => c,
			EFFECT_TO_LOCALIZATION_KEY_MAPPINGS: () => l,
			EFFECT_TYPES: () => o,
			REACTIVE_EFFECTS: () => r
		});
		const o = {
			SINGLE_COLOR: "SINGLE_COLOR",
			COLORSHIFT: "COLORSHIFT",
			GRADIENT: "GRADIENT",
			BREATHE: "BREATHE",
			DISABLED: "DISABLED",
			REACTIVE: "REACTIVE",
			MIXED: "MIXED",
			AUDIO_VISUALIZER: "AUDIO_VISUALIZER"
		}, r = {
			DISABLED: "DISABLED",
			LINE: "LINE",
			RIPPLE: "RIPPLE",
			FADE: "FADE",
			WEST_COAST: "WEST_COAST",
			MIXED: "MIXED",
			ON_BOARD: "ON_BOARD"
		}, i = {
			SINGLE_COLOR: "SINGLE_COLOR",
			COLORSHIFT: "COLORSHIFT",
			GRADIENT: "GRADIENT",
			BREATHE: "BREATHE",
			DISABLED: "DISABLED",
			MIXED: "MIXED",
			VAPOR_DREAMS: "VAPOR_DREAMS",
			PRISM: "PRISM",
			ELECTRIC_ORANGE: "ELECTRIC_ORANGE",
			WEST_COAST: "WEST_COAST",
			ON_BOARD: "ON_BOARD",
			HAZE: "HAZE",
			RED: "RED",
			GREEN: "GREEN",
			BLUE: "BLUE",
			WHITE: "WHITE",
			YELLOW: "YELLOW",
			PURPLE: "PURPLE",
			ORANGE: "ORANGE",
			WARP_DRIVE: "WARP_DRIVE",
			CHASING_GHOSTS: "CHASING_GHOSTS",
			DISCO_MODE: "DISCO_MODE",
			AUDIO_VISUALIZER: "AUDIO_VISUALIZER",
			RAINBOW: "RAINBOW",
			HEAT_ORANGE: "HEAT_ORANGE",
			FROST_BLUE: "FROST_BLUE"
		}, a = {
			VERTICAL: "VERTICAL",
			HORIZONTAL: "HORIZONTAL",
			RADIAL: "RADIAL"
		}, c = {
			[i.SINGLE_COLOR]: o.SINGLE_COLOR,
			[i.COLORSHIFT]: o.COLORSHIFT,
			[i.GRADIENT]: o.GRADIENT,
			[i.BREATHE]: o.BREATHE,
			[i.DISABLED]: o.DISABLED,
			[i.MIXED]: o.MIXED,
			[i.VAPOR_DREAMS]: o.GRADIENT,
			[i.PRISM]: o.GRADIENT,
			[i.ELECTRIC_ORANGE]: o.GRADIENT,
			[i.RED]: o.SINGLE_COLOR,
			[i.GREEN]: o.SINGLE_COLOR,
			[i.BLUE]: o.SINGLE_COLOR,
			[i.WHITE]: o.SINGLE_COLOR,
			[i.YELLOW]: o.SINGLE_COLOR,
			[i.PURPLE]: o.SINGLE_COLOR,
			[i.ORANGE]: o.SINGLE_COLOR,
			[i.WARP_DRIVE]: o.COLORSHIFT,
			[i.CHASING_GHOSTS]: o.COLORSHIFT,
			[i.DISCO_MODE]: o.COLORSHIFT,
			[i.AUDIO_VISUALIZER]: o.AUDIO_VISUALIZER,
			[i.RAINBOW]: o.COLORSHIFT,
			[i.HEAT_ORANGE]: o.COLORSHIFT,
			[i.FROST_BLUE]: o.COLORSHIFT
		}, l = {
			[i.SINGLE_COLOR]: "widgets.advancedLighting.effects.singleColor",
			[i.COLORSHIFT]: "widgets.advancedLighting.effects.colorShift",
			[i.GRADIENT]: "widgets.advancedLighting.effects.gradient",
			[i.BREATHE]: "widgets.advancedLighting.effects.breathe",
			[i.DISABLED]: "widgets.advancedLighting.effects.disabled",
			[i.MIXED]: "widgets.advancedLighting.effects.mixed",
			[i.VAPOR_DREAMS]: "widgets.advancedLighting.effects.vapor",
			[i.PRISM]: "widgets.advancedLighting.effects.prism",
			[i.ELECTRIC_ORANGE]: "widgets.advancedLighting.effects.electricOrange",
			[i.WEST_COAST]: "widgets.advancedLighting.effects.westCoast",
			[i.HAZE]: "widgets.advancedLighting.effects.haze",
			[i.ON_BOARD]: "widgets.advancedLighting.effects.onBoard",
			[i.RED]: "common.red",
			[i.GREEN]: "common.green",
			[i.BLUE]: "common.blue",
			[i.WHITE]: "common.white",
			[i.YELLOW]: "common.yellow",
			[i.PURPLE]: "common.purple",
			[i.ORANGE]: "common.orange",
			[i.WARP_DRIVE]: "templates.lightingTemplates.warpDrive",
			[i.CHASING_GHOSTS]: "widgets.advancedLighting.effects.chasingGhosts",
			[i.DISCO_MODE]: "templates.lightingTemplates.discoMode",
			[i.AUDIO_VISUALIZER]: "widgets.advancedLighting.effects.audioVisualizer",
			[i.RAINBOW]: "widgets.advancedLighting.effects.rainbow",
			[i.HEAT_ORANGE]: "widgets.advancedLighting.effects.heatOrange",
			[i.FROST_BLUE]: "widgets.advancedLighting.effects.frostBlue",
			[r.DISABLED]: "widgets.advancedLighting.effects.disabled",
			[r.LINE]: "widgets.advancedLighting.effects.line",
			[r.RIPPLE]: "widgets.advancedLighting.effects.ripple",
			[r.FADE]: "widgets.advancedLighting.effects.fade",
			[r.WEST_COAST]: "widgets.advancedLighting.effects.westCoast"
		}, d = {
			[a.VERTICAL]: "common.vertical",
			[a.HORIZONTAL]: "common.horizontal",
			[a.RADIAL]: "common.radial"
		}, s = {
			[a.VERTICAL]: 1,
			[a.HORIZONTAL]: 0,
			[a.RADIAL]: 2
		};
	},
	66814: (e, t, n) => {
		var o, r;
		o = [
			n(88496),
			n(55489),
			n(3162),
			n(33406),
			n(98807),
			n(74692)
		], void 0 === (r = function(e, t, n, o, r, i) {
			let a = function(e) {
				let t = i(e.target);
				return t.is("li") && (t = t.children(".info")), t.is("label") && (t = t.parent().children(".info")), t;
			}, c = (e, t) => ({
				name: n.data.common.delete,
				icon: "delete",
				callback() {
					null != t && t();
					let n = !1;
					return i("li.event.pairedHover").addClass("deleting").on("animationend webkitAnimationEnd", (function() {
						if (!n) return n = !0, e();
					})), !0;
				}
			}), l = function(e) {
				let t = document.createRange();
				t.selectNodeContents(e);
				let n = window.getSelection();
				return n.removeAllRanges(), n.addRange(t);
			}, d = function(e, t) {
				let n = a(e), o = n.get(0), r = function() {
					return n.off("focusout"), n.off("keypress"), n.off("paste"), t.after(function() {
						let e = o.innerText.replace(/\D/g, "").trim().substring(0, 16);
						return 0 !== e.length ? parseInt(e).toString() : e;
					}());
				};
				return n.on("focusout", r), n.on("keypress", (function(e) {
					if (13 === e.keyCode || 27 === e.keyCode) return r();
					(e.keyCode < 48 || e.keyCode > 57 || o.innerText.length >= 16) && e.preventDefault();
				})), n.on("paste", (function(e) {
					const t = e.originalEvent.clipboardData.getData("text").replace(/\D/g, ""), n = window.getSelection();
					if (!n.rangeCount) return !1;
					n.deleteFromDocument(), n.getRangeAt(0).insertNode(document.createTextNode(t)), e.preventDefault();
				})), n.focus(), t.before(), l(o);
			}, s = function(n, i) {
				let c = a(n), d = c.get(0), s = e.fromData({});
				s.recordingOptions.recordOnly(t.eventTypes.key, "down");
				let u = function() {
					c.off("focusout");
					let e = s.events();
					return e.length > 0 ? i.after(e[e.length - 1].toJSON()) : i.after();
				};
				return c.on("focusout", (function() {
					return r.submit("stopMacroRecording"), o.unregister("recordedDeviceEvent"), o.unregister("stoppedDeviceEventRecording"), u();
				})), o.register("recordedDeviceEvent", (function(e) {
					let t = s.addNewEvent(e);
					if (null != t) return i.update(t.label()), d.innerText = t.label(), l(d);
				})), o.register("stoppedDeviceEventRecording", u), r.submit("startMacroRecording", (function() {
					return i.before(), c.focus(), l(d), c.on("keydown", (function(e) {
						return 9 === e.keyCode && e.preventDefault(), !1;
					})), c.on("keyup", (function(e) {
						9 === e.keyCode && e.preventDefault();
						let t = s.events();
						return t.length > 0 && (d.innerText = t[t.length - 1].label(), l(d)), !1;
					}));
				}), { timeout: 10 });
			};
			return {
				forSeparator: (e) => i.contextMenu({
					selector: ".separator",
					build: () => ({
						className: "eventContextMenu",
						items: { insert: {
							name: n.data.macroEditor.insertDelay,
							icon: "clock",
							disabled: e.insert.disabled,
							callback: e.insert.cb
						} },
						events: { hide: () => i.contextMenu("destroy", ".separator") }
					})
				}),
				forMouse: (e, t) => i.contextMenu({
					selector: "li.event",
					build: () => ({
						className: "eventContextMenu",
						items: { delete: c(t.delete.cb, t.delete.before) },
						events: {
							show: t.onOpen,
							hide: () => (t.onClose(), i.contextMenu("destroy", "li.event"))
						}
					})
				}),
				forDelay: (e, t) => i.contextMenu({
					selector: "li.event",
					build: () => ({
						className: "eventContextMenu",
						items: {
							edit: {
								name: n.data.common.edit,
								icon: "edit",
								callback: () => d(e, t.edit)
							},
							delete: c(t.delete.cb)
						},
						events: {
							show: t.onOpen,
							hide: () => (t.onClose(), i.contextMenu("destroy", "li.event"))
						}
					})
				}),
				forKey: (e, t) => i.contextMenu({
					selector: "li.event",
					build: () => ({
						className: "eventContextMenu",
						items: {
							edit: {
								name: n.data.common.edit,
								icon: "edit",
								callback: () => (s(e, t.edit), !0)
							},
							delete: c(t.delete.cb, t.delete.before)
						},
						events: {
							show: t.onOpen,
							hide: () => (t.onClose(), i.contextMenu("destroy", "li.event"))
						}
					})
				}),
				editKeyEvent: s,
				editDelayEvent: d
			};
		}.apply(t, o)) || (e.exports = r);
	},
	69373: (e, t, n) => {
		"use strict";
		n.d(t, { $I: () => i });
		var o = n(5556), r = n.n(o);
		r().shape({
			enabled: r().bool.isRequired,
			frequency: r().number.isRequired,
			gain: r().number.isRequired,
			qFactor: r().number.isRequired,
			filterType: r().number.isRequired
		}), r().shape({
			decimals: r().number.isRequired,
			increments: r().number.isRequired
		}), r().shape({
			type: r().string.isRequired,
			value: r().number.isRequired,
			localizedLabel: r().string.isRequired,
			qMin: r().number,
			qMax: r().number
		});
		const i = [
			{
				type: "peakingEQ",
				value: 1,
				localizedLabel: "soundstage.equalizer.filterTypes.peakingEq"
			},
			{
				type: "lowPass",
				value: 2,
				localizedLabel: "soundstage.equalizer.filterTypes.lowPass"
			},
			{
				type: "highPass",
				value: 3,
				localizedLabel: "soundstage.equalizer.filterTypes.highPass"
			},
			{
				type: "lowShelving",
				value: 4,
				localizedLabel: "soundstage.equalizer.filterTypes.lowShelving"
			},
			{
				type: "highShelving",
				value: 5,
				localizedLabel: "soundstage.equalizer.filterTypes.highShelving"
			},
			{
				type: "notchFilter",
				value: 6,
				localizedLabel: "soundstage.equalizer.filterTypes.notchFilter"
			}
		];
	},
	70259: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => d });
		var o = n(96540), r = n(27331), i = n(28764), a = n(38267);
		const c = a.Ay.div.withConfig({
			displayName: "ForceFirmwareUpdateModal__TextContainer",
			componentId: "sc-1k7ktfi-0"
		})(["display:flex;align-items:flex-start;"]), l = a.Ay.p.withConfig({
			displayName: "ForceFirmwareUpdateModal__Description",
			componentId: "sc-1k7ktfi-1"
		})(["margin:0;"]), d = function(e) {
			const { description: t, isOpen: n, onUpdateFirmwareClick: a, onCancel: d, routingFromEngine: s = !0, withCloseButton: u = !1 } = e, g = (0, r.o)();
			return o.createElement(i.lG, {
				isOpen: n,
				onClose: d,
				onSecondaryButtonClick: d,
				onPrimaryButtonClick: a,
				title: g.getText("main.firmwareUpdateRequired"),
				withCloseButton: u,
				primaryButtonLabel: s ? g.getText("main.updateFirmware") : g.getText("main.goToEngine"),
				secondaryButtonLabel: g.getText("common.cancel"),
				secondaryButtonStyle: i.Ak.OUTLINE,
				primaryButtonStyle: i.Ak.CONTAINED
			}, o.createElement(c, null, o.createElement(l, null, t ?? g.getText("main.firmwareUpdateRequiredText"))));
		};
	},
	78389: (e, t, n) => {
		"use strict";
		n.d(t, {
			$n: () => o.Ay,
			Ak: () => o.Ak,
			Mp: () => o.Mp
		});
		var o = n(54683);
	},
	78823: (e, t, n) => {
		"use strict";
		n.r(t), n.d(t, {
			appError: () => E,
			contentImpression: () => f,
			deepLinkOpened: () => h,
			elementClicked: () => v,
			elementViewed: () => p,
			event: () => u,
			externalRedirect: () => b,
			screenViewed: () => g,
			settingChanged: () => m
		});
		const o = "Screen Viewed", r = "Content Impression", i = "Element Clicked", a = "Element Viewed", c = "External Redirect", l = "Setting Changed", d = "App Error", s = "Deep Link Opened";
		function u(e, t) {
			return {
				event: e,
				properties: t
			};
		}
		function g(e, t, n = {}) {
			return u(o, {
				...n,
				screen_name: e,
				screen_type: t
			});
		}
		function m(e, t, n, o = {}) {
			return u(l, {
				...o,
				setting: e,
				value_old: `${t}`,
				value_new: `${n}`
			});
		}
		function f(e = {}) {
			return u(r, { ...e });
		}
		function p(e, t, n = {}) {
			return u(a, {
				...n,
				element_name: e,
				element_type: t
			});
		}
		function v(e, t, n = {}) {
			return u(i, {
				...n,
				element_name: e,
				element_type: t
			});
		}
		function b(e, t, n = {}) {
			return u(c, {
				...n,
				redirect_name: e,
				redirect_uri: t
			});
		}
		function E(e, t, n = {}) {
			return u(d, {
				...n,
				error_type: e,
				error_source: t
			});
		}
		function h(e, t = {}) {
			return u(s, {
				...t,
				link_path: e
			});
		}
	},
	87977: (e, t, n) => {
		var o, r;
		o = [
			n(74692),
			n(51786),
			n(3162),
			n(39668)
		], void 0 === (r = function(e, t, n) {
			let o = null;
			return {
				show: (t) => function(t) {
					let r = e("#MacroModal");
					return r.attr("title", n.data.macroEditor.renameMacro), r.find("p").text(n.data.macroEditor.modalRenameMacroText), r.dialog({
						resizable: !1,
						width: 220,
						minWidth: 220,
						minHeight: 133,
						modal: !0,
						dialogClass: "titleLeftButtons",
						close: () => r.dialog("destroy"),
						buttons: {
							Cancel: {
								class: "negative",
								text: n.data.common.cancel,
								click: () => r.dialog("close")
							},
							Save: {
								id: "button-ok",
								class: "positive",
								text: n.data.common.save,
								click: () => t((() => r.dialog("close")))
							}
						}
					}), e(".titleLeftButtons").keypress((function(e) {
						if (13 === e.which && !o) return r.dialog("option", "buttons").Save.click();
					}));
				}(t),
				setSaveDisabled: (t) => (e(".ui-dialog[aria-describedby='MacroModal'] #button-ok").attr("disabled", t), o = t)
			};
		}.apply(t, o)) || (e.exports = r);
	},
	94056: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => i });
		var o = n(16290), r = n(74848);
		const i = (0, o.A)((0, r.jsx)("path", { d: "M15 4v7H5.17l-.59.59-.58.58V4zm1-2H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1m5 4h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1" }), "QuestionAnswerOutlined");
	}
}]);
//# sourceMappingURL=147.js.map
