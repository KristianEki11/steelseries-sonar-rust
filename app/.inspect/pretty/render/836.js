/*! For license information please see 836.js.LICENSE.txt */
!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "3f60db50-05b3-40c0-a74e-3a7190630574", e._sentryDebugIdIdentifier = "sentry-dbid-3f60db50-05b3-40c0-a74e-3a7190630574");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[836], {
	134: (e, t, n) => {
		"use strict";
		n.d(t, { logMessage: () => r });
		var i = n(85525);
		async function r(e) {
			return await (0, i.OG)(e);
		}
	},
	3162: (e, t, n) => {
		"use strict";
		n.d(t, { localizedText: () => s }), n(98807), n(95563);
		var i = n(40209), r = n(11733), o = n(23791);
		const s = new i.V(r.y, `https://${(0, o.ggHttpServer)()}/locale`, `https://${(0, o.ggHttpServer)()}/supported_locales`);
		s.locale;
	},
	11733: (e, t, n) => {
		"use strict";
		n.d(t, { y: () => o });
		var i = n(71083), r = n(90244);
		i.A.create({ headers: { "Content-Type": "application/json" } });
		const o = i.A.create({ headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${(0, r.u9)()}`
		} });
	},
	23791: (e, t, n) => {
		"use strict";
		n.d(t, { ggHttpServer: () => a }), n(79220), n(38701);
		var i = n(90244), r = n(27434), o = n(134);
		const s = {
			[r.O.Engine]: "127.0.0.1:4000",
			[r.O.Moments]: "",
			[r.O.GG]: "127.0.0.1:6327",
			[r.O.Sonar]: "127.0.0.1:6000",
			[r.O.AimTools]: "",
			[r.M.Prism]: ""
		};
		try {
			const e = (0, i.iB)();
			if (!e) throw new Error("no cached coreProps");
			s[r.O.Engine] = e.encryptedAddress, s[r.O.GG] = e.ggEncryptedAddress, (0, o.logMessage)(`coreProps loaded from cache: [ENGINE: ${e.encryptedAddress}] [GG: ${e.ggEncryptedAddress}]`);
		} catch (e) {
			console.error("error loading initial coreProps", e);
		}
		function a() {
			return s[r.O.GG];
		}
	},
	27434: (e, t, n) => {
		"use strict";
		var i, r;
		n.d(t, {
			M: () => r,
			O: () => i
		}), function(e) {
			e.GG = "gg", e.Engine = "engine", e.Moments = "moments", e.Sonar = "sonar", e.AimTools = "threeDAT";
		}(i || (i = {})), function(e) {
			e.Prism = "prismSyncV2";
		}(r || (r = {}));
	},
	38701: (e, t, n) => {
		"use strict";
		var i;
		n.d(t, { G: () => i }), function(e) {
			e.LOAD_ERROR = "loadError", e.FATAL_ERROR = "fatalError", e.SWITCH_TO_CONFIG = "switch_to_config", e.CONFIG_CHANGE = "config_change", e.REFRESH_DPC_BINDINGS = "refresh_dpc_bindings", e.RELOAD_SSE_COMMANDS = "reload_sse_commands", e.SSECOMMANDS_SYNC = "sseCommands_sync", e.RELOAD = "reload", e.CLOSE = "close", e.RELOAD_MAIN_WINDOW = "reload_main_window", e.WINDOW_OPEN = "window_open", e.WINDOW_CLOSE = "window_close", e.OPENED_CONFIG_WINDOWS = "opened_config_windows", e.DEVICE_CONNECTED = "device_connected", e.DEVICE_DISCONNECTED = "device_disconnected", e.REDETECT_HPX_VERSION = "redetectHpxVersion", e.MACRO_ADDED = "macro_added", e.MACRO_UPDATED = "macro_updated", e.MACRO_DELETED = "macro_deleted", e.MACRO_SELECT = "macro_select", e.ENGINE_TAB_SELECTION = "ENGINE_TAB_SELECTION", e.UPDATE_USER_VALUES = "update_user_values", e.NEW_GAME_INTEGRATION_DATA = "new_game_integration_data", e.PRISM_SYNC = "prism_sync", e.IMAGE_SYNC = "image_sync", e.LIGHTING_HISTORY_UPDATED = "lightingHistoryUpdated", e.GIF_HISTORY_UPDATED = "GIFHistoryUpdated";
		}(i || (i = {}));
	},
	39453: (e, t, n) => {
		"use strict";
		n.d(t, {
			A: () => o,
			e: () => r
		});
		const i = (0, n(20038).Z0)({
			name: "ggSubApps",
			initialState: { subApps: {} },
			reducers: { ggSubAppsReceived: (e, t) => {
				e.subApps = t.payload;
			} }
		}), { ggSubAppsReceived: r } = i.actions, o = i.reducer;
	},
	45792: (e, t, n) => {
		"use strict";
		n.d(t, {
			M7: () => o,
			ru: () => r,
			sx: () => s
		});
		var i = n(20038);
		const r = (0, i.VP)("overlay/setPinnableTab"), o = (0, i.VP)("overlay/ggNavigate"), s = (0, i.VP)("overlay/trackEvent");
	},
	48344: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => f });
		var i = n(96540), r = n(29247), o = n(27331), s = n(38267), a = n(1642), c = n(93688), u = n(38391), d = n(92018), l = n(95882);
		const p = (0, a.A)(u.LY);
		function f({ children: e }) {
			return i.createElement(s.ID, { shouldForwardProp: g }, i.createElement(s.NP, { theme: d.A }, i.createElement(c.A, { theme: p }, i.createElement(o.aH, { localizedText: l.default }, e))));
		}
		function g(e, t) {
			return "string" != typeof t || (0, r.A)(e);
		}
	},
	52799: (e, t, n) => {
		"use strict";
		n.d(t, {
			A: () => o,
			t: () => r
		});
		const i = (0, n(20038).Z0)({
			name: "pinnableTab",
			initialState: { pinnableTabs: [] },
			reducers: { pinnableTabsReceived: (e, t) => {
				e.pinnableTabs = t.payload;
			} }
		}), { pinnableTabsReceived: r } = i.actions, o = i.reducer;
	},
	58471: (e, t, n) => {
		"use strict";
		n.d(t, { F: () => o });
		var i = n(27434), r = n(78687);
		const o = {
			[r.i.Sonar]: i.O.Sonar,
			[r.i.Moments]: i.O.Moments,
			[r.i.Aimtools]: i.O.AimTools,
			[r.i.Engine]: i.O.Engine
		};
	},
	70119: (e, t, n) => {
		var i;
		void 0 === (i = function() {
			var e = function() {};
			e.createInterface = function(e) {
				var t = {
					on: function(t, n) {
						void 0 === this[e] && (this[e] = {}), this[e].hasOwnProperty(t) || (this[e][t] = []), this[e][t].push(n);
					},
					off: function(t, n) {
						void 0 !== this[e] && this[e].hasOwnProperty(t) && o.removeItem(n, this[e][t]);
					},
					trigger: function(t) {
						if (void 0 !== this[e] && this[e].hasOwnProperty(t)) for (var n = Array.prototype.slice.call(arguments, 1), i = 0; i < this[e][t].length; i++) this[e][t][i].apply(this[e][t][i], n);
					}
				};
				return t;
			};
			var t = e.createInterface("_handlers");
			e.prototype._on = t.on, e.prototype._off = t.off, e.prototype._trigger = t.trigger;
			var n = e.createInterface("handlers");
			e.prototype.on = function() {
				n.on.apply(this, arguments), Array.prototype.unshift.call(arguments, "on"), this._trigger.apply(this, arguments);
			}, e.prototype.off = n.off, e.prototype.trigger = n.trigger;
			var i = window.localStorage;
			void 0 === i && (i = {
				getItem: function() {},
				setItem: function() {},
				removeItem: function() {}
			});
			var r, o = {};
			o.guid = (r = function() {
				return (65536 * (1 + Math.random()) | 0).toString(16).substring(1);
			}, function() {
				return r() + r() + "-" + r() + "-" + r() + "-" + r() + "-" + r() + r() + r();
			}), o.throttle = function(e, t) {
				var n = 0;
				return function() {
					var i = new Date().getTime();
					i - n > e && (n = i, t.apply(this, arguments));
				};
			}, o.extend = function(e, t) {
				if (void 0 !== e && e || (e = {}), "object" == typeof t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
				return e;
			}, o.removeItem = function(e, t) {
				for (var n = t.length - 1; n >= 0; n--) t[n] === e && t.splice(n, 1);
				return t;
			};
			var s = function() {
				var e = this, t = new Date().getTime();
				this.origin = o.guid(), this.lastMessage = t, this.bindings = [], this.receivedIDs = {}, this.previousValues = {};
				var n = function() {
					e._onStorageEvent.apply(e, arguments);
				};
				window.attachEvent ? document.attachEvent("onstorage", n) : window.addEventListener("storage", n, !1);
			};
			s.prototype._transaction = function(e) {
				var t = this, n = !1, r = !1, o = null, s = function() {
					if (!n) {
						var c = new Date().getTime(), u = parseInt(i.getItem(d) || 0);
						if (u && c - u < 1e3) return r || (t._on("storage", s), r = !0), void (o = window.setTimeout(s, 20));
						n = !0, i.setItem(d, c), e(), a();
					}
				}, a = function() {
					r && t._off("storage", s), o && window.clearTimeout(o), i.removeItem(d);
				};
				s();
			}, s.prototype._cleanup_emit = o.throttle(100, (function() {
				this._transaction((function() {
					for (var e = new Date().getTime() - l, t = 0, n = JSON.parse(i.getItem(c) || "[]"), r = n.length - 1; r >= 0; r--) n[r].timestamp < e && (n.splice(r, 1), t++);
					t > 0 && i.setItem(c, JSON.stringify(n));
				}));
			})), s.prototype._cleanup_once = o.throttle(100, (function() {
				var e = this;
				this._transaction((function() {
					var t, n = JSON.parse(i.getItem(u) || "{}"), r = (new Date().getTime(), 0);
					for (t in n) e._once_expired(t, n) && (delete n[t], r++);
					r > 0 && i.setItem(u, JSON.stringify(n));
				}));
			})), s.prototype._once_expired = function(e, t) {
				if (!t) return !0;
				if (!t.hasOwnProperty(e)) return !0;
				if ("object" != typeof t[e]) return !0;
				var n = t[e].ttl || p, i = new Date().getTime();
				return t[e].timestamp < i - n;
			}, s.prototype._localStorageChanged = function(e, t) {
				if (e && e.key) return e.key === t;
				var n = i.getItem(t);
				return n !== this.previousValues[t] && (this.previousValues[t] = n, !0);
			}, s.prototype._onStorageEvent = function(e) {
				e = e || window.event;
				var t = this;
				this._localStorageChanged(e, c) && this._transaction((function() {
					for (var e = new Date().getTime(), n = i.getItem(c), r = JSON.parse(n || "[]"), o = 0; o < r.length; o++) if (!(r[o].origin === t.origin && !0 !== r[o].allowSelf || r[o].timestamp < t.lastMessage)) {
						if (r[o].id) {
							if (t.receivedIDs.hasOwnProperty(r[o].id)) continue;
							t.receivedIDs[r[o].id] = !0;
						}
						t.trigger(r[o].name, r[o].payload);
					}
					t.lastMessage = e;
				})), this._trigger("storage", e);
			}, s.prototype._emit = function(e, t, n, r) {
				if ((r = "string" == typeof r || "number" == typeof r ? String(r) : null) && r.length) {
					if (this.receivedIDs.hasOwnProperty(r)) return;
					this.receivedIDs[r] = !0;
				}
				var o = {
					id: r,
					name: e,
					origin: this.origin,
					timestamp: new Date().getTime(),
					payload: t,
					allowSelf: n
				}, s = this;
				this._transaction((function() {
					var n = i.getItem(c) || "[]", r = "[]" === n ? "" : ",";
					n = [
						n.substring(0, n.length - 1),
						r,
						JSON.stringify(o),
						"]"
					].join(""), i.setItem(c, n), o.origin == s.origin && !0 !== o.allowSelf || s.trigger(e, t), window.setTimeout((function() {
						s._cleanup_emit();
					}), 50);
				}));
			}, s.prototype.bind = function(e, t) {
				for (var n = 0; n < s.bindings.length; n++) {
					var i = s.bindings[n].factory(e, t || null, this);
					i && this.bindings.push(i);
				}
			}, s.prototype.emit = function(e, t, n) {
				this._emit.apply(this, arguments), this._trigger("emit", e, t, n);
			}, s.prototype.once = function(e, t, n) {
				if (s.supported) {
					var r = this;
					this._transaction((function() {
						var o = JSON.parse(i.getItem(u) || "{}");
						r._once_expired(e, o) && (o[e] = {}, o[e].timestamp = new Date().getTime(), "number" == typeof n && (o[e].ttl = 1e3 * n), i.setItem(u, JSON.stringify(o)), t(), window.setTimeout((function() {
							r._cleanup_once();
						}), 50));
					}));
				}
			}, o.extend(s.prototype, e.prototype), s.bindings = [], s.supported = void 0 !== i;
			var a, c = "intercom", u = "intercom_once", d = "intercom_lock", l = 5e4, p = 36e5;
			s.destroy = function() {
				i.removeItem(d), i.removeItem(c), i.removeItem(u);
			}, s.getInstance = (a = null, function() {
				return a || (a = new s()), a;
			});
			var f = function(e, t, n) {
				if ((t = o.extend({
					id: null,
					send: !0,
					receive: !0
				}, t)).receive) {
					var i = [], r = function(r, o) {
						-1 === i.indexOf(r) && (i.push(r), e.on(r, (function(e) {
							var i = "function" == typeof t.id ? t.id(r, e) : null, o = "function" != typeof t.receive || t.receive(r, e);
							(o || "boolean" != typeof o) && n._emit(r, e, i);
						})));
					};
					for (var s in n.handlers) for (var a = 0; a < n.handlers[s].length; a++) r(s, n.handlers[s][a]);
					n._on("on", r);
				}
				t.send && n._on("emit", (function(n, i) {
					var r = "function" != typeof t.send || t.send(n, i);
					(r || "boolean" != typeof r) && e.emit(n, i);
				}));
			};
			return f.factory = function(e, t, n) {
				return void 0 !== e.socket && new f(e, t, n);
			}, s.bindings.push(f), s;
		}.call(t, n, t, e)) || (e.exports = i);
	},
	74173: (e, t, n) => {
		"use strict";
		n.d(t, { j: () => r });
		var i = n(95408);
		function r(e) {
			let t, n;
			function r(e) {
				void 0 !== n && cancelAnimationFrame(n), n = requestAnimationFrame((() => {
					!function(e) {
						const { width: t, height: n } = e.getBoundingClientRect();
						t <= 0 || n <= 0 || window.api.overlay.resize(i.$.Tray, t, n);
					}(e);
				}));
			}
			requestAnimationFrame((function() {
				const n = e.firstElementChild;
				n && (t = new ResizeObserver((() => {
					r(n);
				})), t.observe(n), r(n));
			})), window.addEventListener("beforeunload", (() => {
				t?.disconnect(), void 0 !== n && cancelAnimationFrame(n);
			}));
		}
	},
	78687: (e, t, n) => {
		"use strict";
		var i;
		n.d(t, { i: () => i }), function(e) {
			e.Sonar = "sonar", e.Moments = "moments", e.Giveaways = "giveaways", e.Aimtools = "aimtools", e.Engine = "engine", e.News = "news";
		}(i || (i = {}));
	},
	79220: (e, t, n) => {
		"use strict";
		var i = n(70119), r = n.n(i), o = n(38701);
		r().getInstance(), new Map(), o.G;
	},
	82932: (e, t, n) => {
		"use strict";
		n.d(t, {
			PE: () => i,
			rs: () => r
		});
		const i = new class {
			_locale = {};
			get locale() {
				return this._locale;
			}
			set locale(e) {
				this._locale = e;
			}
			getText(e) {
				if (null == e) return "";
				let t, n;
				t = "string" == typeof e ? {
					key: e,
					prefix: void 0,
					suffix: void 0
				} : e;
				try {
					n = function(e, t) {
						const n = t.split(".").reduce(((e, t) => "string" != typeof e ? e[t] : e), e);
						if ("string" != typeof n) throw new Error("Invalid translation key: " + t);
						return n;
					}(this.locale, t.key);
				} catch (e) {
					return console.warn(`Failed to fetch translation for ${t.key}`, e), "";
				}
				if (null != n && (n = `${t.prefix ?? ""}${n}${t.suffix ?? ""}`, t.key)) for (const e in t) {
					const i = t[e];
					"key" !== e && "suffix" !== e && "prefix" !== e && (n = n.replaceAll(e, i));
				}
				return n;
			}
		}();
		function r(e) {
			i.locale = e;
		}
	},
	87200: (e, t, n) => {
		"use strict";
		n.d(t, {
			A: () => o,
			I: () => r
		});
		const i = (0, n(20038).Z0)({
			name: "position",
			initialState: { y: 0 },
			reducers: { yPositionReceived: (e, t) => {
				e.y = t.payload;
			} }
		}), { yPositionReceived: r } = i.actions, o = i.reducer;
	},
	92018: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var i = n(85525), r = n(38391);
		let o;
		o = (0, i.cX)() ? r.Bk : r.Xi;
		const s = o;
	},
	95408: (e, t, n) => {
		"use strict";
		var i, r;
		n.d(t, { $: () => i }), function(e) {
			e[e.Tray = 0] = "Tray", e[e.RightClick = 1] = "RightClick";
		}(i || (i = {})), function(e) {
			e.Tray = "trayOverlay.html", e.RightClick = "rightClickOverlay.html";
		}(r || (r = {}));
	},
	95512: (e, t, n) => {
		"use strict";
		function i(e, t, n, i, r, o) {
			const s = new Headers({ "Content-Type": "application/json" }), a = { method: e };
			return o && s.append("Authorization", `Bearer ${o}`), a.headers = s, "GET" !== e && "HEAD" !== e && (a.body = JSON.stringify(i || {})), fetch(t, a).then(((e) => {
				if (!e.ok) throw new Error(`bad response code for ${t}: ${e.status} ${e.statusText}`);
				return e.text();
			})).then(((e) => {
				let t;
				try {
					t = JSON.parse(e);
				} catch (e) {
					if (!(e instanceof SyntaxError)) throw e;
					t = {};
				}
				return n?.(t), t;
			})).catch(((e) => {
				throw r?.(e), e;
			}));
		}
		n.d(t, { t: () => i });
	},
	95882: (e, t, n) => {
		"use strict";
		n.d(t, { default: () => r });
		var i = n(3162);
		const r = { getText: function(e) {
			return i.localizedText.getText(e);
		} };
	},
	98807: (e, t, n) => {
		"use strict";
		n.d(t, { submit: () => s });
		var i = n(23791), r = n(95512), o = n(90244);
		function s(e, t, n, s) {
			const a = (0, o.u9)();
			return (0, r.t)("POST", function(e) {
				return `https://${(0, i.ggHttpServer)()}/${e}`;
			}(e), t, n, s, a);
		}
	}
}]);
//# sourceMappingURL=836.js.map
