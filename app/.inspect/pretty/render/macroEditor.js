!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "88366928-1296-4c6d-a1a3-dc8b06856539", e._sentryDebugIdIdentifier = "sentry-dbid-88366928-1296-4c6d-a1a3-dc8b06856539");
	} catch (e) {}
}(), (() => {
	var e, t, r, n, o = { 84157: (e) => {
		"use strict";
		e.exports = require("electron");
	} }, i = {};
	function a(e) {
		var t = i[e];
		if (void 0 !== t) return t.exports;
		var r = i[e] = {
			id: e,
			loaded: !1,
			exports: {}
		};
		return o[e].call(r.exports, r, r.exports, a), r.loaded = !0, r.exports;
	}
	a.m = o, a.n = (e) => {
		var t = e && e.__esModule ? () => e.default : () => e;
		return a.d(t, { a: t }), t;
	}, t = Object.getPrototypeOf ? (e) => Object.getPrototypeOf(e) : (e) => e.__proto__, a.t = function(r, n) {
		if (1 & n && (r = this(r)), 8 & n) return r;
		if ("object" == typeof r && r) {
			if (4 & n && r.__esModule) return r;
			if (16 & n && "function" == typeof r.then) return r;
		}
		var o = Object.create(null);
		a.r(o);
		var i = {};
		e = e || [
			null,
			t({}),
			t([]),
			t(t)
		];
		for (var d = 2 & n && r; "object" == typeof d && !~e.indexOf(d); d = t(d)) Object.getOwnPropertyNames(d).forEach(((e) => i[e] = () => r[e]));
		return i.default = () => r, a.d(o, i), o;
	}, a.d = (e, t) => {
		for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, {
			enumerable: !0,
			get: t[r]
		});
	}, a.f = {}, a.e = (e) => Promise.all(Object.keys(a.f).reduce(((t, r) => (a.f[r](e, t), t)), [])), a.u = (e) => e + ".js", a.miniCssF = (e) => e + ".css", a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), r = {}, n = "steelseriesengine3-client:", a.l = (e, t, o, i) => {
		if (r[e]) r[e].push(t);
		else {
			var d, s;
			if (void 0 !== o) for (var l = document.getElementsByTagName("script"), u = 0; u < l.length; u++) {
				var c = l[u];
				if (c.getAttribute("src") == e || c.getAttribute("data-webpack") == n + o) {
					d = c;
					break;
				}
			}
			d || (s = !0, (d = document.createElement("script")).charset = "utf-8", d.timeout = 120, a.nc && d.setAttribute("nonce", a.nc), d.setAttribute("data-webpack", n + o), d.src = e), r[e] = [t];
			var f = (t, n) => {
				d.onerror = d.onload = null, clearTimeout(p);
				var o = r[e];
				if (delete r[e], d.parentNode && d.parentNode.removeChild(d), o && o.forEach(((e) => e(n))), t) return t(n);
			}, p = setTimeout(f.bind(null, void 0, {
				type: "timeout",
				target: d
			}), 12e4);
			d.onerror = f.bind(null, d.onerror), d.onload = f.bind(null, d.onload), s && document.head.appendChild(d);
		}
	}, a.r = (e) => {
		"undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
	}, a.nmd = (e) => (e.paths = [], e.children || (e.children = []), e), a.p = "", (() => {
		if ("undefined" != typeof document) {
			var e = { 882: 0 };
			a.f.miniCss = (t, r) => {
				e[t] ? r.push(e[t]) : 0 !== e[t] && { 147: 1 }[t] && r.push(e[t] = ((e) => new Promise(((t, r) => {
					var n = a.miniCssF(e), o = a.p + n;
					if (((e, t) => {
						for (var r = document.getElementsByTagName("link"), n = 0; n < r.length; n++) {
							var o = (a = r[n]).getAttribute("data-href") || a.getAttribute("href");
							if ("stylesheet" === a.rel && (o === e || o === t)) return a;
						}
						var i = document.getElementsByTagName("style");
						for (n = 0; n < i.length; n++) {
							var a;
							if ((o = (a = i[n]).getAttribute("data-href")) === e || o === t) return a;
						}
					})(n, o)) return t();
					((e, t, r, n, o) => {
						var i = document.createElement("link");
						i.rel = "stylesheet", i.type = "text/css", a.nc && (i.nonce = a.nc), i.onerror = i.onload = (r) => {
							if (i.onerror = i.onload = null, "load" === r.type) n();
							else {
								var a = r && r.type, d = r && r.target && r.target.href || t, s = new Error("Loading CSS chunk " + e + " failed.\n(" + a + ": " + d + ")");
								s.name = "ChunkLoadError", s.code = "CSS_CHUNK_LOAD_FAILED", s.type = a, s.request = d, i.parentNode && i.parentNode.removeChild(i), o(s);
							}
						}, i.href = t, document.head.appendChild(i);
					})(e, o, 0, t, r);
				})))(t).then((() => {
					e[t] = 0;
				}), ((r) => {
					throw delete e[t], r;
				})));
			};
		}
	})(), (() => {
		var e = { 882: 0 };
		a.f.j = (t, r) => {
			var n = a.o(e, t) ? e[t] : void 0;
			if (0 !== n) if (n) r.push(n[2]);
			else {
				var o = new Promise(((r, o) => n = e[t] = [r, o]));
				r.push(n[2] = o);
				var i = a.p + a.u(t), d = new Error();
				a.l(i, ((r) => {
					if (a.o(e, t) && (0 !== (n = e[t]) && (e[t] = void 0), n)) {
						var o = r && ("load" === r.type ? "missing" : r.type), i = r && r.target && r.target.src;
						d.message = "Loading chunk " + t + " failed.\n(" + o + ": " + i + ")", d.name = "ChunkLoadError", d.type = o, d.request = i, n[1](d);
					}
				}), "chunk-" + t, t);
			}
		};
		var t = (t, r) => {
			var n, o, [i, d, s] = r, l = 0;
			if (i.some(((t) => 0 !== e[t]))) {
				for (n in d) a.o(d, n) && (a.m[n] = d[n]);
				s && s(a);
			}
			for (t && t(r); l < i.length; l++) o = i[l], a.o(e, o) && e[o] && e[o][0](), e[o] = 0;
		}, r = globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || [];
		r.forEach(t.bind(null, 0)), r.push = t.bind(null, r.push.bind(r));
	})(), a.nc = void 0;
	try {
		window.ssenextData = JSON.parse(decodeURIComponent(window.location.hash.substring(1)));
	} catch (e) {
		console.error(e);
	}
	Promise.all([
		a.e(556),
		a.e(122),
		a.e(706),
		a.e(561),
		a.e(301),
		a.e(498),
		a.e(645),
		a.e(528),
		a.e(683),
		a.e(249),
		a.e(166),
		a.e(542),
		a.e(390),
		a.e(331),
		a.e(918),
		a.e(147)
	]).then((function() {
		var e = [
			a(74692),
			a(3162),
			a(77704),
			a(61967),
			a(51786),
			a(79220),
			a(65732),
			a(134),
			a(13301),
			a(90767),
			a(16753),
			a(7243)
		];
		(function(e, t, r, n, o, i, a, d, s) {
			return window.onerror = function(e, t, r, n, o) {
				window.onerror = null, d.logMessage(o), i.notify(i.events.FATAL_ERROR, { module: "macroEditor" }, !0), console.error(o);
			}, window.addEventListener("unhandledrejection", (function(e) {
				d.logMessage(e.reason);
			}), !1), e(window).on("dragstart", (function(t) {
				if (e(t.target).is("a,img")) return !1;
			})), e(window).on("dragover", (function(t) {
				if (e(t.target).is("a,img")) return !1;
			})), e(window).on("drop", (function(t) {
				if (e(t.target).is("a,img")) return !1;
			})), r.whenServerIsAvailable((() => t.init().then((() => a.refresh((function() {
				let e, t = null;
				return e = window.ssenextData ? window.ssenextData : null, t = n.init((function() {
					if (e && e.name) {
						const t = e.name.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase() + "-device";
						document.body.classList.add(t);
					}
					return o.applyBindings({ macroEditor: t }), i.register(i.events.RELOAD, (() => t.reload())), i.register(i.events.CLOSE, (() => window.close())), s.init(t);
				}), e);
			}))))));
		}).apply(null, e);
	})).catch(a.oe);
})();
//# sourceMappingURL=macroEditor.js.map
