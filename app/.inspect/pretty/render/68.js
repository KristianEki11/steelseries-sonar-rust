/*! For license information please see 68.js.LICENSE.txt */
!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "8d7423cc-b407-40fe-95eb-a1b8c1948d67", e._sentryDebugIdIdentifier = "sentry-dbid-8d7423cc-b407-40fe-95eb-a1b8c1948d67");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[68], {
	1864: (e, t, n) => {
		"use strict";
		n(83592), n(79654);
	},
	2967: (e, t, n) => {
		"use strict";
		n.d(t, { t: () => m });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a), c = n(43874);
		const u = (0, s.AH)(["background-color:initial;border:initial;border-radius:initial;color:initial;display:initial;height:initial;margin:initial;min-width:initial;opacity:initial;width:initial;text-transform:initial;"]), d = s.Ay.div.withConfig({
			displayName: "Tabs__TabsTrack",
			componentId: "sc-uwygoo-0"
		})([
			"display:flex;border-radius:",
			"px;border:1px solid ",
			";"
		], (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.SECONDARY_TROUT_20)), h = s.Ay.button.withConfig({
			displayName: "Tabs__Tab",
			componentId: "sc-uwygoo-1"
		})([
			"",
			" ",
			" ",
			" flex:1 1 0;padding:10px;border:0;border-radius:",
			"px;background-color:",
			";color:",
			";cursor:pointer;&:disabled{cursor:not-allowed;background-color:",
			";color:",
			";}&:hover{background-color:",
			";color:",
			";&:disabled{cursor:not-allowed;background-color:",
			";color:",
			";}}&.selected{background-color:",
			";color:",
			";&:hover{background-color:",
			";}&:disabled{color:",
			";}}& + &{margin-left:1px;}",
			""
		], ((e) => e.knockoutCompatibilityMode ? "&&& { " : ""), ((e) => e.knockoutCompatibilityMode ? u : ""), c.xK, (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.BLACK_PRIMARY_20), (({ theme: e }) => e.colors.GREY_PRIMARY_60), (({ theme: e }) => e.colors.BLACK_PRIMARY_20), (({ theme: e }) => e.colors.GREY_PRIMARY_20), (({ theme: e }) => e.colors.SECONDARY_TROUT_10), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.BLACK_PRIMARY_20), (({ theme: e }) => e.colors.GREY_PRIMARY_20), (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_30), (({ theme: e }) => e.colors.GREY_PRIMARY_50), ((e) => e.knockoutCompatibilityMode ? "}" : "")), p = {
			className: o().string,
			options: o().arrayOf(o().shape({
				id: o().string,
				label: o().string,
				disabled: o().bool
			})).isRequired,
			onClick: o().func.isRequired,
			selectedTabId: o().string.isRequired,
			knockoutCompatibilityMode: o().bool
		};
		function m(e) {
			const t = e.options.map(((t) => {
				const n = l()({ selected: e.selectedTabId === t.id });
				return r.createElement(h, {
					key: t.id,
					onClick: () => e.onClick(t.id),
					className: n,
					disabled: t.disabled,
					knockoutCompatibilityMode: e.knockoutCompatibilityMode
				}, t.label);
			}));
			return r.createElement(d, { className: e.className }, t);
		}
		m.propTypes = p;
	},
	3469: (e, t, n) => {
		"use strict";
		e.exports = n.p + "66b8aa59dad521fefe54.png";
	},
	4259: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(96540), i = n(20982), o = n(66188);
		function s() {
			return s = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, s.apply(null, arguments);
		}
		function a(e) {
			return r.createElement(i.g, s({}, e, { icon: o.v2M }));
		}
	},
	4580: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => J });
		var r = n(38267), i = n(96540), o = n(5556), s = n.n(o), a = n(86773), l = n(19441), c = n(27331), u = n(38116);
		const d = {
			openRename: s().func.isRequired,
			isNonCustomPreset: s().bool,
			openAddNew: s().func.isRequired,
			openDuplicate: s().func.isRequired,
			openDelete: s().func.isRequired,
			deleteDisabled: s().bool.isRequired
		};
		function h(e) {
			const t = (0, c.o)(), { isNonCustomPreset: n, openRename: r, openAddNew: o, openDuplicate: s, openDelete: a, deleteDisabled: l } = e, d = [
				{
					text: t.getText("common.addNew"),
					handler: o,
					component: u.BD
				},
				{
					text: t.getText("common.rename"),
					handler: r,
					disabled: n
				},
				{
					text: t.getText("common.duplicateVerb"),
					handler: s
				},
				{
					text: t.getText("common.delete"),
					handler: a,
					component: u.pu,
					disabled: n || l
				}
			];
			return i.createElement(u.Ay, { menuItems: d });
		}
		h.propTypes = d;
		var p = n(43874), m = n(97222), f = n(26434), g = n(62028), y = n(57487);
		const v = r.Ay.div.withConfig({
			displayName: "RenameModal__Content",
			componentId: "sc-55vxsk-0"
		})(["z-index:5;"]), b = r.Ay.div.withConfig({
			displayName: "RenameModal__ErrorContainer",
			componentId: "sc-55vxsk-1"
		})(["display:flex;align-items:center;min-height:32px;"]), x = r.Ay.div.withConfig({
			displayName: "RenameModal__Error",
			componentId: "sc-55vxsk-2"
		})([
			"",
			" color:",
			";padding:4px 0;"
		], p.xK, (({ theme: e }) => e.colors.SUPPORT_RED_100)), C = r.Ay.label.withConfig({
			displayName: "RenameModal__NewNameLabel",
			componentId: "sc-55vxsk-3"
		})([
			"",
			" color:",
			";"
		], p.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_90)), w = {
			isOpen: s().bool.isRequired,
			onSave: s().func.isRequired,
			onCancel: s().func.isRequired,
			selectedPreset: s().object.isRequired,
			presetOptions: s().array.isRequired,
			isAliasNameNeeded: s().bool.isRequired
		};
		function A(e) {
			return e.toString();
		}
		function E(e) {
			const t = (0, c.o)(), { isOpen: n, onSave: r, onCancel: o, selectedPreset: s, presetOptions: a, isAliasNameNeeded: l } = e, [u, d] = (0, i.useState)(""), [h, p] = (0, i.useState)(""), w = (0, i.useMemo)((() => u.length <= 40), [u]), E = (0, i.useMemo)((() => /^[a-zA-Z0-9.]*$/.test(h)), [h]), R = (0, i.useMemo)((() => a.filter(((e) => e.label !== s.label || 0 === e.presetType))), [a, s]), T = (0, i.useMemo)((() => !R.some(((e) => e.label.toString().toLowerCase() === u.toString().toLowerCase() && 1 === e.presetType))), [R, u]), M = w && T, P = (0, i.useMemo)((() => M && "" !== A(u.trim()) && (!l || "" !== A(h.trim()) && E)), [
				M,
				u,
				E,
				h,
				l
			]);
			return (0, i.useEffect)((() => {
				var e, t;
				n && (d((null === (e = s.label) || void 0 === e ? void 0 : e.toString()) ?? ""), p((null === (t = s.aliasName) || void 0 === t ? void 0 : t.toString().trim()) ?? ""));
			}), [n, s]), i.createElement(m.A, {
				title: t.getText("common.rename"),
				isOpen: n,
				onClose: o,
				width: 462,
				zIndex: 5,
				overlayTop: -32,
				leftButton: i.createElement(g.A, {
					onClick: o,
					className: "parametricModalCancelButton"
				}, t.getText("common.cancel")),
				rightButton: i.createElement(f.A, {
					onClick: () => r(A(u), A(h)),
					disabled: !P,
					className: "parametricModalSaveButton"
				}, t.getText("common.save"))
			}, i.createElement(v, null, i.createElement(C, null, t.getText("widgets.parametricEQ.renameModal.label")), i.createElement(y.A, {
				className: "parametricModalNamedInput",
				autoFocus: !0,
				value: u,
				invalid: M ? "" : "invalid",
				onChange: (e) => d(e.target.value),
				"aria-label": t.getText("widgets.parametricEQ.renameModal.label")
			}), i.createElement(b, null, w ? null : i.createElement(x, null, t.getText("errors.maxLength")), T ? null : i.createElement(x, null, t.getText("errors.nameTaken"))), l && i.createElement(i.Fragment, null, i.createElement(C, null, t.getText("widgets.parametricEQ.renameModal.aliasLabel")), i.createElement(y.A, {
				className: "parametricModalNamedInput",
				autoFocus: !0,
				value: h,
				invalid: E ? "" : "invalid",
				onChange: (e) => {
					var t;
					(t = e.target.value).length <= 6 && p(t);
				},
				"aria-label": t.getText("widgets.parametricEQ.renameModal.aliasLabel")
			}), i.createElement(b, null, E ? null : i.createElement(x, null, t.getText("errors.invalidAliasName"))))));
		}
		E.propTypes = w;
		const R = E, T = r.Ay.div.withConfig({
			displayName: "CreateNewModal__Content",
			componentId: "sc-kmze5n-0"
		})(["z-index:5;"]), M = r.Ay.div.withConfig({
			displayName: "CreateNewModal__ErrorContainer",
			componentId: "sc-kmze5n-1"
		})(["display:flex;align-items:center;min-height:32px;"]), P = r.Ay.div.withConfig({
			displayName: "CreateNewModal__Error",
			componentId: "sc-kmze5n-2"
		})([
			"",
			" color:",
			";padding:4px 0;"
		], p.xK, (({ theme: e }) => e.colors.SUPPORT_RED_100)), _ = r.Ay.label.withConfig({
			displayName: "CreateNewModal__NewNameLabel",
			componentId: "sc-kmze5n-3"
		})([
			"",
			" color:",
			";"
		], p.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_90)), S = {
			className: s().string,
			isOpen: s().bool.isRequired,
			onSave: s().func.isRequired,
			onCancel: s().func.isRequired,
			presetOptions: s().array.isRequired,
			isAliasNameNeeded: s().bool.isRequired
		};
		function k(e) {
			return e.toString();
		}
		function I(e) {
			const { isOpen: t, onSave: n, onCancel: r, presetOptions: o, isAliasNameNeeded: s } = e, a = (0, c.o)(), [l, u] = (0, i.useState)(""), [d, h] = (0, i.useState)("CUSTOM"), p = (0, i.useMemo)((() => l.length <= 40), [l]), v = (0, i.useMemo)((() => /^[a-zA-Z0-9.]*$/.test(d)), [d]), b = (0, i.useMemo)((() => !o.some(((e) => e.label.toLowerCase() == l.toLowerCase() && 1 === e.presetType))), [o, l]), x = p && b, C = (0, i.useMemo)((() => x && "" !== k(l.trim()) && (!s || "" !== k(d.trim()) && v)), [
				x,
				l,
				v,
				d,
				s
			]);
			return (0, i.useEffect)((() => {
				if (t) {
					for (let e = 1;; e++) {
						const t = `Preset ${e}`;
						if (!o.some(((e) => e.label === t))) {
							u(t);
							break;
						}
					}
					s && h("CUSTOM");
				}
			}), [
				t,
				o,
				s
			]), i.createElement(m.A, {
				title: a.getText("common.addNew"),
				isOpen: t,
				onClose: r,
				width: 462,
				zIndex: 5,
				overlayTop: -32,
				leftButton: i.createElement(g.A, {
					onClick: r,
					className: "parametricModalCancelButton"
				}, a.getText("common.cancel")),
				rightButton: i.createElement(f.A, {
					"data-test-id": "save-button",
					onClick: () => n(k(l), k(d)),
					disabled: !C,
					className: "parametricModalSaveButton"
				}, a.getText("common.save"))
			}, i.createElement(T, null, i.createElement(_, null, a.getText("widgets.parametricEQ.addNewModal.label")), i.createElement(y.A, {
				className: "parametricModalNamedInput",
				autoFocus: !0,
				value: l,
				invalid: x ? "" : "invalid",
				onChange: (e) => u(e.target.value),
				"aria-label": a.getText("widgets.parametricEQ.addNewModal.label")
			}), i.createElement(M, null, p ? null : i.createElement(P, null, a.getText("errors.maxLength")), b ? null : i.createElement(P, null, a.getText("errors.nameTaken"))), s && i.createElement(i.Fragment, null, i.createElement(_, null, a.getText("widgets.parametricEQ.addNewModal.aliasLabel")), i.createElement(y.A, {
				className: "parametricModalNamedInput",
				autoFocus: !0,
				value: d,
				invalid: v ? "" : "invalid",
				onChange: (e) => {
					var t;
					(t = e.target.value).length <= 6 && h(t);
				},
				"aria-label": a.getText("widgets.parametricEQ.addNewModal.aliasLabel")
			}), i.createElement(M, null, v ? null : i.createElement(P, null, a.getText("errors.invalidAliasName"))))));
		}
		I.propTypes = S;
		const D = I;
		var N = n(6416);
		const O = r.Ay.div.withConfig({
			displayName: "DeleteModal__Content",
			componentId: "sc-116hb92-0"
		})(["z-index:5;"]), L = r.Ay.label.withConfig({
			displayName: "DeleteModal__DeleteHeader",
			componentId: "sc-116hb92-1"
		})([
			"",
			" display:block;color:",
			";"
		], p.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_80)), V = r.Ay.label.withConfig({
			displayName: "DeleteModal__DeleteSubheader",
			componentId: "sc-116hb92-2"
		})([
			"",
			" display:block;color:",
			";margin-top:10px;"
		], p.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_60)), Y = {
			className: s().string,
			isOpen: s().bool.isRequired,
			onDelete: s().func.isRequired,
			onCancel: s().func.isRequired
		};
		function F(e) {
			const { isOpen: t, onDelete: n, onCancel: r } = e, o = (0, c.o)();
			return i.createElement(m.A, {
				title: o.getText("common.delete"),
				isOpen: t,
				onClose: r,
				width: 462,
				zIndex: 5,
				overlayTop: -32,
				leftButton: i.createElement(g.A, {
					onClick: r,
					className: "parametricModalCancelButton"
				}, o.getText("common.cancel")),
				rightButton: i.createElement(N.A, {
					onClick: () => n(),
					className: "parametricModalDeleteButton"
				}, o.getText("common.delete"))
			}, i.createElement(O, null, i.createElement(L, null, o.getText("soundstage.configurations.deleteModal.header")), i.createElement(V, null, o.getText("widgets.parametricEQ.deleteModal.subHeader"))));
		}
		F.propTypes = Y;
		const j = F, B = r.Ay.div.withConfig({
			displayName: "DuplicateModal__Content",
			componentId: "sc-96jsyr-0"
		})(["z-index:5;"]), U = r.Ay.div.withConfig({
			displayName: "DuplicateModal__ErrorContainer",
			componentId: "sc-96jsyr-1"
		})(["display:flex;align-items:center;min-height:32px;"]), q = r.Ay.div.withConfig({
			displayName: "DuplicateModal__Error",
			componentId: "sc-96jsyr-2"
		})([
			"",
			" color:",
			";padding:4px 0;"
		], p.xK, (({ theme: e }) => e.colors.SUPPORT_RED_100)), H = r.Ay.label.withConfig({
			displayName: "DuplicateModal__NewNameLabel",
			componentId: "sc-96jsyr-3"
		})([
			"",
			" color:",
			";"
		], p.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_90)), W = {
			className: s().string,
			isOpen: s().bool.isRequired,
			onSave: s().func.isRequired,
			onCancel: s().func.isRequired,
			selectedPreset: s().object.isRequired,
			presetOptions: s().array.isRequired,
			isAliasNameNeeded: s().bool.isRequired
		};
		function G(e) {
			return e.toString();
		}
		function z(e) {
			const { isOpen: t, onSave: n, onCancel: r, selectedPreset: o, presetOptions: s, isAliasNameNeeded: a } = e, l = (0, c.o)(), [u, d] = (0, i.useState)(""), [h, p] = (0, i.useState)("CUSTOM"), v = (0, i.useMemo)((() => u.length <= 40), [u]), b = (0, i.useMemo)((() => /^[a-zA-Z0-9.]*$/.test(h)), [h]), x = (0, i.useMemo)((() => !s.some(((e) => e.label.toLowerCase() == u.toLowerCase() && 1 === e.presetType))), [s, u]), C = v && x, w = (0, i.useMemo)((() => C && "" !== G(u.trim()) && (!a || "" !== G(h.trim()) && b)), [
				C,
				u,
				b,
				h,
				a
			]);
			return (0, i.useEffect)((() => {
				var e;
				t && (d((null === (e = o.label) || void 0 === e ? void 0 : e.toString()) ?? ""), a && p("CUSTOM"));
			}), [
				t,
				o,
				a
			]), i.createElement(m.A, {
				title: l.getText("common.duplicateVerb"),
				isOpen: t,
				onClose: r,
				width: 462,
				zIndex: 5,
				overlayTop: -32,
				leftButton: i.createElement(g.A, {
					onClick: r,
					className: "parametricModalCancelButton"
				}, l.getText("common.cancel")),
				rightButton: i.createElement(f.A, {
					"data-test-id": "save-button",
					onClick: () => n(G(u), G(h)),
					disabled: !w,
					className: "parametricModalSaveButton"
				}, l.getText("common.save"))
			}, i.createElement(B, null, i.createElement(H, null, l.getText("widgets.parametricEQ.saveAsModal.label")), i.createElement(y.A, {
				autoFocus: !0,
				value: u,
				invalid: C ? "" : "invalid",
				onChange: (e) => d(e.target.value),
				"aria-label": l.getText("widgets.parametricEQ.saveAsModal.label"),
				className: "parametricModalNamedInput"
			}), i.createElement(U, null, v ? null : i.createElement(q, null, l.getText("errors.maxLength")), x ? null : i.createElement(q, null, l.getText("errors.nameTaken"))), a && i.createElement(i.Fragment, null, i.createElement(H, null, l.getText("widgets.parametricEQ.addNewModal.aliasLabel")), i.createElement(y.A, {
				className: "parametricModalNamedInput",
				autoFocus: !0,
				value: h,
				invalid: b ? "" : "invalid",
				onChange: (e) => {
					var t;
					(t = e.target.value).length <= 6 && p(t);
				},
				"aria-label": l.getText("widgets.parametricEQ.addNewModal.aliasLabel")
			}), i.createElement(U, null, b ? null : i.createElement(q, null, l.getText("errors.invalidAliasName"))))));
		}
		z.propTypes = W;
		const $ = z, K = {
			selectedPreset: s().object.isRequired,
			presetOptions: s().array.isRequired,
			handleAddNewCustomEqPreset: s().func.isRequired,
			handleRemoveCustomEqPreset: s().func.isRequired,
			handleRenameCustomEqPreset: s().func.isRequired,
			handleOnDuplicateCustomEqPreset: s().func.isRequired,
			isAliasNameNeeded: s().bool.isRequired,
			disabled: s().bool
		}, X = (0, r.Ay)(a.A).withConfig({
			displayName: "ContextMenuButton__StyledtMenuButton",
			componentId: "sc-147kpfh-0"
		})([
			"margin-left:10px !important;min-width:0 !important;border-radius:50% !important;height:36px !important;display:flex !important;border:2px solid ",
			" !important;background-color:",
			" !important;"
		], (({ theme: e }) => e.colors.SECONDARY_TROUT_80), (({ theme: e }) => e.colors.GREY_PRIMARY_10)), Z = (0, r.Ay)(l.G).withConfig({
			displayName: "ContextMenuButton__StyledtContextButton",
			componentId: "sc-147kpfh-1"
		})(["", ""], (({ disabled: e }) => e && "\n      pointer-events: none;\n      cursor: not-allowed;\n    "));
		function Q(e) {
			const { selectedPreset: t, presetOptions: n, handleAddNewCustomEqPreset: r, handleRemoveCustomEqPreset: o, handleRenameCustomEqPreset: s, handleOnDuplicateCustomEqPreset: a, isAliasNameNeeded: l, disabled: u } = e, d = (0, c.o)(), [p, m] = (0, i.useState)(!1), [f, g] = (0, i.useState)(!1), [y, v] = (0, i.useState)(!1), [b, x] = (0, i.useState)(!1);
			return i.createElement(i.Fragment, null, i.createElement(Z, {
				followMouse: !1,
				menu: i.createElement(h, {
					openRename: () => m(!0),
					openAddNew: () => g(!0),
					openDelete: () => v(!0),
					openDuplicate: () => x(!0),
					isNonCustomPreset: !t.presetType,
					deleteDisabled: n.length <= 1
				}),
				placement: "bottom-start",
				disabled: u
			}, i.createElement(X, {
				disabled: u,
				"aria-label": d.getText("common.options")
			})), i.createElement(R, {
				isOpen: p,
				onSave: (e, n) => {
					s(t.value, e, n), m(!1);
				},
				onCancel: () => m(!1),
				selectedPreset: t,
				presetOptions: n,
				isAliasNameNeeded: l
			}), i.createElement(D, {
				isOpen: f,
				onSave: (e, t) => {
					r(e, t), g(!1);
				},
				onCancel: () => g(!1),
				presetOptions: n,
				isAliasNameNeeded: l
			}), i.createElement(j, {
				isOpen: y,
				onDelete: () => {
					o(t.value), v(!1);
				},
				onCancel: () => v(!1)
			}), i.createElement($, {
				isOpen: b,
				onSave: (e, t) => {
					a(e, t), x(!1);
				},
				onCancel: () => x(!1),
				selectedPreset: t,
				presetOptions: n,
				isAliasNameNeeded: l
			}));
		}
		Q.propTypes = K;
		const J = i.memo(Q);
	},
	5599: (e, t, n) => {
		"use strict";
		n.d(t, { L: () => Ce });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(27042), l = n(66221), c = n(67941), u = n(46942), d = n.n(u), h = n(27331), p = n(61990), m = n(2543);
		const f = {
			className: o().string,
			onMouseDown: o().func,
			fillColor: o().string.isRequired,
			lineColor: o().string.isRequired
		};
		function g(e) {
			return r.createElement("g", { transform: "translate(-9, -14)" }, r.createElement("svg", {
				width: "17",
				height: "25",
				viewBox: "0 0 17 25",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}, r.createElement("g", {
				className: e.className,
				onMouseDown: e.onMouseDown
			}, r.createElement("path", {
				d: "M6.87284 3C7.64264 1.66667 9.56714 1.66667 10.3369 3L14.6086 10.3988C14.9785 11.0395 14.9645 11.8321 14.5722 12.4593L10.3005 19.289C9.51709 20.5416 7.69269 20.5416 6.90924 19.289L2.63756 12.4593C2.24524 11.8321 2.23123 11.0395 2.60115 10.3988L6.87284 3Z",
				fill: e.fillColor
			}), r.createElement("line", {
				x1: "8.65015",
				y1: "15.2134",
				x2: "8.65015",
				y2: "7.00005",
				stroke: e.lineColor
			}), r.createElement("line", {
				x1: "6.15015",
				y1: "14.2134",
				x2: "6.15015",
				y2: "8.34671",
				stroke: e.lineColor
			}), r.createElement("line", {
				x1: "11.1501",
				y1: "14.0801",
				x2: "11.1501",
				y2: "8.21341",
				stroke: e.lineColor
			}))));
		}
		g.propTypes = f;
		var y = n(94542);
		const v = s.Ay.svg.withConfig({
			displayName: "DPIRange__SVGBody",
			componentId: "sc-10dly9q-0"
		})(["width:100%;height:100%;"]), b = s.Ay.rect.withConfig({
			displayName: "DPIRange__Slider",
			componentId: "sc-10dly9q-1"
		})(["fill-opacity:0;cursor:pointer;&.dragging{cursor:grabbing;}"]), x = s.Ay.rect.withConfig({
			displayName: "DPIRange__Range",
			componentId: "sc-10dly9q-2"
		})(["fill:black;&.dragging{pointer-events:none;}"]), C = s.Ay.rect.withConfig({
			displayName: "DPIRange__FilledRange",
			componentId: "sc-10dly9q-3"
		})(["fill:#303030;&.dragging{pointer-events:none;}"]), w = s.Ay.path.withConfig({
			displayName: "DPIRange__TickMark",
			componentId: "sc-10dly9q-4"
		})(["stroke:#cccccc;stroke-width:1;pointer-events:none;"]), A = s.Ay.text.withConfig({
			displayName: "DPIRange__TickText",
			componentId: "sc-10dly9q-5"
		})(["text-anchor:middle;pointer-events:none;fill:#cccccc;"]), E = (0, s.Ay)((function(e) {
			return g({
				...e,
				fillColor: "#A5A7AA",
				lineColor: "#5C5C5C"
			});
		})).withConfig({
			displayName: "DPIRange__StyledInactiveStop",
			componentId: "sc-10dly9q-6"
		})(["cursor:grab;"]), R = (0, s.Ay)((function(e) {
			return g({
				...e,
				fillColor: "#E54628",
				lineColor: "#FFA680"
			});
		})).withConfig({
			displayName: "DPIRange__StyledActiveStop",
			componentId: "sc-10dly9q-7"
		})(["cursor:grabbing;pointer-events:none;"]), T = {
			width: o().number.isRequired,
			height: o().number.isRequired,
			value: o().number.isRequired,
			onDrag: o().func.isRequired,
			onDragEnd: o().func.isRequired,
			displayLevels: o().array.isRequired,
			ticks: o().array.isRequired,
			customWidthScaleFactors: o().array
		};
		function M(e) {
			const t = (0, r.useRef)(!1), n = (e) => {
				t.current = e;
			}, i = (0, r.useRef)(null);
			let o = e.width - 25;
			o < 0 && (o = 0);
			const s = o - 10, a = (0, r.useMemo)((() => {
				if (Array.isArray(e.customWidthScaleFactors) && e.customWidthScaleFactors.length > 0 && !e.customWidthScaleFactors.includes(0) && o > 0) {
					const t = e.customWidthScaleFactors.map(((e) => e * o)), n = [0];
					t.reduce(((e, t) => (e += t, n.push(e), e)), 0);
					const r = e.ticks.map(((t, n) => ({
						min: 0 === n ? 0 : e.ticks[n - 1],
						max: t
					}))), i = (e) => {
						const i = r.findIndex(((t) => e > t.min && e <= t.max));
						return n[i] + (e - r[i].min) / (r[i].max - r[i].min) * t[i];
					};
					return e.displayLevels.map(i);
				}
				return [];
			}), [
				e.displayLevels,
				e.ticks,
				e.customWidthScaleFactors,
				o
			]), l = (0, p.A)().domain(a.length > 0 ? a : [10, s]).range(e.displayLevels), c = l.invertExtent(e.value)[0], u = `translate(${c}, 4)`, h = (0, m.throttle)(((t) => {
				e.onDrag(l(t.x));
			})), f = (e) => {
				if (!t.current) return h.cancel(), void g(e);
				h(e);
			}, g = function(t) {
				h.flush(), n(!1), e.onDragEnd(l(t.x));
			}, T = (0, y.i3)({
				onDragStart: () => n(!0),
				onDrag: f,
				onDragEnd: g,
				dragBoundaryContainerRef: i
			}), M = (0, y.i3)({
				onDragStart: (e) => {
					n(!0), h(e);
				},
				onDrag: f,
				onDragEnd: g,
				dragBoundaryContainerRef: i
			}), P = r.createElement("g", { transform: u }, t.current ? r.createElement(R, null) : r.createElement(E, { onMouseDown: T })), _ = "translate(0, 25)", S = d()({ dragging: t.current }), k = e.ticks.map(((e) => {
				const t = l.invertExtent(e);
				return t[0] || console.error(`unable to invert value ${e}, is it a valid position?`), r.createElement("g", {
					transform: `translate(${t[0]}, 0)`,
					key: t[0]
				}, r.createElement(w, { d: "M 0 -2 V 5" }), r.createElement(A, { transform: "translate(0, 25)" }, e));
			}));
			return r.createElement(v, null, r.createElement("g", { transform: _ }, k, r.createElement(x, {
				height: "3px",
				width: `${o}px`,
				rx: "10px",
				ry: "10px",
				className: t.current ? "dragging" : null
			}), r.createElement(C, {
				height: "3px",
				width: `${c}px`,
				rx: "10px",
				ry: "10px",
				className: t.current ? "dragging" : null
			})), r.createElement(b, {
				id: "dpi-slider",
				width: "100%",
				height: "100%",
				className: S,
				onMouseDown: (e) => {
					M(e);
				},
				ref: i
			}), r.createElement("g", { transform: _ }, P));
		}
		M.propTypes = T;
		var P = n(43874);
		function _() {
			return _ = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, _.apply(null, arguments);
		}
		const S = s.Ay.div.withConfig({
			displayName: "DPITab__TabContainer",
			componentId: "sc-1p25xl2-0"
		})(["display:flex;flex-direction:column;"]), k = s.Ay.div.withConfig({
			displayName: "DPITab__Tab",
			componentId: "sc-1p25xl2-1"
		})(["", " display:flex;flex-direction:column;justify-content:center;align-items:center;width:80px;height:40px;border-top-left-radius:4px;border-top-right-radius:4px;background-color:#141414;color:#666666;margin:0 2px;padding:10px 3px;white-space:pre-line;&:hover{cursor:pointer;}&.active{background-color:#373737;color:#cccccc;}"], P.Pf), I = s.Ay.div.withConfig({
			displayName: "DPITab__LightingStrip",
			componentId: "sc-1p25xl2-2"
		})(["width:auto;margin:0px 2px -2px;height:2px;background-color:white;box-shadow:0px 0px 15px white;"]), D = s.Ay.span.withConfig({
			displayName: "DPITab__Title",
			componentId: "sc-1p25xl2-3"
		})([""]), N = s.Ay.span.withConfig({
			displayName: "DPITab__Value",
			componentId: "sc-1p25xl2-4"
		})(["text-align:center;align-items:center;font-weight:bolder;margin:0px;"]), O = {
			active: o().bool,
			title: o().string.isRequired,
			description: o().string.isRequired
		};
		function L(e) {
			const t = d()({ active: e.active });
			return r.createElement(S, null, r.createElement(k, _({}, e, { className: t }), r.createElement(D, null, e.title), r.createElement(N, null, e.description)), e.active ? r.createElement(I, null) : null);
		}
		L.propTypes = O;
		const V = s.Ay.button.withConfig({
			displayName: "PlusButton__Button",
			componentId: "sc-k4vjl1-0"
		})(["&&&{font-family:Arial,Helvetica,sans-serif;font-weight:bold;font-size:19px;color:#666666;text-align:center;background:transparent;border:1px solid #666666;border-radius:2px;background-image:none;line-height:unset;min-width:auto;padding:inherit;box-shadow:none;height:30px;&:disabled{cursor:not-allowed;border:1px solid #333333;color:#333333;&:hover{border:1px solid #333333;color:#333333;background:transparent;}}&:hover,&:hover &:active{border:1px solid #ccc;color:#ccc;background:transparent;background-image:none;}}"]);
		var Y = n(23778);
		const F = s.Ay.div.withConfig({
			displayName: "InputWithLabel__Container",
			componentId: "sc-1d2e01x-0"
		})(["", " display:flex;flex-direction:row;align-items:center;"], P.q2), j = s.Ay.label.withConfig({
			displayName: "InputWithLabel__InputLabel",
			componentId: "sc-1d2e01x-1"
		})(["margin-bottom:0px;color:#666666;margin-right:-15px;padding-left:10px;padding-top:1px;", ""], ((e) => e.isVisible ? "display:block;" : "display:none;")), B = (0, s.Ay)(Y.pd).withConfig({
			displayName: "InputWithLabel__StyledInput",
			componentId: "sc-1d2e01x-2"
		})(["position:absolute;text-align-last:center;border:1px solid #ccc;border-radius:4px;width:74px;height:35px;padding-left:15px;&:focus{border-color:#007bff;outline:none;}", ""], ((e) => e.isVisible ? "text-align-last: center;" : "text-align-last: left;")), U = {
			name: o().string.isRequired,
			value: o().number.isRequired,
			onChange: o().func,
			onBlur: o().func,
			onKeyPress: o().func,
			isVisible: o().bool
		};
		function q(e) {
			return r.createElement(F, null, r.createElement(j, { isVisible: e.isVisible }, e.name), r.createElement(B, {
				type: "number",
				isVisible: e.isVisible,
				value: e.value,
				onChange: (t) => e.onChange(t.target.value),
				onBlur: () => e.onBlur(e.value),
				onKeyPress: (t) => {
					"Enter" === t.key && e.onKeyPress(e.value);
				}
			}));
		}
		function H(e = [], t = 0) {
			const { closestValue: n } = e.reduce(((e, n) => {
				const r = Math.abs(n - t);
				return e.closestDistance > r ? {
					closestDistance: r,
					closestValue: n
				} : e;
			}), {
				closestValue: null,
				closestDistance: 1 / 0
			});
			return n;
		}
		q.propTypes = U;
		class W {
			constructor({ allowedValues: e, displayValues: t, maxStops: n }) {
				this.allowedValues = e, this.displayValues = t, this.maxStops = n;
			}
			isLegalConfiguration(e) {
				return !(e.length > this.maxValues || 0 === e.length || (0, m.difference)(e, this.allowedValues).length > 0);
			}
			aliasToDisplayValue(e) {
				return H(this.displayValues, e);
			}
			nearestLegalValue(e, t) {
				if (e.length > 0 && !this.isLegalConfiguration(e)) throw new Error("Existing DPI Values are illegal", e);
				if ("number" != typeof t || isNaN(t)) throw new Error("Proposed Value is not a number", t);
				return H((0, m.difference)(this.allowedValues, e), t);
			}
			getLegalValue(e) {
				if ("number" != typeof e || isNaN(e)) throw new Error("Proposed Value is not a number", e);
				return H(this.allowedValues, e);
			}
		}
		var G = n(33829);
		function z(e) {
			return {
				x: e[0],
				y: e[1],
				isIndependent: e[2],
				id: (0, G.A)(),
				lod: e[3]
			};
		}
		function $({ x: e, y: t, index: n, stops: r, selectedStop: i, valueRange: o, xyEnabledList: s, liftOffDistances: a }) {
			try {
				const l = o.getLegalValue(parseInt(e, 10)), c = o.getLegalValue(parseInt(t, 10)), u = r.map(((e) => e.id === i.id ? {
					...e,
					x: l,
					y: c,
					index: n,
					xyEnabledList: s,
					liftOffDistances: a
				} : e));
				return {
					x: l,
					y: c,
					index: n,
					stops: u,
					xyEnabledList: s,
					liftOffDistances: a
				};
			} catch {
				return {
					x: i.x,
					y: i.y,
					index: n,
					stops: r,
					xyEnabledList: s,
					liftOffDistances: a
				};
			}
		}
		var K = n(41558);
		const X = n.p + "9c193bc16fa0b7018aa5.png", Z = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Container",
			componentId: "sc-z5mbug-0"
		})(["display:grid;grid-template-rows:3em auto 2px auto;"]), Q = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__HeaderContainer",
			componentId: "sc-z5mbug-1"
		})(["display:grid;align-items:stretch;justify-items:end;justify-content:space-between;grid-template-columns:auto 1fr;grid-template-areas:'title';"]), J = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Title",
			componentId: "sc-z5mbug-2"
		})(["", " grid-area:title;margin:1em;align-self:center;margin-left:10px;margin-top:15px;"], P.Pf), ee = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Separator",
			componentId: "sc-z5mbug-3"
		})(["background-color:#373737;"]), te = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Body",
			componentId: "sc-z5mbug-4"
		})(["display:grid;grid-template-rows:auto auto;grid-template-columns:auto 75px;grid-template-areas:'description description' 'slider xmanualInput' 'yslider ymanualInput' 'lodcontainer lodcontainer';align-items:center;margin:5px 15px;"]), ne = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__TabContainer",
			componentId: "sc-z5mbug-5"
		})(["display:flex;flex-direction:row;margin-top:14px;"]), re = s.Ay.ul.withConfig({
			displayName: "IndependentXYDPI__Tabs",
			componentId: "sc-z5mbug-6"
		})(["display:flex;flex-direction:row;align-items:flex-end;padding:0;margin:0 0.5em;"]), ie = (0, s.Ay)(a.P.li).withConfig({
			displayName: "IndependentXYDPI__WrappedTab",
			componentId: "sc-z5mbug-7"
		})(["list-style:none;&.active{z-index:1;}"]), oe = (0, s.Ay)((function(e) {
			return r.createElement(V, e, r.createElement("strong", null, "+"));
		})).withConfig({
			displayName: "IndependentXYDPI__AddStopButton",
			componentId: "sc-z5mbug-8"
		})(["margin-left:0.25em;margin-right:0.25em;margin-bottom:6px;margin-top:0;width:30px;min-width:30px;height:30px;"]), se = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Slider",
			componentId: "sc-z5mbug-9"
		})(["grid-area:slider;height:60px;"]), ae = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__YSlider",
			componentId: "sc-z5mbug-10"
		})(["grid-area:yslider;height:60px;"]), le = (0, s.Ay)(q).withConfig({
			displayName: "IndependentXYDPI__XManualInput",
			componentId: "sc-z5mbug-11"
		})(["grid-area:xmanualInput;"]), ce = (0, s.Ay)(q).withConfig({
			displayName: "IndependentXYDPI__YManualInput",
			componentId: "sc-z5mbug-12"
		})(["grid-area:ymanualInput;"]), ue = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__Description",
			componentId: "sc-z5mbug-13"
		})(["display:flex;justify-content:space-between;grid-area:description;p{", " flex:4;margin-right:-30px;}.details{color:#98a1b7;margin-bottom:0;}"], P.Pf), de = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__LODContainer",
			componentId: "sc-z5mbug-14"
		})(["display:flex;flex-direction:column;justify-content:space-between;grid-area:lodcontainer;p{", " flex:4;margin-right:-30px;}.details{color:#98a1b7;margin-bottom:0;}"], P.Pf), he = s.Ay.a.withConfig({
			displayName: "IndependentXYDPI__RemoveStop",
			componentId: "sc-z5mbug-15"
		})([
			"",
			" padding-left:1.5em;padding-right:0.5em;color:",
			";text-decoration:underline;&:hover{color:#cccccc;cursor:pointer;text-decoration:underline;}&.isDisabled{color:#333333;text-decoration:underline;&:hover{color:#333333;cursor:not-allowed;}}"
		], P.Pf, (({ theme: e }) => e.colors.GREY_PRIMARY_100)), pe = s.Ay.label.withConfig({
			displayName: "IndependentXYDPI__ToggleDescription",
			componentId: "sc-z5mbug-16"
		})([
			"",
			" flex:0;padding-left:2px;margin-top:11px;margin-left:auto;text-wrap:nowrap;color:",
			";"
		], P.Pf, (({ theme: e }) => e.colors.GREY_PRIMARY_100)), me = s.Ay.label.withConfig({
			displayName: "IndependentXYDPI__ToggleLabel",
			componentId: "sc-z5mbug-17"
		})([
			"",
			" display:inline-flex;cursor:pointer;pointer-events:none;text-transform:uppercase;",
			" width:auto;height:auto;background-color:black;margin:1px;border:none;border-radius:60px;padding:1px 3px 1px 12px;position:relative;justify-content:space-between;.offText{margin-left:-30px;padding-right:2px;padding-left:2px;min-width:32px;text-align:right;",
			" transition:all 200ms ease-out;}.onText{margin-left:-8px;padding-left:2px;min-width:32px;",
			" transition:all 200ms ease-out;}&:after{display:inline-block;content:'';position:absolute;width:12px;height:12px;border-radius:8px;background:url(",
			") no-repeat center center;",
			";margin-top:1px;transition:all 200ms ease-out;}"
		], P.Pf, ((e) => e.checked ? "color: #98A1B7; " : "color:#666666; "), ((e) => e.checked ? "visibility: hidden;" : "visibility: visible; "), ((e) => e.checked ? "visibility: visible;" : "visibility: hidden;"), X, ((e) => e.checked ? "left: calc(100% - 15px);" : "color:#666666; left: 3px;")), fe = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__ToggleContainer",
			componentId: "sc-z5mbug-18"
		})(["", " display:flex;flex-direction:column;align-items:center;justify-content:flex-end;margin-left:auto;margin-right:3px;margin-bottom:6px;padding-bottom:4px;width:auto;height:auto;"], P.Pf), ge = (0, s.Ay)(K.C0).withConfig({
			displayName: "IndependentXYDPI__StyledToggleButton",
			componentId: "sc-z5mbug-19"
		})(["&&&{appearance:none;outline:none;z-index:2;cursor:pointer;right:0px;position:relative;margin:1px 1px -19px;padding:1px;border:none;border-radius:60px;box-sizing:border-box;overflow:hidden;min-width:38px;min-height:16px;width:80%;height:auto;opacity:0;pointer-events:none:}"]), ye = s.Ay.div.withConfig({
			displayName: "IndependentXYDPI__RadioButtonContainer",
			componentId: "sc-z5mbug-20"
		})(["", " display:grid;grid-auto-flow:column;grid-template-columns:auto 100px;justify-content:start;align-items:center;"], P.Pf), ve = s.Ay.input.attrs({ type: "radio" }).withConfig({
			displayName: "IndependentXYDPI__StyledRadioButton",
			componentId: "sc-z5mbug-21"
		})(["appearance:none;width:14px;height:14px;border:1px solid #5c5c5c;border-radius:80%;transition:border-color 0.2s ease-in-out;display:grid;place-content:center;&:not(:checked){&:hover{border-color:white;}}&:checked{border-color:#5c5c5c;&:after{width:9px;height:9px;left:0.19em;top:2px;border-radius:80%;}&:hover{border-color:white;transition:box-shadow 0.2s ease-in-out;&:after{box-shadow:inset 0 0 0px 5px rgba(255,255,255,1);}}}"]), be = s.Ay.label.withConfig({
			displayName: "IndependentXYDPI__RadioLabel",
			componentId: "sc-z5mbug-22"
		})(["", " display:flex;align-items:center;color:#ccc;cursor:pointer;margin-left:7px;"], P.Pf), xe = {
			className: o().string,
			maxStops: o().number.isRequired,
			displayLevels: o().array.isRequired,
			ticks: o().array.isRequired,
			index: o().number.isRequired,
			DPILevels: o().array.isRequired,
			onChange: o().func.isRequired,
			allowedLevels: o().array.isRequired,
			xyEnabledList: o().array,
			onEnabled: o().func,
			liftOffDistances: o().array,
			customWidthScaleFactors: o().array
		};
		function Ce(e) {
			var t;
			const { displayXValue: n, inputXValue: i, displayYValue: o, inputYValue: s, setInputXValue: a, setInputYValue: u, stops: p, selectedStop: m, addStop: f, removeSelectedStop: g, selectStop: y, updateXValue: v, updateYValue: b, enableCurrentXY: x, updateXYEnable: C, xwidgetWidth: w, xwidgetHeight: A, ywidgetWidth: E, ywidgetHeight: R, xsliderRef: T, ysliderRef: P, updateLOD: _ } = function({ allowedLevels: e, displayLevels: t, index: n, maxStops: i, DPILevels: o, onChange: s, onEnabled: a, liftOffDistances: l }) {
				const c = (0, r.useMemo)((() => new W({
					allowedValues: e,
					displayValues: t,
					maxStops: i
				})), [
					e,
					t,
					i
				]), [u, d] = (0, r.useState)(o.reduce(((e, t, n) => {
					if (n % 2 == 0) {
						const t = o.slice(n, n + 2).concat(o[n] !== o[n + 1]).concat(null == l ? void 0 : l[n / 2]);
						e.push(z(t));
					}
					return e;
				}), [])), [h, p] = (0, r.useState)(u[n] ?? u[0]), [m, f] = (0, r.useState)(n), [g, y] = (0, r.useState)(c.aliasToDisplayValue(h.x)), [v, b] = (0, r.useState)(h.x), [x, C] = (0, r.useState)(c.aliasToDisplayValue(h.y)), [w, A] = (0, r.useState)(h.y), [E, R] = (0, r.useState)(h.isIndependent), T = (0, r.useCallback)(((e) => {
					y(c.aliasToDisplayValue(e));
				}), [c]), M = (0, r.useCallback)(((e) => {
					C(c.aliasToDisplayValue(e));
				}), [c]), P = (0, r.useRef)(null), _ = (0, r.useRef)(null), [S, k] = (0, r.useState)(P.current ? P.current.clientWidth : 0), [I, D] = (0, r.useState)(_.current ? _.current.clientHeight : 0), [N, O] = (0, r.useState)(P.current ? P.current.clientHeight : 0), [L, V] = (0, r.useState)(_.current ? _.current.clientHeight : 0);
				function Y({ x: e, y: t, index: n, stops: r, liftOffDistances: i }) {
					const o = r[n].id, a = r.sort(((e, t) => e.x !== t.x ? e.x - t.x : e.y - t.y));
					n = a.findIndex(((e) => e.id === o)), i = a.map(((e) => e.lod));
					const l = a.flatMap(((e) => [e.x, e.y]));
					f(n), s({
						x: e,
						y: t,
						index: n,
						levels: l,
						liftOffDistances: i
					}), R(a[n].isIndependent);
				}
				return (0, r.useEffect)((() => {
					d(((e) => {
						const t = [];
						for (const [n, r] of o.entries()) {
							if (n % 2 != 0) continue;
							const r = o.slice(n, n + 2).concat(o[n] !== o[n + 1]), i = e.findIndex((({ x: e, y: t }) => e === r[0] && t === r[1]));
							if (i >= 0) t.push(e[i]);
							else {
								const e = z(r);
								t.push(e);
							}
							e.splice(i, 1);
						}
						return t;
					}));
				}), [o, d]), (0, r.useEffect)((() => {
					let e;
					const t = u.flatMap(((e) => [e.x, e.y])), r = u.findIndex(((e) => e.id === h.id));
					if (0 !== u.length) return (JSON.stringify(t) === JSON.stringify(o) && n !== r || -1 === r) && (e = setTimeout((() => {
						const e = u[n];
						void 0 !== e && (p(e), b(e.x), T(e.x), A(e.y), M(e.y), R(e.isIndependent));
					}), 100)), () => {
						e && clearTimeout(e);
					};
				}), [
					n,
					u,
					o,
					h.id,
					T,
					M
				]), (0, r.useEffect)((() => {
					P.current && (k(P.current.clientWidth), O(P.current.clientHeight)), _.current && E && (D(_.current.clientWidth), V(_.current.clientHeight));
				}), [E, R]), {
					displayXValue: g,
					inputXValue: v,
					displayYValue: x,
					inputYValue: w,
					setInputXValue: b,
					setInputYValue: A,
					stops: u,
					selectedStop: h,
					enableCurrentXY: E,
					xwidgetWidth: S,
					ywidgetWidth: I,
					xwidgetHeight: N,
					ywidgetHeight: L,
					xsliderRef: P,
					ysliderRef: _,
					selectedIndex: m,
					addStop() {
						try {
							const e = u.map(((e) => e.x)), t = c.nearestLegalValue(e, h.x), n = z([
								t,
								t,
								!1,
								Array.isArray(l) ? 0 : void 0
							]), r = [...u, n].sort(((e, t) => e.x !== t.x ? e.x - t.x : e.y - t.y)), i = r.indexOf(n);
							p(n), d(r), f(i), b(n.x), T(n.x), A(n.y), M(n.y), Y({
								x: n.x,
								y: n.y,
								index: r.indexOf(n),
								stops: r,
								liftOffDistances: l
							});
						} catch {
							console.error("Illegal DPI value saved to the mouse, cannot add stop.");
						}
					},
					removeSelectedStop() {
						const e = u.filter(((e) => e.id !== h.id)), t = e[0], n = e.indexOf(t);
						p(t), d(e), f(n), b(t.x), T(t.x), A(t.y), M(t.y), Y({
							x: t.x,
							y: t.y,
							index: e.indexOf(t),
							stops: e,
							liftOffDistances: l
						});
					},
					selectStop(e) {
						p({
							...e,
							x: e.x,
							y: e.y,
							lod: e.lod,
							isIndependent: e.isIndependent
						}), f(u.indexOf(e)), R(e.isIndependent), b(e.x), T(e.x), A(e.y), M(e.y), Y({
							x: e.x,
							y: e.y,
							index: u.indexOf(e),
							stops: u,
							liftOffDistances: l
						});
					},
					updateXValue(e, t = !0) {
						const n = u.findIndex(((e) => e.id === h.id));
						if (-1 === n) return;
						const r = $({
							x: e,
							y: h.isIndependent ? h.y : Number(e),
							index: n,
							stops: u,
							selectedStop: h,
							valueRange: c,
							liftOffDistances: l
						});
						!function({ x: e, stops: t }) {
							p({
								id: h.id,
								x: e,
								y: h.y,
								isIndependent: h.isIndependent,
								liftOffDistances: l
							}), d(t), b(e), T(e);
						}(r), t && Y(r);
					},
					updateYValue(e, t = !0) {
						const n = u.findIndex(((e) => e.id === h.id));
						if (-1 === n) return;
						const r = $({
							x: h.isIndependent ? h.x : Number(e),
							y: e,
							index: n,
							stops: u,
							selectedStop: h,
							valueRange: c,
							liftOffDistances: l
						});
						!function({ y: e, stops: t }) {
							p({
								id: h.id,
								x: h.x,
								y: e,
								isIndependent: h.isIndependent,
								liftOffDistances: l
							}), d(t), A(e), M(e);
						}(r), t && Y(r);
					},
					updateXYEnable() {
						R(((e) => {
							const t = !e;
							return p(((e) => ({
								...e,
								y: t ? e.x : e.y,
								isIndependent: t
							}))), d(((e) => {
								const r = e.map(((e, r) => r === n ? {
									...e,
									y: e.x,
									isIndependent: t
								} : e));
								return A(h.x), M(h.x), b(h.x), T(h.x), Y({
									x: h.x,
									y: h.x,
									index: n,
									stops: r,
									liftOffDistances: l
								}), r;
							})), null == a || a(t), t;
						}));
					},
					updateLOD(e) {
						l[n] = e, p({
							...h,
							lod: e,
							liftOffDistances: l
						}), u[n].lod = e, d(u), Y({
							...h,
							index: n,
							stops: u,
							liftOffDistances: l
						});
					}
				};
			}({
				allowedLevels: e.allowedLevels,
				displayLevels: e.displayLevels,
				index: e.index,
				maxStops: e.maxStops,
				DPILevels: e.DPILevels,
				onChange: e.onChange,
				onEnabled: e.onEnabled,
				liftOffDistances: e.liftOffDistances
			}), S = (0, h.o)(), k = p.length === e.maxStops, I = 1 === p.length, D = p.sort(((e, t) => e.x !== t.x ? e.x - t.x : e.y - t.y)).map(((e, t) => {
				const n = e.id === m.id, i = S.getText({
					key: "widgets.multiCPI.tabTitle",
					"#NUM#": t + 1
				}), o = d()({ active: n }), s = `X: ${e.x} DPI\n                              Y: ${e.y} DPI`;
				return r.createElement(ie, {
					key: e.id,
					className: o,
					layout: !0,
					transition: {
						type: "tween",
						duration: .1
					}
				}, r.createElement(L, {
					active: n,
					title: i,
					description: e.isIndependent ? s : `${e.x} DPI`,
					onClick: () => y(e)
				}));
			})), N = S.getText("common.on"), O = S.getText("common.off"), V = [S.getText("common.low"), S.getText("common.high")].map(((t, n) => {
				var i;
				return r.createElement(r.Fragment, { key: `${t}-${n}` }, r.createElement(ve, {
					id: `${t}-${n}`,
					checked: (null === (i = e.liftOffDistances) || void 0 === i ? void 0 : i[e.index]) === n,
					value: n,
					onChange: () => _(n)
				}), r.createElement(be, { htmlFor: `${t}-${n}` }, `${t} (${n + 1}mm)`));
			}));
			return r.createElement(Z, { className: e.className }, r.createElement(Q, null, r.createElement(J, null, S.getText("widgets.multiCPI.title"))), r.createElement(ne, null, r.createElement(re, null, r.createElement(l.N, null, r.createElement(c.o, null, D))), !k && r.createElement(oe, { onClick: f })), r.createElement(ee, null), r.createElement(te, null, r.createElement(ue, null, r.createElement("p", null, r.createElement("strong", null, S.getText({
				key: "widgets.independentXYDPI.descriptionTitle",
				"#NUM#": ""
			})), r.createElement(he, {
				className: d()({ isDisabled: I }),
				onClick: () => {
					I || g();
				}
			}, S.getText("widgets.multiCPI.removeLevel"))), r.createElement(fe, null, r.createElement(ge, {
				onChange: C,
				checked: x
			}), r.createElement(me, { checked: x }, r.createElement("span", { className: "onText" }, N), r.createElement("span", { className: "offText" }, O))), r.createElement(pe, null, S.getText("widgets.independentXYDPI.toggle"))), r.createElement(r.Fragment, null, r.createElement(se, { ref: T }, r.createElement(M, {
				width: w,
				height: A,
				value: n,
				onDrag: (e) => {
					v(e, !1);
				},
				onDragEnd: (e) => v(e),
				displayLevels: e.displayLevels,
				ticks: e.ticks,
				customWidthScaleFactors: e.customWidthScaleFactors
			})), r.createElement(le, {
				name: "X",
				isVisible: x,
				value: i,
				onChange: a,
				onBlur: v,
				onKeyPress: v
			})), x && r.createElement(r.Fragment, null, r.createElement(ae, { ref: P }, r.createElement(M, {
				width: E,
				height: R,
				value: o,
				onDrag: (e) => {
					b(e, !1);
				},
				onDragEnd: (e) => b(e),
				displayLevels: e.displayLevels,
				ticks: e.ticks,
				customWidthScaleFactors: e.customWidthScaleFactors
			})), r.createElement(ce, {
				name: "Y",
				isVisible: x,
				value: s,
				onChange: u,
				onBlur: b,
				onKeyPress: b
			})), (null === (t = e.liftOffDistances) || void 0 === t ? void 0 : t.length) > 0 && r.createElement(de, null, r.createElement("p", null, r.createElement("strong", null, S.getText({
				key: "widgets.independentXYDPI.liftOffDistanceTitle",
				"#NUM#": ""
			}))), r.createElement(ye, null, V))));
		}
		Ce.propTypes = xe;
	},
	8260: (e, t, n) => {
		"use strict";
		n.d(t, { u: () => C });
		var r = n(96540), i = n(38267), o = n(27331), s = n(5556), a = n.n(s);
		const l = i.Ay.div.withConfig({
			displayName: "Control__Container",
			componentId: "sc-ukfq5t-0"
		})(["display:grid;grid-template-columns:15px auto;grid-template-rows:1fr 1fr;grid-gap:0.75em;grid-template-areas:'icon title' '. description';"]), c = i.Ay.div.withConfig({
			displayName: "Control__Icon",
			componentId: "sc-ukfq5t-1"
		})(["grid-area:icon;color:#ababab;"]), u = i.Ay.span.withConfig({
			displayName: "Control__Title",
			componentId: "sc-ukfq5t-2"
		})(["grid-area:title;"]), d = i.Ay.div.withConfig({
			displayName: "Control__Description",
			componentId: "sc-ukfq5t-3"
		})(["grid-area:description;font:1em arial;color:white;"]), h = {
			icon: a().element.isRequired,
			label: a().string.isRequired,
			afterNButtonPresses: a().number.isRequired
		};
		function p(e) {
			const { icon: t, label: n, afterNButtonPresses: i } = e, s = (0, o.o)();
			let a;
			if (1 === i) a = s.getText("widgets.multimediaControls.singlePress");
			else if (2 === i) a = s.getText("widgets.multimediaControls.doublePress");
			else {
				if (3 !== i) throw new Error("Invalid number of triggers passed", i);
				a = s.getText("widgets.multimediaControls.triplePress");
			}
			return r.createElement(l, null, r.createElement(c, null, t), r.createElement(u, null, n), r.createElement(d, null, a));
		}
		p.propTypes = h;
		var m = n(74585);
		const f = i.Ay.div.withConfig({
			displayName: "MultimediaControls__Container",
			componentId: "sc-ua22ad-0"
		})(["display:grid;grid-template-rows:auto auto;grid-template-columns:auto;grid-row-gap:1em;grid-template-areas:'header' 'controls';"]), g = i.Ay.div.withConfig({
			displayName: "MultimediaControls__Header",
			componentId: "sc-ua22ad-1"
		})([""]), y = i.Ay.div.withConfig({
			displayName: "MultimediaControls__HeaderText",
			componentId: "sc-ua22ad-2"
		})(["grid-area:header;margin-bottom:0.5em;font:bold 1.2em arial;text-transform:uppercase;color:white;"]), v = i.Ay.div.withConfig({
			displayName: "MultimediaControls__SubheaderText",
			componentId: "sc-ua22ad-3"
		})(["grid-area:subheader;margin-bottom:1.5em;font:1em arial;"]), b = i.Ay.ul.withConfig({
			displayName: "MultimediaControls__Controls",
			componentId: "sc-ua22ad-4"
		})(["grid-area:controls;display:flex;justify-content:space-between;margin:0;padding:0;list-style:none;padding-right:1em;"]), x = i.Ay.li.withConfig({
			displayName: "MultimediaControls__ControlItem",
			componentId: "sc-ua22ad-5"
		})([""]);
		function C() {
			const e = (0, o.o)();
			return r.createElement(f, null, r.createElement(g, null, r.createElement(y, null, e.getText("widgets.multimediaControls.powerButton")), r.createElement(v, null, e.getText("widgets.multimediaControls.multimediaControl"))), r.createElement(b, null, r.createElement(x, null, r.createElement(p, {
				icon: r.createElement(m.Rk, null),
				label: e.getText("widgets.multimediaControls.answerEndCall"),
				afterNButtonPresses: 1
			})), r.createElement(x, null, r.createElement(p, {
				icon: r.createElement(m.nU, null),
				label: e.getText("widgets.multimediaControls.playPause"),
				afterNButtonPresses: 1
			})), r.createElement(x, null, r.createElement(p, {
				icon: r.createElement(m.BB, null),
				label: e.getText("widgets.multimediaControls.nextTrack"),
				afterNButtonPresses: 2
			})), r.createElement(x, null, r.createElement(p, {
				icon: r.createElement(m.R3, null),
				label: e.getText("widgets.multimediaControls.previousTrack"),
				afterNButtonPresses: 3
			}))));
		}
	},
	10104: (e, t, n) => {
		"use strict";
		n.d(t, {
			Gt: () => o,
			PP: () => l,
			WG: () => s,
			uv: () => a
		});
		var r = n(41533), i = n(18530);
		const { schedule: o, cancel: s, state: a, steps: l } = (0, i.I)("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : r.l, !0);
	},
	10561: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M12 5.99 19.53 19H4.47zM12 2 1 21h22zm1 14h-2v2h2zm0-6h-2v4h2z" }), "ReportProblemOutlined");
	},
	13492: (e, t, n) => {
		"use strict";
		n.r(t), n.d(t, { SettingsPage: () => r.R });
		var r = n(33784);
	},
	15381: (e, t) => {
		!function() {
			"use strict";
			function n(e) {
				return !("number" != typeof e || e != e || e === 1 / 0 || e === -1 / 0);
			}
			function r(e) {
				return "number" == typeof e && Math.abs(e) <= 9007199254740991;
			}
			"object" == typeof self && self.self === self && self || "object" == typeof global && global.global === global && global;
			var i = /(hundred|thousand|(m|b|tr|quadr)illion)$/, o = /teen$/, s = /y$/, a = /(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/, l = {
				zero: "zeroth",
				one: "first",
				two: "second",
				three: "third",
				four: "fourth",
				five: "fifth",
				six: "sixth",
				seven: "seventh",
				eight: "eighth",
				nine: "ninth",
				ten: "tenth",
				eleven: "eleventh",
				twelve: "twelfth"
			};
			function c(e) {
				return i.test(e) || o.test(e) ? e + "th" : s.test(e) ? e.replace(s, "ieth") : a.test(e) ? e.replace(a, u) : e;
			}
			function u(e, t) {
				return l[t];
			}
			var d = 1e3, h = 1e6, p = 1e9, m = 0xe8d4a51000, f = 0x38d7ea4c68000, g = [
				"zero",
				"one",
				"two",
				"three",
				"four",
				"five",
				"six",
				"seven",
				"eight",
				"nine",
				"ten",
				"eleven",
				"twelve",
				"thirteen",
				"fourteen",
				"fifteen",
				"sixteen",
				"seventeen",
				"eighteen",
				"nineteen"
			], y = [
				"zero",
				"ten",
				"twenty",
				"thirty",
				"forty",
				"fifty",
				"sixty",
				"seventy",
				"eighty",
				"ninety"
			];
			function v(e, t) {
				var i, o = parseInt(e, 10);
				if (!n(o)) throw new TypeError("Not a finite number: " + e + " (" + typeof e + ")");
				if (!r(o)) throw new RangeError("Input is not a safe number, it’s either too large or too small.");
				return i = function e(t) {
					var n, r, i = arguments[1];
					return 0 === t ? i ? i.join(" ").replace(/,$/, "") : "zero" : (i || (i = []), t < 0 && (i.push("minus"), t = Math.abs(t)), t < 20 ? (n = 0, r = g[t]) : t < 100 ? (n = t % 10, r = y[Math.floor(t / 10)], n && (r += "-" + g[n], n = 0)) : t < d ? (n = t % 100, r = e(Math.floor(t / 100)) + " hundred") : t < h ? (n = t % d, r = e(Math.floor(t / d)) + " thousand,") : t < p ? (n = t % h, r = e(Math.floor(t / h)) + " million,") : t < m ? (n = t % p, r = e(Math.floor(t / p)) + " billion,") : t < f ? (n = t % m, r = e(Math.floor(t / m)) + " trillion,") : t <= 9007199254740992 && (n = t % f, r = e(Math.floor(t / f)) + " quadrillion,"), i.push(r), e(n, i));
				}(o), t ? c(i) : i;
			}
			var b = {
				toOrdinal: function(e) {
					var t = parseInt(e, 10);
					if (!n(t)) throw new TypeError("Not a finite number: " + e + " (" + typeof e + ")");
					if (!r(t)) throw new RangeError("Input is not a safe number, it’s either too large or too small.");
					var i = String(t), o = Math.abs(t % 100), s = 11 <= o && o <= 13, a = i.charAt(i.length - 1);
					return i + (s ? "th" : "1" === a ? "st" : "2" === a ? "nd" : "3" === a ? "rd" : "th");
				},
				toWords: v,
				toWordsOrdinal: function(e) {
					return c(v(e));
				}
			};
			e.exports && (t = e.exports = b), t.numberToWords = b;
		}();
	},
	15384: (e, t, n) => {
		"use strict";
		n.d(t, { y: () => f });
		var r = n(96540), i = n(38267), o = n(2543), s = n(23778), a = n(43874), l = n(63774);
		function c() {
			return c = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, c.apply(null, arguments);
		}
		const u = (0, i.AH)(["background-color:initial;border:initial;border-radius:initial;box-sizing:initial;box-shadow:initial;height:initial;width:initial;padding:initial;color:initial;height:initial;line-height:initial;min-width:initial;padding:initial;"]), d = (0, i.AH)(["background-color:initial;box-shadow:initial;min-width:initial;"]), h = i.Ay.div.withConfig({
			displayName: "Spinner__Container",
			componentId: "sc-12p6cb0-0"
		})([""]), p = (0, i.Ay)(s.je).withConfig({
			displayName: "Spinner__NumberInput",
			componentId: "sc-12p6cb0-1"
		})([
			"",
			" ",
			" display:inline-flex;vertical-align:top;position:relative;width:50px;height:35px;margin:0 4px;padding:0;align-items:center;text-align:center;",
			" &::-webkit-inner-spin-button,&::-webkit-outer-spin-button{-webkit-appearance:none;display:none;}",
			""
		], ((e) => e.knockoutCompatibilityMode ? "&&& { " : ""), ((e) => e.knockoutCompatibilityMode ? d : ""), ((e) => e.disabledStyle ? "color: " + e.theme.colors.GREY_PRIMARY_50 + ";" : ""), ((e) => e.knockoutCompatibilityMode ? "}" : "")), m = i.Ay.button.withConfig({
			displayName: "Spinner__SpinnerButton",
			componentId: "sc-12p6cb0-2"
		})([
			"",
			" ",
			" ",
			";position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:35px;height:35px;padding:7px 8px 9px;background:none ",
			";border:none;border-radius:",
			"px;color:",
			";text-align:center;cursor:pointer;&:hover{background-color:",
			";color:",
			";}&:active{background-color:",
			";color:",
			";}",
			""
		], ((e) => e.knockoutCompatibilityMode ? "&&& { " : ""), ((e) => e.knockoutCompatibilityMode ? u : ""), a.hS, (({ theme: e }) => e.colors.SECONDARY_TROUT_10), (({ theme: e }) => e.borderRadius), ((e) => e.disabledStyle ? e.theme.colors.GREY_PRIMARY_50 : e.theme.colors.GREY_PRIMARY_60), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_70), (({ theme: e }) => e.colors.GREY_SECONDARY_100), ((e) => e.knockoutCompatibilityMode ? "}" : ""));
		function f(e) {
			const { value: t, onChange: n, min: i = 1 / 0, max: s = 1 / 0, step: a = 1, className: u, tooltipDecrement: d, tooltipIncrement: f, disabled: g = !1, knockoutCompatibilityMode: y = !1, ...v } = e, b = (e) => (0, o.clamp)(e, Number(i), Number(s)), x = r.createElement(m, {
				onClick: () => {
					g || n(b(Number(t) - Number(a)));
				},
				knockoutCompatibilityMode: e.knockoutCompatibilityMode,
				disabledStyle: g
			}, "- "), C = r.createElement(m, {
				onClick: () => {
					g || n(b(Number(t) + Number(a)));
				},
				knockoutCompatibilityMode: e.knockoutCompatibilityMode,
				disabledStyle: g
			}, "+ ");
			return r.createElement(h, { className: u }, d ? r.createElement(l.fT, {
				showOn: "hover",
				tooltip: d
			}, x) : x, r.createElement(p, c({
				name: "spinner",
				type: "number",
				onChange: (e) => {
					g || n(b(Number(e.target.value)));
				},
				value: t,
				min: i,
				max: s,
				step: a || 1,
				knockoutCompatibilityMode: y,
				disabledStyle: g
			}, v)), f ? r.createElement(l.fT, {
				showOn: "hover",
				tooltip: f
			}, C) : C);
		}
	},
	17378: (e, t, n) => {
		"use strict";
		n.d(t, { W: () => h });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(76502);
		function l() {
			return l = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, l.apply(null, arguments);
		}
		const c = s.Ay.input.attrs({ type: "range" }).withConfig({
			displayName: "SliderWithLeftFill__StyledRangeInput",
			componentId: "sc-40f9nk-0"
		})([
			"&&&{all:unset;box-sizing:border-box;height:",
			"px;padding:0 ",
			"px;position:relative;-webkit-appearance:none;width:",
			"px;&:before{background-color:",
			";border-radius:5px;box-shadow:0px 0px 0px 1px rgba(255,255,255,0.02);content:'';display:block;height:",
			"px;position:absolute;top:50%;transform:translateY(-50%);width:",
			"px;z-index:-1;}&:after{background-color:",
			";content:'';display:block;height:",
			"px;left:",
			"px;position:absolute;top:50%;transform:translateY(-50%);width:",
			"px;z-index:-1;}&::-webkit-slider-runnable-track{background-color:transparent;cursor:pointer;height:100%;width:100%;}&::-webkit-slider-thumb{background:",
			";border-radius:50%;box-shadow:-4px 0px 4px rgba(0,0,0,0.25);cursor:grab;height:",
			"px;left:",
			"px;position:absolute;top:50%;transform:translateY(-50%);-webkit-appearance:none;width:",
			"px;}}"
		], (({ height: e }) => e), (({ padding: e }) => e), (({ width: e }) => e), (({ theme: e }) => e.colors.BLACK_PRIMARY_2), (({ trackHeight: e }) => e), (({ trackWidth: e }) => e), (({ theme: e }) => e.colors.BRAND_ORANGE), (({ trackHeight: e }) => e), (({ fillLeft: e }) => e), (({ fillWidth: e }) => e), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ thumbHeight: e }) => e), (({ thumbLeft: e }) => e), (({ thumbWidth: e }) => e)), u = {
			height: o().number,
			id: o().string,
			key: o().string,
			max: o().number.isRequired,
			min: o().number.isRequired,
			name: o().string,
			onChange: o().func,
			onWheel: o().func,
			padding: o().number,
			thumbHeight: o().number,
			thumbWidth: o().number,
			trackHeight: o().number,
			value: o().number.isRequired,
			width: o().number,
			className: o().string,
			disableTab: o().bool
		}, d = (e) => {
			const { className: t, onChange: n, max: i, min: o, value: s, name: u, id: d, disableTab: h = !1, height: p = 40, width: m = 160, padding: f = 0, thumbHeight: g = 15, thumbWidth: y = 15, trackHeight: v = 6 } = e, b = ((e, t, n) => (0, a.A)().domain([t, n]).range([0, 100])(e))(s, o, i), x = ((e, t) => t - 2 * e)(f, m), C = ((e, t, n, r) => (0, a.A)().domain([0, t]).range([e - n / 2, e + t - n / 2])(r / 100 * t))(f, x, y, b), w = ((e, t) => e * Math.abs(t / 100))(x, b), A = h ? { tabIndex: -1 } : {};
			return r.createElement(c, l({}, A, {
				className: t,
				height: p,
				id: d,
				name: u,
				onChange: n,
				padding: f,
				value: s,
				width: m,
				thumbHeight: g,
				thumbWidth: y,
				trackHeight: v,
				fillLeft: f,
				fillWidth: w,
				thumbLeft: C,
				trackWidth: x
			}));
		};
		d.propTypes = u;
		const h = d;
	},
	17400: (e, t, n) => {
		var r = n(99374), i = 1 / 0;
		e.exports = function(e) {
			return e ? (e = r(e)) === i || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0;
		};
	},
	18530: (e, t, n) => {
		"use strict";
		n.d(t, { I: () => s });
		var r = n(74668);
		const i = [
			"read",
			"resolveKeyframes",
			"update",
			"preRender",
			"render",
			"postRender"
		], o = 40;
		function s(e, t) {
			let n = !1, s = !0;
			const a = {
				delta: 0,
				timestamp: 0,
				isProcessing: !1
			}, l = () => n = !0, c = i.reduce(((e, t) => (e[t] = function(e) {
				let t = new Set(), n = new Set(), r = !1, i = !1;
				const o = new WeakSet();
				let s = {
					delta: 0,
					timestamp: 0,
					isProcessing: !1
				};
				function a(t) {
					o.has(t) && (l.schedule(t), e()), t(s);
				}
				const l = {
					schedule: (e, i = !1, s = !1) => {
						const a = s && r ? t : n;
						return i && o.add(e), a.has(e) || a.add(e), e;
					},
					cancel: (e) => {
						n.delete(e), o.delete(e);
					},
					process: (e) => {
						s = e, r ? i = !0 : (r = !0, [t, n] = [n, t], t.forEach(a), t.clear(), r = !1, i && (i = !1, l.process(e)));
					}
				};
				return l;
			}(l), e)), {}), { read: u, resolveKeyframes: d, update: h, preRender: p, render: m, postRender: f } = c, g = () => {
				const i = r.W.useManualTiming ? a.timestamp : performance.now();
				n = !1, a.delta = s ? 1e3 / 60 : Math.max(Math.min(i - a.timestamp, o), 1), a.timestamp = i, a.isProcessing = !0, u.process(a), d.process(a), h.process(a), p.process(a), m.process(a), f.process(a), a.isProcessing = !1, n && t && (s = !1, e(g));
			};
			return {
				schedule: i.reduce(((t, r) => {
					const i = c[r];
					return t[r] = (t, r = !1, o = !1) => (n || (n = !0, s = !0, a.isProcessing || e(g)), i.schedule(t, r, o)), t;
				}), {}),
				cancel: (e) => {
					for (let t = 0; t < i.length; t++) c[i[t]].cancel(e);
				},
				state: a,
				steps: c
			};
		}
	},
	18813: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(96540), i = n(20982), o = n(66188);
		function s() {
			return s = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, s.apply(null, arguments);
		}
		function a(e) {
			return r.createElement(i.g, s({}, e, {
				flip: "horizontal",
				icon: o.KKr
			}));
		}
	},
	19441: (e, t, n) => {
		"use strict";
		n.d(t, { G: () => i });
		var r = n(61786);
		function i(e) {
			return new r.A({
				...e,
				openOnLeftClick: !0,
				openOnRightClick: !1
			});
		}
	},
	19662: (e, t, n) => {
		"use strict";
		n.d(t, { e: () => R });
		var r = n(96540), i = n(38267), o = n(5556), s = n.n(o), a = n(41558), l = n(63774), c = n(43874);
		const u = {
			className: s().string,
			onChange: s().func,
			value: s().bool,
			title: s().string.isRequired,
			tooltip: s().string,
			description: s().string,
			showBorder: s().bool,
			disabled: s().bool,
			toggleHeight: s().number,
			toggleWidth: s().number,
			smallToggleHeight: s().number,
			smallToggleWidth: s().number,
			smallToggleBorderRadius: s().number,
			tooltipColor: s().string,
			toggleColor: s().string,
			descriptionIcon: s().string,
			headerIcon: s().string,
			statusIcon: s().string,
			statusIconLabel: s().string
		}, d = i.Ay.div.withConfig({
			displayName: "WidgetHeader__Container",
			componentId: "sc-1t5hpt4-0"
		})(["display:grid;align-items:center;grid-template-rows:auto auto;border-bottom:", ";"], (({ showBorder: e, theme: t }) => !1 === e ? "none" : `2px solid ${t.colors.SECONDARY_TROUT_40}`)), h = i.Ay.div.withConfig({
			displayName: "WidgetHeader__HeaderContainer",
			componentId: "sc-1t5hpt4-1"
		})(["display:grid;align-items:center;grid-template-columns:auto auto auto 1fr auto auto;grid-template-areas:'toggle title icon tooltip statusIcon statusIconLabel';"]), p = i.Ay.div.withConfig({
			displayName: "WidgetHeader__NoToggle",
			componentId: "sc-1t5hpt4-2"
		})(["grid-area:toggle;"]), m = (0, i.Ay)(l.a5).withConfig({
			displayName: "WidgetHeader__StyledQuestionMarkTooltip",
			componentId: "sc-1t5hpt4-3"
		})(["margin-left:8px;margin-bottom:15px;background-color:", ";"], (({ tooltipColor: e, theme: t }) => e ?? t.colors.SECONDARY_TROUT_40)), f = (0, i.Ay)(l.XI).withConfig({
			displayName: "WidgetHeader__StyledTooltip",
			componentId: "sc-1t5hpt4-4"
		})(["grid-area:tooltip;color:", ";max-width:250px;text-align:left;text-justify:inter-word;"], (({ theme: e }) => e.colors.GREY_PRIMARY_90)), g = i.Ay.label.withConfig({
			displayName: "WidgetHeader__Title",
			componentId: "sc-1t5hpt4-5"
		})([
			"grid-area:title;",
			" text-transform:uppercase;",
			" margin-bottom:15px;"
		], c.hS, ((e) => e.disabled ? "color: " + e.theme.colors.GREY_PRIMARY_50 + ";" : "")), y = i.Ay.img.withConfig({
			displayName: "WidgetHeader__HeaderIcon",
			componentId: "sc-1t5hpt4-6"
		})(["grid-area:icon;margin:-15px 0px 0px 8px;"]), v = i.Ay.img.withConfig({
			displayName: "WidgetHeader__StatusIcon",
			componentId: "sc-1t5hpt4-7"
		})(["grid-area:statusIcon;margin:-15px 0px 0px 8px;"]), b = i.Ay.label.withConfig({
			displayName: "WidgetHeader__StatusIconLabel",
			componentId: "sc-1t5hpt4-8"
		})([
			"grid-area:statusIconLabel;",
			" margin-left:8px;margin-bottom:15px;color:",
			";"
		], c.hS, (({ theme: e }) => e.colors.SUPPORT_RED_100)), x = i.Ay.div.withConfig({
			displayName: "WidgetHeader__DescriptionContainer",
			componentId: "sc-1t5hpt4-9"
		})(["display:grid;align-items:center;grid-template-columns:auto 1fr;grid-template-areas:'icon description';"]), C = i.Ay.img.withConfig({
			displayName: "WidgetHeader__DescriptionIcon",
			componentId: "sc-1t5hpt4-10"
		})(["grid-area:icon;padding-right:10px;"]), w = i.Ay.div.withConfig({
			displayName: "WidgetHeader__Description",
			componentId: "sc-1t5hpt4-11"
		})([
			"grid-area:description;",
			" ",
			" ",
			""
		], c.xK, ((e) => e.disabled ? "color: " + e.theme.colors.GREY_PRIMARY_50 + ";" : ""), ((e) => void 0 === e.descriptionIcon ? "margin-bottom: 15px;" : "margin-bottom: 0px;")), A = (0, i.Ay)(a.C0).withConfig({
			displayName: "WidgetHeader__StyledToggle",
			componentId: "sc-1t5hpt4-12"
		})([
			"grid-area:toggle;&&&{appearance:none;outline:none;display:flex;align-items:center;margin:1px;padding:1px;border-radius:60px;box-sizing:border-box;overflow:hidden;width:",
			"px;height:",
			"px;min-width:36px;background-color:",
			";margin-right:10px;margin-bottom:15px;&:before{width:",
			"px;height:",
			"px;top:2px;border-radius:",
			"px;}&:checked{background:unset;background-color:",
			";border-color:",
			";-webkit-filter:unset;filter:unset;}}"
		], ((e) => e.toggleWidth ?? 36), ((e) => e.toggleHeight ?? 20), ((e) => e.toggleColor ?? "rgb(0, 0, 0)"), ((e) => e.smallToggleWidth ?? 16), ((e) => e.smallToggleHeight ?? 16), ((e) => e.smallToggleBorderRadius ?? 8), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100)), E = (e) => {
			const { onChange: t, value: n, title: i, tooltip: o, description: s, showBorder: a, disabled: l, toggleWidth: c, toggleHeight: u, smallToggleWidth: E, smallToggleHeight: R, smallToggleBorderRadius: T, tooltipColor: M, toggleColor: P, descriptionIcon: _, headerIcon: S, className: k, statusIcon: I, statusIconLabel: D } = e;
			return r.createElement(d, {
				"data-test-id": "widget-header",
				showBorder: a,
				className: k
			}, r.createElement(h, null, ((e, t, n, i, o, s, a, l, c) => null != e && null != t ? r.createElement(A, {
				checked: e,
				onChange: t,
				disabled: n,
				toggleHeight: o,
				toggleWidth: i,
				smallToggleWidth: s,
				smallToggleHeight: a,
				smallToggleBorderRadius: l,
				toggleColor: c
			}) : r.createElement(p, null))(n, t, l, c, u, E, R, T, P), r.createElement(g, { disabled: l }, i), S && r.createElement(y, { src: S }), o && r.createElement(m, {
				tooltip: r.createElement(f, null, o),
				showOn: "hover",
				tooltipColor: M
			}), I && r.createElement(v, { src: I }), D && r.createElement(b, null, " ", D, " ")), r.createElement(x, null, _ && r.createElement(C, { src: _ }), s && r.createElement(w, {
				descriptionIcon: _,
				disabled: l
			}, s)));
		};
		E.propTypes = u;
		const R = E;
	},
	19797: (e, t, n) => {
		"use strict";
		e.exports = n.p + "9a02885fec0f8810443c.png";
	},
	21052: (e, t, n) => {
		"use strict";
		n.d(t, {
			Ay: () => g,
			C: () => m,
			D_: () => u,
			Gu: () => f
		});
		var r = n(52016), i = n(83320), o = n(8981), s = n(49770), a = n(19279), l = n(70414), c = [0, 1];
		function u(e) {
			return e;
		}
		function d(e, t) {
			return (t -= e = +e) ? function(n) {
				return (n - e) / t;
			} : (0, a.A)(isNaN(t) ? NaN : .5);
		}
		function h(e, t, n) {
			var r = e[0], i = e[1], o = t[0], s = t[1];
			return i < r ? (r = d(i, r), o = n(s, o)) : (r = d(r, i), o = n(o, s)), function(e) {
				return o(r(e));
			};
		}
		function p(e, t, n) {
			var i = Math.min(e.length, t.length) - 1, o = new Array(i), s = new Array(i), a = -1;
			for (e[i] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++a < i;) o[a] = d(e[a], e[a + 1]), s[a] = n(t[a], t[a + 1]);
			return function(t) {
				var n = (0, r.Ay)(e, t, 1, i) - 1;
				return s[n](o[n](t));
			};
		}
		function m(e, t) {
			return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
		}
		function f() {
			var e, t, n, r, a, d, m = c, f = c, g = i.A, y = u;
			function v() {
				var e, t, n, i = Math.min(m.length, f.length);
				return y !== u && (e = m[0], t = m[i - 1], e > t && (n = e, e = t, t = n), y = function(n) {
					return Math.max(e, Math.min(t, n));
				}), r = i > 2 ? p : h, a = d = null, b;
			}
			function b(t) {
				return null == t || isNaN(t = +t) ? n : (a || (a = r(m.map(e), f, g)))(e(y(t)));
			}
			return b.invert = function(n) {
				return y(t((d || (d = r(f, m.map(e), o.A)))(n)));
			}, b.domain = function(e) {
				return arguments.length ? (m = Array.from(e, l.A), v()) : m.slice();
			}, b.range = function(e) {
				return arguments.length ? (f = Array.from(e), v()) : f.slice();
			}, b.rangeRound = function(e) {
				return f = Array.from(e), g = s.A, v();
			}, b.clamp = function(e) {
				return arguments.length ? (y = !!e || u, v()) : y !== u;
			}, b.interpolate = function(e) {
				return arguments.length ? (g = e, v()) : g;
			}, b.unknown = function(e) {
				return arguments.length ? (n = e, b) : n;
			}, function(n, r) {
				return e = n, t = r, v();
			};
		}
		function g() {
			return f()(u, u);
		}
	},
	21721: (e, t, n) => {
		"use strict";
		n.d(t, {
			A: () => g,
			g: () => f
		});
		var r = n(6946), i = n(1631), o = n(48662), s = n(8206), a = n(21052), l = n(99065);
		function c(e) {
			return Math.log(e);
		}
		function u(e) {
			return Math.exp(e);
		}
		function d(e) {
			return -Math.log(-e);
		}
		function h(e) {
			return -Math.exp(-e);
		}
		function p(e) {
			return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
		}
		function m(e) {
			return (t, n) => -e(-t, n);
		}
		function f(e) {
			const t = e(c, u), n = t.domain;
			let a, l, f = 10;
			function g() {
				return a = function(e) {
					return e === Math.E ? Math.log : 10 === e && Math.log10 || 2 === e && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
				}(f), l = function(e) {
					return 10 === e ? p : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
				}(f), n()[0] < 0 ? (a = m(a), l = m(l), e(d, h)) : e(c, u), t;
			}
			return t.base = function(e) {
				return arguments.length ? (f = +e, g()) : f;
			}, t.domain = function(e) {
				return arguments.length ? (n(e), g()) : n();
			}, t.ticks = (e) => {
				const t = n();
				let i = t[0], o = t[t.length - 1];
				const s = o < i;
				s && ([i, o] = [o, i]);
				let c, u, d = a(i), h = a(o);
				const p = null == e ? 10 : +e;
				let m = [];
				if (!(f % 1) && h - d < p) {
					if (d = Math.floor(d), h = Math.ceil(h), i > 0) {
						for (; d <= h; ++d) for (c = 1; c < f; ++c) if (u = d < 0 ? c / l(-d) : c * l(d), !(u < i)) {
							if (u > o) break;
							m.push(u);
						}
					} else for (; d <= h; ++d) for (c = f - 1; c >= 1; --c) if (u = d > 0 ? c / l(-d) : c * l(d), !(u < i)) {
						if (u > o) break;
						m.push(u);
					}
					2 * m.length < p && (m = (0, r.Ay)(i, o, p));
				} else m = (0, r.Ay)(d, h, Math.min(h - d, p)).map(l);
				return s ? m.reverse() : m;
			}, t.tickFormat = (e, n) => {
				if (null == e && (e = 10), null == n && (n = 10 === f ? "s" : ","), "function" != typeof n && (f % 1 || null != (n = (0, i.A)(n)).precision || (n.trim = !0), n = (0, o.GP)(n)), e === 1 / 0) return n;
				const r = Math.max(1, f * e / t.ticks().length);
				return (e) => {
					let t = e / l(Math.round(a(e)));
					return t * f < f - .5 && (t *= f), t <= r ? n(e) : "";
				};
			}, t.nice = () => n((0, s.A)(n(), {
				floor: (e) => l(Math.floor(a(e))),
				ceil: (e) => l(Math.ceil(a(e)))
			})), t;
		}
		function g() {
			const e = f((0, a.Gu)()).domain([1, 10]);
			return e.copy = () => (0, a.C)(e, g()).base(e.base()), l.C.apply(e, arguments), e;
		}
	},
	22730: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => g });
		var r = n(96540), i = n(54533), o = n(21362), s = n(26739), a = n(39241), l = n(13202), c = n(39407), u = n(96148), d = n(1908);
		function h(e) {
			return (0, d.Ay)("MuiListSubheader", e);
		}
		(0, u.A)("MuiListSubheader", [
			"root",
			"colorPrimary",
			"colorInherit",
			"gutters",
			"inset",
			"sticky"
		]);
		var p = n(74848);
		const m = (0, s.Ay)("li", {
			name: "MuiListSubheader",
			slot: "Root",
			overridesResolver: (e, t) => {
				const { ownerState: n } = e;
				return [
					t.root,
					"default" !== n.color && t[`color${(0, c.A)(n.color)}`],
					!n.disableGutters && t.gutters,
					n.inset && t.inset,
					!n.disableSticky && t.sticky
				];
			}
		})((0, a.A)((({ theme: e }) => ({
			boxSizing: "border-box",
			lineHeight: "48px",
			listStyle: "none",
			color: (e.vars || e).palette.text.secondary,
			fontFamily: e.typography.fontFamily,
			fontWeight: e.typography.fontWeightMedium,
			fontSize: e.typography.pxToRem(14),
			variants: [
				{
					props: { color: "primary" },
					style: { color: (e.vars || e).palette.primary.main }
				},
				{
					props: { color: "inherit" },
					style: { color: "inherit" }
				},
				{
					props: ({ ownerState: e }) => !e.disableGutters,
					style: {
						paddingLeft: 16,
						paddingRight: 16
					}
				},
				{
					props: ({ ownerState: e }) => e.inset,
					style: { paddingLeft: 72 }
				},
				{
					props: ({ ownerState: e }) => !e.disableSticky,
					style: {
						position: "sticky",
						top: 0,
						zIndex: 1,
						backgroundColor: (e.vars || e).palette.background.paper
					}
				}
			]
		})))), f = r.forwardRef((function(e, t) {
			const n = (0, l.b)({
				props: e,
				name: "MuiListSubheader"
			}), { className: r, color: s = "default", component: a = "li", disableGutters: u = !1, disableSticky: d = !1, inset: f = !1, ...g } = n, y = {
				...n,
				color: s,
				component: a,
				disableGutters: u,
				disableSticky: d,
				inset: f
			}, v = ((e) => {
				const { classes: t, color: n, disableGutters: r, inset: i, disableSticky: s } = e, a = { root: [
					"root",
					"default" !== n && `color${(0, c.A)(n)}`,
					!r && "gutters",
					i && "inset",
					!s && "sticky"
				] };
				return (0, o.A)(a, h, t);
			})(y);
			return (0, p.jsx)(m, {
				as: a,
				className: (0, i.A)(v.root, r),
				ref: t,
				ownerState: y,
				...g
			});
		}));
		f && (f.muiSkipListHighlight = !0);
		const g = f;
	},
	22736: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }), "CloseOutlined");
	},
	23181: (e, t, n) => {
		var r = n(85508)();
		e.exports = r;
	},
	24536: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => m });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a);
		function c() {
			return c = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, c.apply(null, arguments);
		}
		const u = s.Ay.div.withConfig({
			displayName: "CPITab__Tab",
			componentId: "sc-1hh30na-0"
		})(["display:flex;flex-direction:column;justify-content:center;align-items:center;width:73px;height:40px;border-top-left-radius:4px;border-top-right-radius:4px;background-color:#141414;color:#666666;margin:0 2px;&:hover{cursor:pointer;}&.active{background-color:#373737;color:#cccccc;}"]), d = s.Ay.span.withConfig({
			displayName: "CPITab__Title",
			componentId: "sc-1hh30na-1"
		})(["text-transform:uppercase;"]), h = s.Ay.span.withConfig({
			displayName: "CPITab__Value",
			componentId: "sc-1hh30na-2"
		})(["font-weight:bolder;"]), p = {
			active: o().bool,
			title: o().string.isRequired,
			description: o().string.isRequired
		};
		function m(e) {
			const t = l()({ active: e.active });
			return r.createElement(u, c({}, e, { className: t }), r.createElement(d, null, e.title), r.createElement(h, null, e.description));
		}
		m.propTypes = p;
	},
	25128: (e, t, n) => {
		"use strict";
		n.d(t, { E: () => i });
		var r = n(96540);
		const i = n(75907).B ? r.useLayoutEffect : r.useEffect;
	},
	25297: (e, t, n) => {
		"use strict";
		e.exports = n.p + "3f64e1daac8ccc783349.png";
	},
	27042: (e, t, n) => {
		"use strict";
		function r(e) {
			if ("undefined" == typeof Proxy) return e;
			const t = new Map();
			return new Proxy(((...t) => e(...t)), { get: (n, r) => "create" === r ? e : (t.has(r) || t.set(r, e(r)), t.get(r)) });
		}
		function i(e) {
			return null !== e && "object" == typeof e && "function" == typeof e.start;
		}
		n.d(t, { P: () => Ms });
		const o = (e) => Array.isArray(e);
		function s(e, t) {
			if (!Array.isArray(t)) return !1;
			const n = t.length;
			if (n !== e.length) return !1;
			for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
			return !0;
		}
		function a(e) {
			return "string" == typeof e || Array.isArray(e);
		}
		function l(e) {
			const t = [{}, {}];
			return null == e || e.values.forEach(((e, n) => {
				t[0][n] = e.get(), t[1][n] = e.getVelocity();
			})), t;
		}
		function c(e, t, n, r) {
			if ("function" == typeof t) {
				const [i, o] = l(r);
				t = t(void 0 !== n ? n : e.custom, i, o);
			}
			if ("string" == typeof t && (t = e.variants && e.variants[t]), "function" == typeof t) {
				const [i, o] = l(r);
				t = t(void 0 !== n ? n : e.custom, i, o);
			}
			return t;
		}
		function u(e, t, n) {
			const r = e.getProps();
			return c(r, t, void 0 !== n ? n : r.custom, e);
		}
		const d = [
			"animate",
			"whileInView",
			"whileFocus",
			"whileHover",
			"whileTap",
			"whileDrag",
			"exit"
		], h = ["initial", ...d];
		function p(e) {
			let t;
			return () => (void 0 === t && (t = e()), t);
		}
		const m = p((() => void 0 !== window.ScrollTimeline));
		class f {
			constructor(e) {
				this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
			}
			get finished() {
				return Promise.all(this.animations.map(((e) => "finished" in e ? e.finished : e)));
			}
			getAll(e) {
				return this.animations[0][e];
			}
			setAll(e, t) {
				for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
			}
			attachTimeline(e, t) {
				const n = this.animations.map(((n) => m() && n.attachTimeline ? n.attachTimeline(e) : "function" == typeof t ? t(n) : void 0));
				return () => {
					n.forEach(((e, t) => {
						e && e(), this.animations[t].stop();
					}));
				};
			}
			get time() {
				return this.getAll("time");
			}
			set time(e) {
				this.setAll("time", e);
			}
			get speed() {
				return this.getAll("speed");
			}
			set speed(e) {
				this.setAll("speed", e);
			}
			get startTime() {
				return this.getAll("startTime");
			}
			get duration() {
				let e = 0;
				for (let t = 0; t < this.animations.length; t++) e = Math.max(e, this.animations[t].duration);
				return e;
			}
			runAll(e) {
				this.animations.forEach(((t) => t[e]()));
			}
			flatten() {
				this.runAll("flatten");
			}
			play() {
				this.runAll("play");
			}
			pause() {
				this.runAll("pause");
			}
			cancel() {
				this.runAll("cancel");
			}
			complete() {
				this.runAll("complete");
			}
		}
		class g extends f {
			then(e, t) {
				return Promise.all(this.animations).then(e).catch(t);
			}
		}
		function y(e, t) {
			return e ? e[t] || e.default || e : void 0;
		}
		const v = 2e4;
		function b(e) {
			let t = 0, n = e.next(t);
			for (; !n.done && t < v;) t += 50, n = e.next(t);
			return t >= v ? 1 / 0 : t;
		}
		function x(e) {
			return "function" == typeof e;
		}
		function C(e, t) {
			e.timeline = t, e.onfinish = null;
		}
		const w = (e) => Array.isArray(e) && "number" == typeof e[0], A = { linearEasing: void 0 };
		function E(e, t) {
			const n = p(e);
			return () => {
				var e;
				return null !== (e = A[t]) && void 0 !== e ? e : n();
			};
		}
		const R = E((() => {
			try {
				document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
			} catch (e) {
				return !1;
			}
			return !0;
		}), "linearEasing"), T = (e, t, n) => {
			const r = t - e;
			return 0 === r ? 1 : (n - e) / r;
		}, M = (e, t, n = 10) => {
			let r = "";
			const i = Math.max(Math.round(t / n), 2);
			for (let t = 0; t < i; t++) r += e(T(0, i - 1, t)) + ", ";
			return `linear(${r.substring(0, r.length - 2)})`;
		};
		function P(e) {
			return Boolean("function" == typeof e && R() || !e || "string" == typeof e && (e in S || R()) || w(e) || Array.isArray(e) && e.every(P));
		}
		const _ = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, S = {
			linear: "linear",
			ease: "ease",
			easeIn: "ease-in",
			easeOut: "ease-out",
			easeInOut: "ease-in-out",
			circIn: _([
				0,
				.65,
				.55,
				1
			]),
			circOut: _([
				.55,
				0,
				1,
				.45
			]),
			backIn: _([
				.31,
				.01,
				.66,
				-.59
			]),
			backOut: _([
				.33,
				1.53,
				.69,
				.99
			])
		};
		function k(e, t) {
			return e ? "function" == typeof e && R() ? M(e, t) : w(e) ? _(e) : Array.isArray(e) ? e.map(((e) => k(e, t) || S.easeOut)) : S[e] : void 0;
		}
		const I = {
			x: !1,
			y: !1
		};
		function D() {
			return I.x || I.y;
		}
		function N(e, t) {
			const n = function(e) {
				if (e instanceof Element) return [e];
				if ("string" == typeof e) {
					let t = document;
					const n = t.querySelectorAll(e);
					return n ? Array.from(n) : [];
				}
				return Array.from(e);
			}(e), r = new AbortController();
			return [
				n,
				{
					passive: !0,
					...t,
					signal: r.signal
				},
				() => r.abort()
			];
		}
		function O(e) {
			return (t) => {
				"touch" === t.pointerType || D() || e(t);
			};
		}
		const L = (e, t) => !!t && (e === t || L(e, t.parentElement)), V = (e) => "mouse" === e.pointerType ? "number" != typeof e.button || e.button <= 0 : !1 !== e.isPrimary, Y = new Set([
			"BUTTON",
			"INPUT",
			"SELECT",
			"TEXTAREA",
			"A"
		]), F = new WeakSet();
		function j(e) {
			return (t) => {
				"Enter" === t.key && e(t);
			};
		}
		function B(e, t) {
			e.dispatchEvent(new PointerEvent("pointer" + t, {
				isPrimary: !0,
				bubbles: !0
			}));
		}
		function U(e) {
			return V(e) && !D();
		}
		const q = (e) => 1e3 * e, H = (e) => e / 1e3;
		var W = n(41533);
		const G = [
			"transformPerspective",
			"x",
			"y",
			"z",
			"translateX",
			"translateY",
			"translateZ",
			"scale",
			"scaleX",
			"scaleY",
			"rotate",
			"rotateX",
			"rotateY",
			"rotateZ",
			"skew",
			"skewX",
			"skewY"
		], z = new Set(G), $ = new Set([
			"width",
			"height",
			"top",
			"left",
			"right",
			"bottom",
			...G
		]);
		var K = n(74668), X = n(10104);
		let Z;
		function Q() {
			Z = void 0;
		}
		const J = {
			now: () => (void 0 === Z && J.set(X.uv.isProcessing || K.W.useManualTiming ? X.uv.timestamp : performance.now()), Z),
			set: (e) => {
				Z = e, queueMicrotask(Q);
			}
		};
		function ee(e, t) {
			-1 === e.indexOf(t) && e.push(t);
		}
		function te(e, t) {
			const n = e.indexOf(t);
			n > -1 && e.splice(n, 1);
		}
		class ne {
			constructor() {
				this.subscriptions = [];
			}
			add(e) {
				return ee(this.subscriptions, e), () => te(this.subscriptions, e);
			}
			notify(e, t, n) {
				const r = this.subscriptions.length;
				if (r) if (1 === r) this.subscriptions[0](e, t, n);
				else for (let i = 0; i < r; i++) {
					const r = this.subscriptions[i];
					r && r(e, t, n);
				}
			}
			getSize() {
				return this.subscriptions.length;
			}
			clear() {
				this.subscriptions.length = 0;
			}
		}
		function re(e, t) {
			return t ? e * (1e3 / t) : 0;
		}
		const ie = { current: void 0 };
		class oe {
			constructor(e, t = {}) {
				this.version = "11.18.2", this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e, t = !0) => {
					const n = J.now();
					this.updatedAt !== n && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), t && this.events.renderRequest && this.events.renderRequest.notify(this.current);
				}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
			}
			setCurrent(e) {
				var t;
				this.current = e, this.updatedAt = J.now(), null === this.canTrackVelocity && void 0 !== e && (this.canTrackVelocity = (t = this.current, !isNaN(parseFloat(t))));
			}
			setPrevFrameValue(e = this.current) {
				this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
			}
			onChange(e) {
				return this.on("change", e);
			}
			on(e, t) {
				this.events[e] || (this.events[e] = new ne());
				const n = this.events[e].add(t);
				return "change" === e ? () => {
					n(), X.Gt.read((() => {
						this.events.change.getSize() || this.stop();
					}));
				} : n;
			}
			clearListeners() {
				for (const e in this.events) this.events[e].clear();
			}
			attach(e, t) {
				this.passiveEffect = e, this.stopPassiveEffect = t;
			}
			set(e, t = !0) {
				t && this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e, t);
			}
			setWithVelocity(e, t, n) {
				this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
			}
			jump(e, t = !0) {
				this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
			}
			get() {
				return ie.current && ie.current.push(this), this.current;
			}
			getPrevious() {
				return this.prev;
			}
			getVelocity() {
				const e = J.now();
				if (!this.canTrackVelocity || void 0 === this.prevFrameValue || e - this.updatedAt > 30) return 0;
				const t = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
				return re(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
			}
			start(e) {
				return this.stop(), new Promise(((t) => {
					this.hasAnimated = !0, this.animation = e(t), this.events.animationStart && this.events.animationStart.notify();
				})).then((() => {
					this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
				}));
			}
			stop() {
				this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
			}
			isAnimating() {
				return !!this.animation;
			}
			clearAnimation() {
				delete this.animation;
			}
			destroy() {
				this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
			}
		}
		function se(e, t) {
			return new oe(e, t);
		}
		function ae(e, t, n) {
			e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, se(n));
		}
		const le = (e) => Boolean(e && e.getVelocity);
		function ce(e, t) {
			const n = e.getValue("willChange");
			if (r = n, Boolean(le(r) && r.add)) return n.add(t);
			var r;
		}
		const ue = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), de = "data-" + ue("framerAppearId");
		function he(e) {
			return e.props[de];
		}
		const pe = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e;
		function me(e, t, n, r) {
			if (e === t && n === r) return W.l;
			return (i) => 0 === i || 1 === i ? i : pe(function(e, t, n, r, i) {
				let o, s, a = 0;
				do {
					s = t + (n - t) / 2, o = pe(s, r, i) - e, o > 0 ? n = s : t = s;
				} while (Math.abs(o) > 1e-7 && ++a < 12);
				return s;
			}(i, 0, 1, e, n), t, r);
		}
		const fe = (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ge = (e) => (t) => 1 - e(1 - t), ye = me(.33, 1.53, .69, .99), ve = ge(ye), be = fe(ve), xe = (e) => (e *= 2) < 1 ? .5 * ve(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))), Ce = (e) => 1 - Math.sin(Math.acos(e)), we = ge(Ce), Ae = fe(Ce), Ee = (e) => /^0[^.\s]+$/u.test(e), Re = (e, t, n) => n > t ? t : n < e ? e : n, Te = {
			test: (e) => "number" == typeof e,
			parse: parseFloat,
			transform: (e) => e
		}, Me = {
			...Te,
			transform: (e) => Re(0, 1, e)
		}, Pe = {
			...Te,
			default: 1
		}, _e = (e) => Math.round(1e5 * e) / 1e5, Se = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu, ke = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Ie = (e, t) => (n) => Boolean("string" == typeof n && ke.test(n) && n.startsWith(e) || t && !function(e) {
			return null == e;
		}(n) && Object.prototype.hasOwnProperty.call(n, t)), De = (e, t, n) => (r) => {
			if ("string" != typeof r) return r;
			const [i, o, s, a] = r.match(Se);
			return {
				[e]: parseFloat(i),
				[t]: parseFloat(o),
				[n]: parseFloat(s),
				alpha: void 0 !== a ? parseFloat(a) : 1
			};
		}, Ne = {
			...Te,
			transform: (e) => Math.round(((e) => Re(0, 255, e))(e))
		}, Oe = {
			test: Ie("rgb", "red"),
			parse: De("red", "green", "blue"),
			transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Ne.transform(e) + ", " + Ne.transform(t) + ", " + Ne.transform(n) + ", " + _e(Me.transform(r)) + ")"
		}, Le = {
			test: Ie("#"),
			parse: function(e) {
				let t = "", n = "", r = "", i = "";
				return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
					red: parseInt(t, 16),
					green: parseInt(n, 16),
					blue: parseInt(r, 16),
					alpha: i ? parseInt(i, 16) / 255 : 1
				};
			},
			transform: Oe.transform
		}, Ve = (e) => ({
			test: (t) => "string" == typeof t && t.endsWith(e) && 1 === t.split(" ").length,
			parse: parseFloat,
			transform: (t) => `${t}${e}`
		}), Ye = Ve("deg"), Fe = Ve("%"), je = Ve("px"), Be = Ve("vh"), Ue = Ve("vw"), qe = {
			...Fe,
			parse: (e) => Fe.parse(e) / 100,
			transform: (e) => Fe.transform(100 * e)
		}, He = {
			test: Ie("hsl", "hue"),
			parse: De("hue", "saturation", "lightness"),
			transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + Fe.transform(_e(t)) + ", " + Fe.transform(_e(n)) + ", " + _e(Me.transform(r)) + ")"
		}, We = {
			test: (e) => Oe.test(e) || Le.test(e) || He.test(e),
			parse: (e) => Oe.test(e) ? Oe.parse(e) : He.test(e) ? He.parse(e) : Le.parse(e),
			transform: (e) => "string" == typeof e ? e : e.hasOwnProperty("red") ? Oe.transform(e) : He.transform(e)
		}, Ge = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, ze = "number", $e = "color", Ke = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
		function Xe(e) {
			const t = e.toString(), n = [], r = {
				color: [],
				number: [],
				var: []
			}, i = [];
			let o = 0;
			const s = t.replace(Ke, ((e) => (We.test(e) ? (r.color.push(o), i.push($e), n.push(We.parse(e))) : e.startsWith("var(") ? (r.var.push(o), i.push("var"), n.push(e)) : (r.number.push(o), i.push(ze), n.push(parseFloat(e))), ++o, "${}"))).split("${}");
			return {
				values: n,
				split: s,
				indexes: r,
				types: i
			};
		}
		function Ze(e) {
			return Xe(e).values;
		}
		function Qe(e) {
			const { split: t, types: n } = Xe(e), r = t.length;
			return (e) => {
				let i = "";
				for (let o = 0; o < r; o++) if (i += t[o], void 0 !== e[o]) {
					const t = n[o];
					i += t === ze ? _e(e[o]) : t === $e ? We.transform(e[o]) : e[o];
				}
				return i;
			};
		}
		const Je = (e) => "number" == typeof e ? 0 : e, et = {
			test: function(e) {
				var t, n;
				return isNaN(e) && "string" == typeof e && ((null === (t = e.match(Se)) || void 0 === t ? void 0 : t.length) || 0) + ((null === (n = e.match(Ge)) || void 0 === n ? void 0 : n.length) || 0) > 0;
			},
			parse: Ze,
			createTransformer: Qe,
			getAnimatableNone: function(e) {
				const t = Ze(e);
				return Qe(e)(t.map(Je));
			}
		}, tt = new Set([
			"brightness",
			"contrast",
			"saturate",
			"opacity"
		]);
		function nt(e) {
			const [t, n] = e.slice(0, -1).split("(");
			if ("drop-shadow" === t) return e;
			const [r] = n.match(Se) || [];
			if (!r) return e;
			const i = n.replace(r, "");
			let o = tt.has(t) ? 1 : 0;
			return r !== n && (o *= 100), t + "(" + o + i + ")";
		}
		const rt = /\b([a-z-]*)\(.*?\)/gu, it = {
			...et,
			getAnimatableNone: (e) => {
				const t = e.match(rt);
				return t ? t.map(nt).join(" ") : e;
			}
		}, ot = {
			borderWidth: je,
			borderTopWidth: je,
			borderRightWidth: je,
			borderBottomWidth: je,
			borderLeftWidth: je,
			borderRadius: je,
			radius: je,
			borderTopLeftRadius: je,
			borderTopRightRadius: je,
			borderBottomRightRadius: je,
			borderBottomLeftRadius: je,
			width: je,
			maxWidth: je,
			height: je,
			maxHeight: je,
			top: je,
			right: je,
			bottom: je,
			left: je,
			padding: je,
			paddingTop: je,
			paddingRight: je,
			paddingBottom: je,
			paddingLeft: je,
			margin: je,
			marginTop: je,
			marginRight: je,
			marginBottom: je,
			marginLeft: je,
			backgroundPositionX: je,
			backgroundPositionY: je
		}, st = {
			rotate: Ye,
			rotateX: Ye,
			rotateY: Ye,
			rotateZ: Ye,
			scale: Pe,
			scaleX: Pe,
			scaleY: Pe,
			scaleZ: Pe,
			skew: Ye,
			skewX: Ye,
			skewY: Ye,
			distance: je,
			translateX: je,
			translateY: je,
			translateZ: je,
			x: je,
			y: je,
			z: je,
			perspective: je,
			transformPerspective: je,
			opacity: Me,
			originX: qe,
			originY: qe,
			originZ: je
		}, at = {
			...Te,
			transform: Math.round
		}, lt = {
			...ot,
			...st,
			zIndex: at,
			size: je,
			fillOpacity: Me,
			strokeOpacity: Me,
			numOctaves: at
		}, ct = {
			...lt,
			color: We,
			backgroundColor: We,
			outlineColor: We,
			fill: We,
			stroke: We,
			borderColor: We,
			borderTopColor: We,
			borderRightColor: We,
			borderBottomColor: We,
			borderLeftColor: We,
			filter: it,
			WebkitFilter: it
		}, ut = (e) => ct[e];
		function dt(e, t) {
			let n = ut(e);
			return n !== it && (n = et), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
		}
		const ht = new Set([
			"auto",
			"none",
			"0"
		]), pt = (e) => e === Te || e === je, mt = (e, t) => parseFloat(e.split(", ")[t]), ft = (e, t) => (n, { transform: r }) => {
			if ("none" === r || !r) return 0;
			const i = r.match(/^matrix3d\((.+)\)$/u);
			if (i) return mt(i[1], t);
			{
				const t = r.match(/^matrix\((.+)\)$/u);
				return t ? mt(t[1], e) : 0;
			}
		}, gt = new Set([
			"x",
			"y",
			"z"
		]), yt = G.filter(((e) => !gt.has(e))), vt = {
			width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
			height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
			top: (e, { top: t }) => parseFloat(t),
			left: (e, { left: t }) => parseFloat(t),
			bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
			right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
			x: ft(4, 13),
			y: ft(5, 14)
		};
		vt.translateX = vt.x, vt.translateY = vt.y;
		const bt = new Set();
		let xt = !1, Ct = !1;
		function wt() {
			if (Ct) {
				const e = Array.from(bt).filter(((e) => e.needsMeasurement)), t = new Set(e.map(((e) => e.element))), n = new Map();
				t.forEach(((e) => {
					const t = function(e) {
						const t = [];
						return yt.forEach(((n) => {
							const r = e.getValue(n);
							void 0 !== r && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
						})), t;
					}(e);
					t.length && (n.set(e, t), e.render());
				})), e.forEach(((e) => e.measureInitialState())), t.forEach(((e) => {
					e.render();
					const t = n.get(e);
					t && t.forEach((([t, n]) => {
						var r;
						null === (r = e.getValue(t)) || void 0 === r || r.set(n);
					}));
				})), e.forEach(((e) => e.measureEndState())), e.forEach(((e) => {
					void 0 !== e.suspendedScrollY && window.scrollTo(0, e.suspendedScrollY);
				}));
			}
			Ct = !1, xt = !1, bt.forEach(((e) => e.complete())), bt.clear();
		}
		function At() {
			bt.forEach(((e) => {
				e.readKeyframes(), e.needsMeasurement && (Ct = !0);
			}));
		}
		class Et {
			constructor(e, t, n, r, i, o = !1) {
				this.isComplete = !1, this.isAsync = !1, this.needsMeasurement = !1, this.isScheduled = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = o;
			}
			scheduleResolve() {
				this.isScheduled = !0, this.isAsync ? (bt.add(this), xt || (xt = !0, X.Gt.read(At), X.Gt.resolveKeyframes(wt))) : (this.readKeyframes(), this.complete());
			}
			readKeyframes() {
				const { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
				for (let i = 0; i < e.length; i++) if (null === e[i]) if (0 === i) {
					const i = null == r ? void 0 : r.get(), o = e[e.length - 1];
					if (void 0 !== i) e[0] = i;
					else if (n && t) {
						const r = n.readValue(t, o);
						null != r && (e[0] = r);
					}
					void 0 === e[0] && (e[0] = o), r && void 0 === i && r.set(e[0]);
				} else e[i] = e[i - 1];
			}
			setFinalKeyframe() {}
			measureInitialState() {}
			renderEndStyles() {}
			measureEndState() {}
			complete() {
				this.isComplete = !0, this.onComplete(this.unresolvedKeyframes, this.finalKeyframe), bt.delete(this);
			}
			cancel() {
				this.isComplete || (this.isScheduled = !1, bt.delete(this));
			}
			resume() {
				this.isComplete || this.scheduleResolve();
			}
		}
		let Rt = W.l, Tt = W.l;
		const Mt = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Pt = (e) => (t) => "string" == typeof t && t.startsWith(e), _t = Pt("--"), St = Pt("var(--"), kt = (e) => !!St(e) && It.test(e.split("/*")[0].trim()), It = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Dt = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
		function Nt(e, t, n = 1) {
			Tt(n <= 4, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
			const [r, i] = function(e) {
				const t = Dt.exec(e);
				if (!t) return [,];
				const [, n, r, i] = t;
				return [`--${null != n ? n : r}`, i];
			}(e);
			if (!r) return;
			const o = window.getComputedStyle(t).getPropertyValue(r);
			if (o) {
				const e = o.trim();
				return Mt(e) ? parseFloat(e) : e;
			}
			return kt(i) ? Nt(i, t, n + 1) : i;
		}
		const Ot = (e) => (t) => t.test(e), Lt = [
			Te,
			je,
			Fe,
			Ye,
			Ue,
			Be,
			{
				test: (e) => "auto" === e,
				parse: (e) => e
			}
		], Vt = (e) => Lt.find(Ot(e));
		class Yt extends Et {
			constructor(e, t, n, r, i) {
				super(e, t, n, r, i, !0);
			}
			readKeyframes() {
				const { unresolvedKeyframes: e, element: t, name: n } = this;
				if (!t || !t.current) return;
				super.readKeyframes();
				for (let n = 0; n < e.length; n++) {
					let r = e[n];
					if ("string" == typeof r && (r = r.trim(), kt(r))) {
						const i = Nt(r, t.current);
						void 0 !== i && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
					}
				}
				if (this.resolveNoneKeyframes(), !$.has(n) || 2 !== e.length) return;
				const [r, i] = e, o = Vt(r), s = Vt(i);
				if (o !== s) if (pt(o) && pt(s)) for (let t = 0; t < e.length; t++) {
					const n = e[t];
					"string" == typeof n && (e[t] = parseFloat(n));
				}
				else this.needsMeasurement = !0;
			}
			resolveNoneKeyframes() {
				const { unresolvedKeyframes: e, name: t } = this, n = [];
				for (let t = 0; t < e.length; t++) ("number" == typeof (r = e[t]) ? 0 === r : null === r || "none" === r || "0" === r || Ee(r)) && n.push(t);
				var r;
				n.length && function(e, t, n) {
					let r, i = 0;
					for (; i < e.length && !r;) {
						const t = e[i];
						"string" == typeof t && !ht.has(t) && Xe(t).values.length && (r = e[i]), i++;
					}
					if (r && n) for (const i of t) e[i] = dt(n, r);
				}(e, n, t);
			}
			measureInitialState() {
				const { element: e, unresolvedKeyframes: t, name: n } = this;
				if (!e || !e.current) return;
				"height" === n && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = vt[n](e.measureViewportBox(), window.getComputedStyle(e.current)), t[0] = this.measuredOrigin;
				const r = t[t.length - 1];
				void 0 !== r && e.getValue(n, r).jump(r, !1);
			}
			measureEndState() {
				var e;
				const { element: t, name: n, unresolvedKeyframes: r } = this;
				if (!t || !t.current) return;
				const i = t.getValue(n);
				i && i.jump(this.measuredOrigin, !1);
				const o = r.length - 1, s = r[o];
				r[o] = vt[n](t.measureViewportBox(), window.getComputedStyle(t.current)), null !== s && void 0 === this.finalKeyframe && (this.finalKeyframe = s), (null === (e = this.removedTransforms) || void 0 === e ? void 0 : e.length) && this.removedTransforms.forEach((([e, n]) => {
					t.getValue(e).set(n);
				})), this.resolveNoneKeyframes();
			}
		}
		const Ft = (e, t) => !("zIndex" === t || "number" != typeof e && !Array.isArray(e) && ("string" != typeof e || !et.test(e) && "0" !== e || e.startsWith("url(")));
		function jt(e, t, n, r) {
			const i = e[0];
			if (null === i) return !1;
			if ("display" === t || "visibility" === t) return !0;
			const o = e[e.length - 1], s = Ft(i, t), a = Ft(o, t);
			return Rt(s === a, `You are trying to animate ${t} from "${i}" to "${o}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${o} via the \`style\` property.`), !(!s || !a) && (function(e) {
				const t = e[0];
				if (1 === e.length) return !0;
				for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
			}(e) || ("spring" === n || x(n)) && r);
		}
		const Bt = (e) => null !== e;
		function Ut(e, { repeat: t, repeatType: n = "loop" }, r) {
			const i = e.filter(Bt), o = t && "loop" !== n && t % 2 == 1 ? 0 : i.length - 1;
			return o && void 0 !== r ? r : i[o];
		}
		class qt {
			constructor({ autoplay: e = !0, delay: t = 0, type: n = "keyframes", repeat: r = 0, repeatDelay: i = 0, repeatType: o = "loop", ...s }) {
				this.isStopped = !1, this.hasAttemptedResolve = !1, this.createdAt = J.now(), this.options = {
					autoplay: e,
					delay: t,
					type: n,
					repeat: r,
					repeatDelay: i,
					repeatType: o,
					...s
				}, this.updateFinishedPromise();
			}
			calcStartTime() {
				return this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt;
			}
			get resolved() {
				return this._resolved || this.hasAttemptedResolve || (At(), wt()), this._resolved;
			}
			onKeyframesResolved(e, t) {
				this.resolvedAt = J.now(), this.hasAttemptedResolve = !0;
				const { name: n, type: r, velocity: i, delay: o, onComplete: s, onUpdate: a, isGenerator: l } = this.options;
				if (!l && !jt(e, n, r, i)) {
					if (!o) return a && a(Ut(e, this.options, t)), s && s(), void this.resolveFinishedPromise();
					this.options.duration = 0;
				}
				const c = this.initPlayback(e, t);
				!1 !== c && (this._resolved = {
					keyframes: e,
					finalKeyframe: t,
					...c
				}, this.onPostResolved());
			}
			onPostResolved() {}
			then(e, t) {
				return this.currentFinishedPromise.then(e, t);
			}
			flatten() {
				this.options.type = "keyframes", this.options.ease = "linear";
			}
			updateFinishedPromise() {
				this.currentFinishedPromise = new Promise(((e) => {
					this.resolveFinishedPromise = e;
				}));
			}
		}
		const Ht = (e, t, n) => e + (t - e) * n;
		function Wt(e, t, n) {
			return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + 6 * (t - e) * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
		}
		function Gt(e, t) {
			return (n) => n > 0 ? t : e;
		}
		const zt = (e, t, n) => {
			const r = e * e, i = n * (t * t - r) + r;
			return i < 0 ? 0 : Math.sqrt(i);
		}, $t = [
			Le,
			Oe,
			He
		];
		function Kt(e) {
			const t = (n = e, $t.find(((e) => e.test(n))));
			var n;
			if (Rt(Boolean(t), `'${e}' is not an animatable color. Use the equivalent color code instead.`), !Boolean(t)) return !1;
			let r = t.parse(e);
			return t === He && (r = function({ hue: e, saturation: t, lightness: n, alpha: r }) {
				e /= 360, n /= 100;
				let i = 0, o = 0, s = 0;
				if (t /= 100) {
					const r = n < .5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
					i = Wt(a, r, e + 1 / 3), o = Wt(a, r, e), s = Wt(a, r, e - 1 / 3);
				} else i = o = s = n;
				return {
					red: Math.round(255 * i),
					green: Math.round(255 * o),
					blue: Math.round(255 * s),
					alpha: r
				};
			}(r)), r;
		}
		const Xt = (e, t) => {
			const n = Kt(e), r = Kt(t);
			if (!n || !r) return Gt(e, t);
			const i = { ...n };
			return (e) => (i.red = zt(n.red, r.red, e), i.green = zt(n.green, r.green, e), i.blue = zt(n.blue, r.blue, e), i.alpha = Ht(n.alpha, r.alpha, e), Oe.transform(i));
		}, Zt = (e, t) => (n) => t(e(n)), Qt = (...e) => e.reduce(Zt), Jt = new Set(["none", "hidden"]);
		function en(e, t) {
			return (n) => Ht(e, t, n);
		}
		function tn(e) {
			return "number" == typeof e ? en : "string" == typeof e ? kt(e) ? Gt : We.test(e) ? Xt : on : Array.isArray(e) ? nn : "object" == typeof e ? We.test(e) ? Xt : rn : Gt;
		}
		function nn(e, t) {
			const n = [...e], r = n.length, i = e.map(((e, n) => tn(e)(e, t[n])));
			return (e) => {
				for (let t = 0; t < r; t++) n[t] = i[t](e);
				return n;
			};
		}
		function rn(e, t) {
			const n = {
				...e,
				...t
			}, r = {};
			for (const i in n) void 0 !== e[i] && void 0 !== t[i] && (r[i] = tn(e[i])(e[i], t[i]));
			return (e) => {
				for (const t in r) n[t] = r[t](e);
				return n;
			};
		}
		const on = (e, t) => {
			const n = et.createTransformer(t), r = Xe(e), i = Xe(t);
			return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Jt.has(e) && !i.values.length || Jt.has(t) && !r.values.length ? function(e, t) {
				return Jt.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
			}(e, t) : Qt(nn(function(e, t) {
				var n;
				const r = [], i = {
					color: 0,
					var: 0,
					number: 0
				};
				for (let o = 0; o < t.values.length; o++) {
					const s = t.types[o], a = e.indexes[s][i[s]], l = null !== (n = e.values[a]) && void 0 !== n ? n : 0;
					r[o] = l, i[s]++;
				}
				return r;
			}(r, i), i.values), n) : (Rt(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), Gt(e, t));
		};
		function sn(e, t, n) {
			return "number" == typeof e && "number" == typeof t && "number" == typeof n ? Ht(e, t, n) : tn(e)(e, t);
		}
		function an(e, t, n) {
			const r = Math.max(t - 5, 0);
			return re(n - e(r), t - r);
		}
		const ln = .01, cn = 2, un = .005, dn = .5;
		const hn = 12;
		function pn(e, t) {
			return e * Math.sqrt(1 - t * t);
		}
		const mn = ["duration", "bounce"], fn = [
			"stiffness",
			"damping",
			"mass"
		];
		function gn(e, t) {
			return t.some(((t) => void 0 !== e[t]));
		}
		function yn(e = .3, t = .3) {
			const n = "object" != typeof e ? {
				visualDuration: e,
				keyframes: [0, 1],
				bounce: t
			} : e;
			let { restSpeed: r, restDelta: i } = n;
			const o = n.keyframes[0], s = n.keyframes[n.keyframes.length - 1], a = {
				done: !1,
				value: o
			}, { stiffness: l, damping: c, mass: u, duration: d, velocity: h, isResolvedFromDuration: p } = function(e) {
				let t = {
					velocity: 0,
					stiffness: 100,
					damping: 10,
					mass: 1,
					isResolvedFromDuration: !1,
					...e
				};
				if (!gn(e, fn) && gn(e, mn)) if (e.visualDuration) {
					const n = e.visualDuration, r = 2 * Math.PI / (1.2 * n), i = r * r, o = 2 * Re(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
					t = {
						...t,
						mass: 1,
						stiffness: i,
						damping: o
					};
				} else {
					const n = function({ duration: e = 800, bounce: t = .3, velocity: n = 0, mass: r = 1 }) {
						let i, o;
						Rt(e <= q(10), "Spring duration must be 10 seconds or less");
						let s = 1 - t;
						s = Re(.05, 1, s), e = Re(.01, 10, H(e)), s < 1 ? (i = (t) => {
							const r = t * s, i = r * e;
							return .001 - (r - n) / pn(t, s) * Math.exp(-i);
						}, o = (t) => {
							const r = t * s * e, o = r * n + n, a = Math.pow(s, 2) * Math.pow(t, 2) * e, l = Math.exp(-r), c = pn(Math.pow(t, 2), s);
							return (.001 - i(t) > 0 ? -1 : 1) * ((o - a) * l) / c;
						}) : (i = (t) => Math.exp(-t * e) * ((t - n) * e + 1) - .001, o = (t) => Math.exp(-t * e) * (e * e * (n - t)));
						const a = function(e, t, n) {
							let r = n;
							for (let n = 1; n < hn; n++) r -= e(r) / t(r);
							return r;
						}(i, o, 5 / e);
						if (e = q(e), isNaN(a)) return {
							stiffness: 100,
							damping: 10,
							duration: e
						};
						{
							const t = Math.pow(a, 2) * r;
							return {
								stiffness: t,
								damping: 2 * s * Math.sqrt(r * t),
								duration: e
							};
						}
					}(e);
					t = {
						...t,
						...n,
						mass: 1
					}, t.isResolvedFromDuration = !0;
				}
				return t;
			}({
				...n,
				velocity: -H(n.velocity || 0)
			}), m = h || 0, f = c / (2 * Math.sqrt(l * u)), g = s - o, y = H(Math.sqrt(l / u)), x = Math.abs(g) < 5;
			let C;
			if (r || (r = x ? ln : cn), i || (i = x ? un : dn), f < 1) {
				const e = pn(y, f);
				C = (t) => {
					const n = Math.exp(-f * y * t);
					return s - n * ((m + f * y * g) / e * Math.sin(e * t) + g * Math.cos(e * t));
				};
			} else if (1 === f) C = (e) => s - Math.exp(-y * e) * (g + (m + y * g) * e);
			else {
				const e = y * Math.sqrt(f * f - 1);
				C = (t) => {
					const n = Math.exp(-f * y * t), r = Math.min(e * t, 300);
					return s - n * ((m + f * y * g) * Math.sinh(r) + e * g * Math.cosh(r)) / e;
				};
			}
			const w = {
				calculatedDuration: p && d || null,
				next: (e) => {
					const t = C(e);
					if (p) a.done = e >= d;
					else {
						let n = 0;
						f < 1 && (n = 0 === e ? q(m) : an(C, e, t));
						const o = Math.abs(n) <= r, l = Math.abs(s - t) <= i;
						a.done = o && l;
					}
					return a.value = a.done ? s : t, a;
				},
				toString: () => {
					const e = Math.min(b(w), v), t = M(((t) => w.next(e * t).value), e, 30);
					return e + "ms " + t;
				}
			};
			return w;
		}
		function vn({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: o = 500, modifyTarget: s, min: a, max: l, restDelta: c = .5, restSpeed: u }) {
			const d = e[0], h = {
				done: !1,
				value: d
			}, p = (e) => void 0 === a ? l : void 0 === l || Math.abs(a - e) < Math.abs(l - e) ? a : l;
			let m = n * t;
			const f = d + m, g = void 0 === s ? f : s(f);
			g !== f && (m = g - d);
			const y = (e) => -m * Math.exp(-e / r), v = (e) => g + y(e), b = (e) => {
				const t = y(e), n = v(e);
				h.done = Math.abs(t) <= c, h.value = h.done ? g : n;
			};
			let x, C;
			const w = (e) => {
				var t;
				t = h.value, (void 0 !== a && t < a || void 0 !== l && t > l) && (x = e, C = yn({
					keyframes: [h.value, p(h.value)],
					velocity: an(v, e, h.value),
					damping: i,
					stiffness: o,
					restDelta: c,
					restSpeed: u
				}));
			};
			return w(0), {
				calculatedDuration: null,
				next: (e) => {
					let t = !1;
					return C || void 0 !== x || (t = !0, b(e), w(e)), void 0 !== x && e >= x ? C.next(e - x) : (!t && b(e), h);
				}
			};
		}
		const bn = me(.42, 0, 1, 1), xn = me(0, 0, .58, 1), Cn = me(.42, 0, .58, 1), wn = {
			linear: W.l,
			easeIn: bn,
			easeInOut: Cn,
			easeOut: xn,
			circIn: Ce,
			circInOut: Ae,
			circOut: we,
			backIn: ve,
			backInOut: be,
			backOut: ye,
			anticipate: xe
		}, An = (e) => {
			if (w(e)) {
				Tt(4 === e.length, "Cubic bezier arrays must contain four numerical values.");
				const [t, n, r, i] = e;
				return me(t, n, r, i);
			}
			return "string" == typeof e ? (Tt(void 0 !== wn[e], `Invalid easing type '${e}'`), wn[e]) : e;
		};
		function En({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
			const i = ((e) => Array.isArray(e) && "number" != typeof e[0])(r) ? r.map(An) : An(r), o = {
				done: !1,
				value: t[0]
			}, s = function(e, t) {
				return e.map(((e) => e * t));
			}(n && n.length === t.length ? n : function(e) {
				const t = [0];
				return function(e, t) {
					const n = e[e.length - 1];
					for (let r = 1; r <= t; r++) {
						const i = T(0, t, r);
						e.push(Ht(n, 1, i));
					}
				}(t, e.length - 1), t;
			}(t), e), a = function(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
				const o = e.length;
				if (Tt(o === t.length, "Both input and output ranges must be the same length"), 1 === o) return () => t[0];
				if (2 === o && t[0] === t[1]) return () => t[1];
				const s = e[0] === e[1];
				e[0] > e[o - 1] && (e = [...e].reverse(), t = [...t].reverse());
				const a = function(e, t, n) {
					const r = [], i = n || sn, o = e.length - 1;
					for (let n = 0; n < o; n++) {
						let o = i(e[n], e[n + 1]);
						if (t) {
							const e = Array.isArray(t) ? t[n] || W.l : t;
							o = Qt(e, o);
						}
						r.push(o);
					}
					return r;
				}(t, r, i), l = a.length, c = (n) => {
					if (s && n < e[0]) return t[0];
					let r = 0;
					if (l > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
					const i = T(e[r], e[r + 1], n);
					return a[r](i);
				};
				return n ? (t) => c(Re(e[0], e[o - 1], t)) : c;
			}(s, t, { ease: Array.isArray(i) ? i : (l = t, c = i, l.map((() => c || Cn)).splice(0, l.length - 1)) });
			var l, c;
			return {
				calculatedDuration: e,
				next: (t) => (o.value = a(t), o.done = t >= e, o)
			};
		}
		const Rn = (e) => {
			const t = ({ timestamp: t }) => e(t);
			return {
				start: () => X.Gt.update(t, !0),
				stop: () => (0, X.WG)(t),
				now: () => X.uv.isProcessing ? X.uv.timestamp : J.now()
			};
		}, Tn = {
			decay: vn,
			inertia: vn,
			tween: En,
			keyframes: En,
			spring: yn
		}, Mn = (e) => e / 100;
		class Pn extends qt {
			constructor(e) {
				super(e), this.holdTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.startTime = null, this.state = "idle", this.stop = () => {
					if (this.resolver.cancel(), this.isStopped = !0, "idle" === this.state) return;
					this.teardown();
					const { onStop: e } = this.options;
					e && e();
				};
				const { name: t, motionValue: n, element: r, keyframes: i } = this.options, o = (null == r ? void 0 : r.KeyframeResolver) || Et;
				this.resolver = new o(i, ((e, t) => this.onKeyframesResolved(e, t)), t, n, r), this.resolver.scheduleResolve();
			}
			flatten() {
				super.flatten(), this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes));
			}
			initPlayback(e) {
				const { type: t = "keyframes", repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: o = 0 } = this.options, s = x(t) ? t : Tn[t] || En;
				let a, l;
				s !== En && "number" != typeof e[0] && (a = Qt(Mn, sn(e[0], e[1])), e = [0, 100]);
				const c = s({
					...this.options,
					keyframes: e
				});
				"mirror" === i && (l = s({
					...this.options,
					keyframes: [...e].reverse(),
					velocity: -o
				})), null === c.calculatedDuration && (c.calculatedDuration = b(c));
				const { calculatedDuration: u } = c, d = u + r;
				return {
					generator: c,
					mirroredGenerator: l,
					mapPercentToKeyframes: a,
					calculatedDuration: u,
					resolvedDuration: d,
					totalDuration: d * (n + 1) - r
				};
			}
			onPostResolved() {
				const { autoplay: e = !0 } = this.options;
				this.play(), "paused" !== this.pendingPlayState && e ? this.state = this.pendingPlayState : this.pause();
			}
			tick(e, t = !1) {
				const { resolved: n } = this;
				if (!n) {
					const { keyframes: e } = this.options;
					return {
						done: !0,
						value: e[e.length - 1]
					};
				}
				const { finalKeyframe: r, generator: i, mirroredGenerator: o, mapPercentToKeyframes: s, keyframes: a, calculatedDuration: l, totalDuration: c, resolvedDuration: u } = n;
				if (null === this.startTime) return i.next(0);
				const { delay: d, repeat: h, repeatType: p, repeatDelay: m, onUpdate: f } = this.options;
				this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - c / this.speed, this.startTime)), t ? this.currentTime = e : null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = Math.round(e - this.startTime) * this.speed;
				const g = this.currentTime - d * (this.speed >= 0 ? 1 : -1), y = this.speed >= 0 ? g < 0 : g > c;
				this.currentTime = Math.max(g, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = c);
				let v = this.currentTime, b = i;
				if (h) {
					const e = Math.min(this.currentTime, c) / u;
					let t = Math.floor(e), n = e % 1;
					!n && e >= 1 && (n = 1), 1 === n && t--, t = Math.min(t, h + 1), Boolean(t % 2) && ("reverse" === p ? (n = 1 - n, m && (n -= m / u)) : "mirror" === p && (b = o)), v = Re(0, 1, n) * u;
				}
				const x = y ? {
					done: !1,
					value: a[0]
				} : b.next(v);
				s && (x.value = s(x.value));
				let { done: C } = x;
				y || null === l || (C = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
				const w = null === this.holdTime && ("finished" === this.state || "running" === this.state && C);
				return w && void 0 !== r && (x.value = Ut(a, this.options, r)), f && f(x.value), w && this.finish(), x;
			}
			get duration() {
				const { resolved: e } = this;
				return e ? H(e.calculatedDuration) : 0;
			}
			get time() {
				return H(this.currentTime);
			}
			set time(e) {
				e = q(e), this.currentTime = e, null !== this.holdTime || 0 === this.speed ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.speed);
			}
			get speed() {
				return this.playbackSpeed;
			}
			set speed(e) {
				const t = this.playbackSpeed !== e;
				this.playbackSpeed = e, t && (this.time = H(this.currentTime));
			}
			play() {
				if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) return void (this.pendingPlayState = "running");
				if (this.isStopped) return;
				const { driver: e = Rn, onPlay: t, startTime: n } = this.options;
				this.driver || (this.driver = e(((e) => this.tick(e)))), t && t();
				const r = this.driver.now();
				null !== this.holdTime ? this.startTime = r - this.holdTime : this.startTime ? "finished" === this.state && (this.startTime = r) : this.startTime = null != n ? n : this.calcStartTime(), "finished" === this.state && this.updateFinishedPromise(), this.cancelTime = this.startTime, this.holdTime = null, this.state = "running", this.driver.start();
			}
			pause() {
				var e;
				this._resolved ? (this.state = "paused", this.holdTime = null !== (e = this.currentTime) && void 0 !== e ? e : 0) : this.pendingPlayState = "paused";
			}
			complete() {
				"running" !== this.state && this.play(), this.pendingPlayState = this.state = "finished", this.holdTime = null;
			}
			finish() {
				this.teardown(), this.state = "finished";
				const { onComplete: e } = this.options;
				e && e();
			}
			cancel() {
				null !== this.cancelTime && this.tick(this.cancelTime), this.teardown(), this.updateFinishedPromise();
			}
			teardown() {
				this.state = "idle", this.stopDriver(), this.resolveFinishedPromise(), this.updateFinishedPromise(), this.startTime = this.cancelTime = null, this.resolver.cancel();
			}
			stopDriver() {
				this.driver && (this.driver.stop(), this.driver = void 0);
			}
			sample(e) {
				return this.startTime = 0, this.tick(e, !0);
			}
		}
		const _n = new Set([
			"opacity",
			"clipPath",
			"filter",
			"transform"
		]), Sn = p((() => Object.hasOwnProperty.call(Element.prototype, "animate"))), kn = {
			anticipate: xe,
			backInOut: be,
			circInOut: Ae
		};
		class In extends qt {
			constructor(e) {
				super(e);
				const { name: t, motionValue: n, element: r, keyframes: i } = this.options;
				this.resolver = new Yt(i, ((e, t) => this.onKeyframesResolved(e, t)), t, n, r), this.resolver.scheduleResolve();
			}
			initPlayback(e, t) {
				let { duration: n = 300, times: r, ease: i, type: o, motionValue: s, name: a, startTime: l } = this.options;
				if (!s.owner || !s.owner.current) return !1;
				var c;
				if ("string" == typeof i && R() && i in kn && (i = kn[i]), x((c = this.options).type) || "spring" === c.type || !P(c.ease)) {
					const { onComplete: t, onUpdate: s, motionValue: a, element: l, ...c } = this.options, u = function(e, t) {
						const n = new Pn({
							...t,
							keyframes: e,
							repeat: 0,
							delay: 0,
							isGenerator: !0
						});
						let r = {
							done: !1,
							value: e[0]
						};
						const i = [];
						let o = 0;
						for (; !r.done && o < 2e4;) r = n.sample(o), i.push(r.value), o += 10;
						return {
							times: void 0,
							keyframes: i,
							duration: o - 10,
							ease: "linear"
						};
					}(e, c);
					1 === (e = u.keyframes).length && (e[1] = e[0]), n = u.duration, r = u.times, i = u.ease, o = "keyframes";
				}
				const u = function(e, t, n, { delay: r = 0, duration: i = 300, repeat: o = 0, repeatType: s = "loop", ease: a = "easeInOut", times: l } = {}) {
					const c = { [t]: n };
					l && (c.offset = l);
					const u = k(a, i);
					return Array.isArray(u) && (c.easing = u), e.animate(c, {
						delay: r,
						duration: i,
						easing: Array.isArray(u) ? "linear" : u,
						fill: "both",
						iterations: o + 1,
						direction: "reverse" === s ? "alternate" : "normal"
					});
				}(s.owner.current, a, e, {
					...this.options,
					duration: n,
					times: r,
					ease: i
				});
				return u.startTime = null != l ? l : this.calcStartTime(), this.pendingTimeline ? (C(u, this.pendingTimeline), this.pendingTimeline = void 0) : u.onfinish = () => {
					const { onComplete: n } = this.options;
					s.set(Ut(e, this.options, t)), n && n(), this.cancel(), this.resolveFinishedPromise();
				}, {
					animation: u,
					duration: n,
					times: r,
					type: o,
					ease: i,
					keyframes: e
				};
			}
			get duration() {
				const { resolved: e } = this;
				if (!e) return 0;
				const { duration: t } = e;
				return H(t);
			}
			get time() {
				const { resolved: e } = this;
				if (!e) return 0;
				const { animation: t } = e;
				return H(t.currentTime || 0);
			}
			set time(e) {
				const { resolved: t } = this;
				if (!t) return;
				const { animation: n } = t;
				n.currentTime = q(e);
			}
			get speed() {
				const { resolved: e } = this;
				if (!e) return 1;
				const { animation: t } = e;
				return t.playbackRate;
			}
			set speed(e) {
				const { resolved: t } = this;
				if (!t) return;
				const { animation: n } = t;
				n.playbackRate = e;
			}
			get state() {
				const { resolved: e } = this;
				if (!e) return "idle";
				const { animation: t } = e;
				return t.playState;
			}
			get startTime() {
				const { resolved: e } = this;
				if (!e) return null;
				const { animation: t } = e;
				return t.startTime;
			}
			attachTimeline(e) {
				if (this._resolved) {
					const { resolved: t } = this;
					if (!t) return W.l;
					const { animation: n } = t;
					C(n, e);
				} else this.pendingTimeline = e;
				return W.l;
			}
			play() {
				if (this.isStopped) return;
				const { resolved: e } = this;
				if (!e) return;
				const { animation: t } = e;
				"finished" === t.playState && this.updateFinishedPromise(), t.play();
			}
			pause() {
				const { resolved: e } = this;
				if (!e) return;
				const { animation: t } = e;
				t.pause();
			}
			stop() {
				if (this.resolver.cancel(), this.isStopped = !0, "idle" === this.state) return;
				this.resolveFinishedPromise(), this.updateFinishedPromise();
				const { resolved: e } = this;
				if (!e) return;
				const { animation: t, keyframes: n, duration: r, type: i, ease: o, times: s } = e;
				if ("idle" === t.playState || "finished" === t.playState) return;
				if (this.time) {
					const { motionValue: e, onUpdate: t, onComplete: a, element: l, ...c } = this.options, u = new Pn({
						...c,
						keyframes: n,
						duration: r,
						type: i,
						ease: o,
						times: s,
						isGenerator: !0
					}), d = q(this.time);
					e.setWithVelocity(u.sample(d - 10).value, u.sample(d).value, 10);
				}
				const { onStop: a } = this.options;
				a && a(), this.cancel();
			}
			complete() {
				const { resolved: e } = this;
				e && e.animation.finish();
			}
			cancel() {
				const { resolved: e } = this;
				e && e.animation.cancel();
			}
			static supports(e) {
				const { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: o, type: s } = e;
				if (!(t && t.owner && t.owner.current instanceof HTMLElement)) return !1;
				const { onUpdate: a, transformTemplate: l } = t.owner.getProps();
				return Sn() && n && _n.has(n) && !a && !l && !r && "mirror" !== i && 0 !== o && "inertia" !== s;
			}
		}
		const Dn = {
			type: "spring",
			stiffness: 500,
			damping: 25,
			restSpeed: 10
		}, Nn = {
			type: "keyframes",
			duration: .8
		}, On = {
			type: "keyframes",
			ease: [
				.25,
				.1,
				.35,
				1
			],
			duration: .3
		}, Ln = (e, { keyframes: t }) => t.length > 2 ? Nn : z.has(e) ? e.startsWith("scale") ? {
			type: "spring",
			stiffness: 550,
			damping: 0 === t[1] ? 2 * Math.sqrt(550) : 30,
			restSpeed: 10
		} : Dn : On, Vn = (e, t, n, r = {}, i, o) => (s) => {
			const a = y(r, e) || {}, l = a.delay || r.delay || 0;
			let { elapsed: c = 0 } = r;
			c -= q(l);
			let u = {
				keyframes: Array.isArray(n) ? n : [null, n],
				ease: "easeOut",
				velocity: t.getVelocity(),
				...a,
				delay: -c,
				onUpdate: (e) => {
					t.set(e), a.onUpdate && a.onUpdate(e);
				},
				onComplete: () => {
					s(), a.onComplete && a.onComplete();
				},
				name: e,
				motionValue: t,
				element: o ? void 0 : i
			};
			(function({ when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: o, repeatType: s, repeatDelay: a, from: l, elapsed: c, ...u }) {
				return !!Object.keys(u).length;
			})(a) || (u = {
				...u,
				...Ln(e, u)
			}), u.duration && (u.duration = q(u.duration)), u.repeatDelay && (u.repeatDelay = q(u.repeatDelay)), void 0 !== u.from && (u.keyframes[0] = u.from);
			let d = !1;
			if ((!1 === u.type || 0 === u.duration && !u.repeatDelay) && (u.duration = 0, 0 === u.delay && (d = !0)), K.W.skipAnimations && (d = !0, u.duration = 0, u.delay = 0), d && !o && void 0 !== t.get()) {
				const e = Ut(u.keyframes, a);
				if (void 0 !== e) return X.Gt.update((() => {
					u.onUpdate(e), u.onComplete();
				})), new g([]);
			}
			return !o && In.supports(u) ? new In(u) : new Pn(u);
		};
		function Yn({ protectedKeys: e, needsAnimating: t }, n) {
			const r = e.hasOwnProperty(n) && !0 !== t[n];
			return t[n] = !1, r;
		}
		function Fn(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
			var s;
			let { transition: a = e.getDefaultTransition(), transitionEnd: l, ...c } = t;
			r && (a = r);
			const d = [], h = i && e.animationState && e.animationState.getState()[i];
			for (const t in c) {
				const r = e.getValue(t, null !== (s = e.latestValues[t]) && void 0 !== s ? s : null), i = c[t];
				if (void 0 === i || h && Yn(h, t)) continue;
				const o = {
					delay: n,
					...y(a || {}, t)
				};
				let l = !1;
				if (window.MotionHandoffAnimation) {
					const n = he(e);
					if (n) {
						const e = window.MotionHandoffAnimation(n, t, X.Gt);
						null !== e && (o.startTime = e, l = !0);
					}
				}
				ce(e, t), r.start(Vn(t, r, i, e.shouldReduceMotion && $.has(t) ? { type: !1 } : o, e, l));
				const u = r.animation;
				u && d.push(u);
			}
			return l && Promise.all(d).then((() => {
				X.Gt.update((() => {
					l && function(e, t) {
						const n = u(e, t);
						let { transitionEnd: r = {}, transition: i = {}, ...s } = n || {};
						s = {
							...s,
							...r
						};
						for (const t in s) ae(e, t, (a = s[t], o(a) ? a[a.length - 1] || 0 : a));
						var a;
					}(e, l);
				}));
			})), d;
		}
		function jn(e, t, n = {}) {
			var r;
			const i = u(e, t, "exit" === n.type ? null === (r = e.presenceContext) || void 0 === r ? void 0 : r.custom : void 0);
			let { transition: o = e.getDefaultTransition() || {} } = i || {};
			n.transitionOverride && (o = n.transitionOverride);
			const s = i ? () => Promise.all(Fn(e, i, n)) : () => Promise.resolve(), a = e.variantChildren && e.variantChildren.size ? (r = 0) => {
				const { delayChildren: i = 0, staggerChildren: s, staggerDirection: a } = o;
				return function(e, t, n = 0, r = 0, i = 1, o) {
					const s = [], a = (e.variantChildren.size - 1) * r, l = 1 === i ? (e = 0) => e * r : (e = 0) => a - e * r;
					return Array.from(e.variantChildren).sort(Bn).forEach(((e, r) => {
						e.notify("AnimationStart", t), s.push(jn(e, t, {
							...o,
							delay: n + l(r)
						}).then((() => e.notify("AnimationComplete", t))));
					})), Promise.all(s);
				}(e, t, i + r, s, a, n);
			} : () => Promise.resolve(), { when: l } = o;
			if (l) {
				const [e, t] = "beforeChildren" === l ? [s, a] : [a, s];
				return e().then((() => t()));
			}
			return Promise.all([s(), a(n.delay)]);
		}
		function Bn(e, t) {
			return e.sortNodePosition(t);
		}
		const Un = h.length;
		function qn(e) {
			if (!e) return;
			if (!e.isControllingVariants) {
				const t = e.parent && qn(e.parent) || {};
				return void 0 !== e.props.initial && (t.initial = e.props.initial), t;
			}
			const t = {};
			for (let n = 0; n < Un; n++) {
				const r = h[n], i = e.props[r];
				(a(i) || !1 === i) && (t[r] = i);
			}
			return t;
		}
		const Hn = [...d].reverse(), Wn = d.length;
		function Gn(e) {
			let t = function(e) {
				return (t) => Promise.all(t.map((({ animation: t, options: n }) => function(e, t, n = {}) {
					let r;
					if (e.notify("AnimationStart", t), Array.isArray(t)) {
						const i = t.map(((t) => jn(e, t, n)));
						r = Promise.all(i);
					} else if ("string" == typeof t) r = jn(e, t, n);
					else {
						const i = "function" == typeof t ? u(e, t, n.custom) : t;
						r = Promise.all(Fn(e, i, n));
					}
					return r.then((() => {
						e.notify("AnimationComplete", t);
					}));
				}(e, t, n))));
			}(e), n = $n(), r = !0;
			const l = (t) => (n, r) => {
				var i;
				const o = u(e, r, "exit" === t ? null === (i = e.presenceContext) || void 0 === i ? void 0 : i.custom : void 0);
				if (o) {
					const { transition: e, transitionEnd: t, ...r } = o;
					n = {
						...n,
						...r,
						...t
					};
				}
				return n;
			};
			function c(c) {
				const { props: u } = e, d = qn(e.parent) || {}, h = [], p = new Set();
				let m = {}, f = 1 / 0;
				for (let t = 0; t < Wn; t++) {
					const v = Hn[t], b = n[v], x = void 0 !== u[v] ? u[v] : d[v], C = a(x), w = v === c ? b.isActive : null;
					!1 === w && (f = t);
					let A = x === d[v] && x !== u[v] && C;
					if (A && r && e.manuallyAnimateOnMount && (A = !1), b.protectedKeys = { ...m }, !b.isActive && null === w || !x && !b.prevProp || i(x) || "boolean" == typeof x) continue;
					const E = (g = b.prevProp, "string" == typeof (y = x) ? y !== g : !!Array.isArray(y) && !s(y, g));
					let R = E || v === c && b.isActive && !A && C || t > f && C, T = !1;
					const M = Array.isArray(x) ? x : [x];
					let P = M.reduce(l(v), {});
					!1 === w && (P = {});
					const { prevResolvedValues: _ = {} } = b, S = {
						..._,
						...P
					}, k = (t) => {
						R = !0, p.has(t) && (T = !0, p.delete(t)), b.needsAnimating[t] = !0;
						const n = e.getValue(t);
						n && (n.liveStyle = !1);
					};
					for (const e in S) {
						const t = P[e], n = _[e];
						if (m.hasOwnProperty(e)) continue;
						let r = !1;
						r = o(t) && o(n) ? !s(t, n) : t !== n, r ? null != t ? k(e) : p.add(e) : void 0 !== t && p.has(e) ? k(e) : b.protectedKeys[e] = !0;
					}
					b.prevProp = x, b.prevResolvedValues = P, b.isActive && (m = {
						...m,
						...P
					}), r && e.blockInitialAnimation && (R = !1), R && (!A || !E || T) && h.push(...M.map(((e) => ({
						animation: e,
						options: { type: v }
					}))));
				}
				var g, y;
				if (p.size) {
					const t = {};
					p.forEach(((n) => {
						const r = e.getBaseTarget(n), i = e.getValue(n);
						i && (i.liveStyle = !0), t[n] = null != r ? r : null;
					})), h.push({ animation: t });
				}
				let v = Boolean(h.length);
				return !r || !1 !== u.initial && u.initial !== u.animate || e.manuallyAnimateOnMount || (v = !1), r = !1, v ? t(h) : Promise.resolve();
			}
			return {
				animateChanges: c,
				setActive: function(t, r) {
					var i;
					if (n[t].isActive === r) return Promise.resolve();
					null === (i = e.variantChildren) || void 0 === i || i.forEach(((e) => {
						var n;
						return null === (n = e.animationState) || void 0 === n ? void 0 : n.setActive(t, r);
					})), n[t].isActive = r;
					const o = c(t);
					for (const e in n) n[e].protectedKeys = {};
					return o;
				},
				setAnimateFunction: function(n) {
					t = n(e);
				},
				getState: () => n,
				reset: () => {
					n = $n(), r = !0;
				}
			};
		}
		function zn(e = !1) {
			return {
				isActive: e,
				protectedKeys: {},
				needsAnimating: {},
				prevResolvedValues: {}
			};
		}
		function $n() {
			return {
				animate: zn(!0),
				whileInView: zn(),
				whileHover: zn(),
				whileTap: zn(),
				whileDrag: zn(),
				whileFocus: zn(),
				exit: zn()
			};
		}
		class Kn {
			constructor(e) {
				this.isMounted = !1, this.node = e;
			}
			update() {}
		}
		let Xn = 0;
		const Zn = {
			animation: { Feature: class extends Kn {
				constructor(e) {
					super(e), e.animationState || (e.animationState = Gn(e));
				}
				updateAnimationControlsSubscription() {
					const { animate: e } = this.node.getProps();
					i(e) && (this.unmountControls = e.subscribe(this.node));
				}
				mount() {
					this.updateAnimationControlsSubscription();
				}
				update() {
					const { animate: e } = this.node.getProps(), { animate: t } = this.node.prevProps || {};
					e !== t && this.updateAnimationControlsSubscription();
				}
				unmount() {
					var e;
					this.node.animationState.reset(), null === (e = this.unmountControls) || void 0 === e || e.call(this);
				}
			} },
			exit: { Feature: class extends Kn {
				constructor() {
					super(...arguments), this.id = Xn++;
				}
				update() {
					if (!this.node.presenceContext) return;
					const { isPresent: e, onExitComplete: t } = this.node.presenceContext, { isPresent: n } = this.node.prevPresenceContext || {};
					if (!this.node.animationState || e === n) return;
					const r = this.node.animationState.setActive("exit", !e);
					t && !e && r.then((() => t(this.id)));
				}
				mount() {
					const { register: e } = this.node.presenceContext || {};
					e && (this.unmount = e(this.id));
				}
				unmount() {}
			} }
		};
		function Qn(e, t, n, r = { passive: !0 }) {
			return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
		}
		function Jn(e) {
			return { point: {
				x: e.pageX,
				y: e.pageY
			} };
		}
		function er(e, t, n, r) {
			return Qn(e, t, ((e) => (t) => V(t) && e(t, Jn(t)))(n), r);
		}
		const tr = (e, t) => Math.abs(e - t);
		class nr {
			constructor(e, t, { transformPagePoint: n, contextWindow: r, dragSnapToOrigin: i = !1 } = {}) {
				if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
					if (!this.lastMoveEvent || !this.lastMoveEventInfo) return;
					const e = or(this.lastMoveEventInfo, this.history), t = null !== this.startEvent, n = function(e, t) {
						const n = tr(e.x, t.x), r = tr(e.y, t.y);
						return Math.sqrt(n ** 2 + r ** 2);
					}(e.offset, {
						x: 0,
						y: 0
					}) >= 3;
					if (!t && !n) return;
					const { point: r } = e, { timestamp: i } = X.uv;
					this.history.push({
						...r,
						timestamp: i
					});
					const { onStart: o, onMove: s } = this.handlers;
					t || (o && o(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), s && s(this.lastMoveEvent, e);
				}, this.handlePointerMove = (e, t) => {
					this.lastMoveEvent = e, this.lastMoveEventInfo = rr(t, this.transformPagePoint), X.Gt.update(this.updatePoint, !0);
				}, this.handlePointerUp = (e, t) => {
					this.end();
					const { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
					if (this.dragSnapToOrigin && i && i(), !this.lastMoveEvent || !this.lastMoveEventInfo) return;
					const o = or("pointercancel" === e.type ? this.lastMoveEventInfo : rr(t, this.transformPagePoint), this.history);
					this.startEvent && n && n(e, o), r && r(e, o);
				}, !V(e)) return;
				this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.contextWindow = r || window;
				const o = rr(Jn(e), this.transformPagePoint), { point: s } = o, { timestamp: a } = X.uv;
				this.history = [{
					...s,
					timestamp: a
				}];
				const { onSessionStart: l } = t;
				l && l(e, or(o, this.history)), this.removeListeners = Qt(er(this.contextWindow, "pointermove", this.handlePointerMove), er(this.contextWindow, "pointerup", this.handlePointerUp), er(this.contextWindow, "pointercancel", this.handlePointerUp));
			}
			updateHandlers(e) {
				this.handlers = e;
			}
			end() {
				this.removeListeners && this.removeListeners(), (0, X.WG)(this.updatePoint);
			}
		}
		function rr(e, t) {
			return t ? { point: t(e.point) } : e;
		}
		function ir(e, t) {
			return {
				x: e.x - t.x,
				y: e.y - t.y
			};
		}
		function or({ point: e }, t) {
			return {
				point: e,
				delta: ir(e, ar(t)),
				offset: ir(e, sr(t)),
				velocity: lr(t, .1)
			};
		}
		function sr(e) {
			return e[0];
		}
		function ar(e) {
			return e[e.length - 1];
		}
		function lr(e, t) {
			if (e.length < 2) return {
				x: 0,
				y: 0
			};
			let n = e.length - 1, r = null;
			const i = ar(e);
			for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > q(t)));) n--;
			if (!r) return {
				x: 0,
				y: 0
			};
			const o = H(i.timestamp - r.timestamp);
			if (0 === o) return {
				x: 0,
				y: 0
			};
			const s = {
				x: (i.x - r.x) / o,
				y: (i.y - r.y) / o
			};
			return s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s;
		}
		function cr(e) {
			return e && "object" == typeof e && Object.prototype.hasOwnProperty.call(e, "current");
		}
		function ur(e) {
			return e.max - e.min;
		}
		function dr(e, t, n, r = .5) {
			e.origin = r, e.originPoint = Ht(t.min, t.max, e.origin), e.scale = ur(n) / ur(t), e.translate = Ht(n.min, n.max, e.origin) - e.originPoint, (e.scale >= .9999 && e.scale <= 1.0001 || isNaN(e.scale)) && (e.scale = 1), (e.translate >= -.01 && e.translate <= .01 || isNaN(e.translate)) && (e.translate = 0);
		}
		function hr(e, t, n, r) {
			dr(e.x, t.x, n.x, r ? r.originX : void 0), dr(e.y, t.y, n.y, r ? r.originY : void 0);
		}
		function pr(e, t, n) {
			e.min = n.min + t.min, e.max = e.min + ur(t);
		}
		function mr(e, t, n) {
			e.min = t.min - n.min, e.max = e.min + ur(t);
		}
		function fr(e, t, n) {
			mr(e.x, t.x, n.x), mr(e.y, t.y, n.y);
		}
		function gr(e, t, n) {
			return {
				min: void 0 !== t ? e.min + t : void 0,
				max: void 0 !== n ? e.max + n - (e.max - e.min) : void 0
			};
		}
		function yr(e, t) {
			let n = t.min - e.min, r = t.max - e.max;
			return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
				min: n,
				max: r
			};
		}
		const vr = .35;
		function br(e, t, n) {
			return {
				min: xr(e, t),
				max: xr(e, n)
			};
		}
		function xr(e, t) {
			return "number" == typeof e ? e : e[t] || 0;
		}
		const Cr = () => ({
			x: {
				min: 0,
				max: 0
			},
			y: {
				min: 0,
				max: 0
			}
		});
		function wr(e) {
			return [e("x"), e("y")];
		}
		function Ar({ top: e, left: t, right: n, bottom: r }) {
			return {
				x: {
					min: t,
					max: n
				},
				y: {
					min: e,
					max: r
				}
			};
		}
		function Er(e) {
			return void 0 === e || 1 === e;
		}
		function Rr({ scale: e, scaleX: t, scaleY: n }) {
			return !Er(e) || !Er(t) || !Er(n);
		}
		function Tr(e) {
			return Rr(e) || Mr(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
		}
		function Mr(e) {
			return Pr(e.x) || Pr(e.y);
		}
		function Pr(e) {
			return e && "0%" !== e;
		}
		function _r(e, t, n) {
			return n + t * (e - n);
		}
		function Sr(e, t, n, r, i) {
			return void 0 !== i && (e = _r(e, i, r)), _r(e, n, r) + t;
		}
		function kr(e, t = 0, n = 1, r, i) {
			e.min = Sr(e.min, t, n, r, i), e.max = Sr(e.max, t, n, r, i);
		}
		function Ir(e, { x: t, y: n }) {
			kr(e.x, t.translate, t.scale, t.originPoint), kr(e.y, n.translate, n.scale, n.originPoint);
		}
		const Dr = .999999999999, Nr = 1.0000000000001;
		function Or(e, t) {
			e.min = e.min + t, e.max = e.max + t;
		}
		function Lr(e, t, n, r, i = .5) {
			kr(e, t, n, Ht(e.min, e.max, i), r);
		}
		function Vr(e, t) {
			Lr(e.x, t.x, t.scaleX, t.scale, t.originX), Lr(e.y, t.y, t.scaleY, t.scale, t.originY);
		}
		function Yr(e, t) {
			return Ar(function(e, t) {
				if (!t) return e;
				const n = t({
					x: e.left,
					y: e.top
				}), r = t({
					x: e.right,
					y: e.bottom
				});
				return {
					top: n.y,
					left: n.x,
					bottom: r.y,
					right: r.x
				};
			}(e.getBoundingClientRect(), t));
		}
		const Fr = ({ current: e }) => e ? e.ownerDocument.defaultView : null, jr = new WeakMap();
		class Br {
			constructor(e) {
				this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
					x: 0,
					y: 0
				}, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = {
					x: {
						min: 0,
						max: 0
					},
					y: {
						min: 0,
						max: 0
					}
				}, this.visualElement = e;
			}
			start(e, { snapToCursor: t = !1 } = {}) {
				const { presenceContext: n } = this.visualElement;
				if (n && !1 === n.isPresent) return;
				const { dragSnapToOrigin: r } = this.getProps();
				this.panSession = new nr(e, {
					onSessionStart: (e) => {
						const { dragSnapToOrigin: n } = this.getProps();
						n ? this.pauseAnimation() : this.stopAnimation(), t && this.snapToCursor(Jn(e).point);
					},
					onStart: (e, t) => {
						const { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
						if (n && !r && (this.openDragLock && this.openDragLock(), this.openDragLock = "x" === (o = n) || "y" === o ? I[o] ? null : (I[o] = !0, () => {
							I[o] = !1;
						}) : I.x || I.y ? null : (I.x = I.y = !0, () => {
							I.x = I.y = !1;
						}), !this.openDragLock)) return;
						var o;
						this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), wr(((e) => {
							let t = this.getAxisMotionValue(e).get() || 0;
							if (Fe.test(t)) {
								const { projection: n } = this.visualElement;
								if (n && n.layout) {
									const r = n.layout.layoutBox[e];
									r && (t = ur(r) * (parseFloat(t) / 100));
								}
							}
							this.originPoint[e] = t;
						})), i && X.Gt.postRender((() => i(e, t))), ce(this.visualElement, "transform");
						const { animationState: s } = this.visualElement;
						s && s.setActive("whileDrag", !0);
					},
					onMove: (e, t) => {
						const { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: o } = this.getProps();
						if (!n && !this.openDragLock) return;
						const { offset: s } = t;
						if (r && null === this.currentDirection) return this.currentDirection = function(e, t = 10) {
							let n = null;
							return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
						}(s), void (null !== this.currentDirection && i && i(this.currentDirection));
						this.updateAxis("x", t.point, s), this.updateAxis("y", t.point, s), this.visualElement.render(), o && o(e, t);
					},
					onSessionEnd: (e, t) => this.stop(e, t),
					resumeAnimation: () => wr(((e) => {
						var t;
						return "paused" === this.getAnimationState(e) && (null === (t = this.getAxisMotionValue(e).animation) || void 0 === t ? void 0 : t.play());
					}))
				}, {
					transformPagePoint: this.visualElement.getTransformPagePoint(),
					dragSnapToOrigin: r,
					contextWindow: Fr(this.visualElement)
				});
			}
			stop(e, t) {
				const n = this.isDragging;
				if (this.cancel(), !n) return;
				const { velocity: r } = t;
				this.startAnimation(r);
				const { onDragEnd: i } = this.getProps();
				i && X.Gt.postRender((() => i(e, t)));
			}
			cancel() {
				this.isDragging = !1;
				const { projection: e, animationState: t } = this.visualElement;
				e && (e.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
				const { dragPropagation: n } = this.getProps();
				!n && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t && t.setActive("whileDrag", !1);
			}
			updateAxis(e, t, n) {
				const { drag: r } = this.getProps();
				if (!n || !Ur(e, r, this.currentDirection)) return;
				const i = this.getAxisMotionValue(e);
				let o = this.originPoint[e] + n[e];
				this.constraints && this.constraints[e] && (o = function(e, { min: t, max: n }, r) {
					return void 0 !== t && e < t ? e = r ? Ht(t, e, r.min) : Math.max(e, t) : void 0 !== n && e > n && (e = r ? Ht(n, e, r.max) : Math.min(e, n)), e;
				}(o, this.constraints[e], this.elastic[e])), i.set(o);
			}
			resolveConstraints() {
				var e;
				const { dragConstraints: t, dragElastic: n } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : null === (e = this.visualElement.projection) || void 0 === e ? void 0 : e.layout, i = this.constraints;
				t && cr(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : this.constraints = !(!t || !r) && function(e, { top: t, left: n, bottom: r, right: i }) {
					return {
						x: gr(e.x, n, i),
						y: gr(e.y, t, r)
					};
				}(r.layoutBox, t), this.elastic = function(e = vr) {
					return !1 === e ? e = 0 : !0 === e && (e = vr), {
						x: br(e, "left", "right"),
						y: br(e, "top", "bottom")
					};
				}(n), i !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && wr(((e) => {
					!1 !== this.constraints && this.getAxisMotionValue(e) && (this.constraints[e] = function(e, t) {
						const n = {};
						return void 0 !== t.min && (n.min = t.min - e.min), void 0 !== t.max && (n.max = t.max - e.min), n;
					}(r.layoutBox[e], this.constraints[e]));
				}));
			}
			resolveRefConstraints() {
				const { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
				if (!e || !cr(e)) return !1;
				const n = e.current;
				Tt(null !== n, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
				const { projection: r } = this.visualElement;
				if (!r || !r.layout) return !1;
				const i = function(e, t, n) {
					const r = Yr(e, n), { scroll: i } = t;
					return i && (Or(r.x, i.offset.x), Or(r.y, i.offset.y)), r;
				}(n, r.root, this.visualElement.getTransformPagePoint());
				let o = function(e, t) {
					return {
						x: yr(e.x, t.x),
						y: yr(e.y, t.y)
					};
				}(r.layout.layoutBox, i);
				if (t) {
					const e = t(function({ x: e, y: t }) {
						return {
							top: t.min,
							right: e.max,
							bottom: t.max,
							left: e.min
						};
					}(o));
					this.hasMutatedConstraints = !!e, e && (o = Ar(e));
				}
				return o;
			}
			startAnimation(e) {
				const { drag: t, dragMomentum: n, dragElastic: r, dragTransition: i, dragSnapToOrigin: o, onDragTransitionEnd: s } = this.getProps(), a = this.constraints || {}, l = wr(((s) => {
					if (!Ur(s, t, this.currentDirection)) return;
					let l = a && a[s] || {};
					o && (l = {
						min: 0,
						max: 0
					});
					const c = r ? 200 : 1e6, u = r ? 40 : 1e7, d = {
						type: "inertia",
						velocity: n ? e[s] : 0,
						bounceStiffness: c,
						bounceDamping: u,
						timeConstant: 750,
						restDelta: 1,
						restSpeed: 10,
						...i,
						...l
					};
					return this.startAxisValueAnimation(s, d);
				}));
				return Promise.all(l).then(s);
			}
			startAxisValueAnimation(e, t) {
				const n = this.getAxisMotionValue(e);
				return ce(this.visualElement, e), n.start(Vn(e, n, 0, t, this.visualElement, !1));
			}
			stopAnimation() {
				wr(((e) => this.getAxisMotionValue(e).stop()));
			}
			pauseAnimation() {
				wr(((e) => {
					var t;
					return null === (t = this.getAxisMotionValue(e).animation) || void 0 === t ? void 0 : t.pause();
				}));
			}
			getAnimationState(e) {
				var t;
				return null === (t = this.getAxisMotionValue(e).animation) || void 0 === t ? void 0 : t.state;
			}
			getAxisMotionValue(e) {
				const t = `_drag${e.toUpperCase()}`, n = this.visualElement.getProps();
				return n[t] || this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0);
			}
			snapToCursor(e) {
				wr(((t) => {
					const { drag: n } = this.getProps();
					if (!Ur(t, n, this.currentDirection)) return;
					const { projection: r } = this.visualElement, i = this.getAxisMotionValue(t);
					if (r && r.layout) {
						const { min: n, max: o } = r.layout.layoutBox[t];
						i.set(e[t] - Ht(n, o, .5));
					}
				}));
			}
			scalePositionWithinConstraints() {
				if (!this.visualElement.current) return;
				const { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
				if (!cr(t) || !n || !this.constraints) return;
				this.stopAnimation();
				const r = {
					x: 0,
					y: 0
				};
				wr(((e) => {
					const t = this.getAxisMotionValue(e);
					if (t && !1 !== this.constraints) {
						const n = t.get();
						r[e] = function(e, t) {
							let n = .5;
							const r = ur(e), i = ur(t);
							return i > r ? n = T(t.min, t.max - r, e.min) : r > i && (n = T(e.min, e.max - i, t.min)), Re(0, 1, n);
						}({
							min: n,
							max: n
						}, this.constraints[e]);
					}
				}));
				const { transformTemplate: i } = this.visualElement.getProps();
				this.visualElement.current.style.transform = i ? i({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.resolveConstraints(), wr(((t) => {
					if (!Ur(t, e, null)) return;
					const n = this.getAxisMotionValue(t), { min: i, max: o } = this.constraints[t];
					n.set(Ht(i, o, r[t]));
				}));
			}
			addListeners() {
				if (!this.visualElement.current) return;
				jr.set(this.visualElement, this);
				const e = er(this.visualElement.current, "pointerdown", ((e) => {
					const { drag: t, dragListener: n = !0 } = this.getProps();
					t && n && this.start(e);
				})), t = () => {
					const { dragConstraints: e } = this.getProps();
					cr(e) && e.current && (this.constraints = this.resolveRefConstraints());
				}, { projection: n } = this.visualElement, r = n.addEventListener("measure", t);
				n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()), X.Gt.read(t);
				const i = Qn(window, "resize", (() => this.scalePositionWithinConstraints())), o = n.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
					this.isDragging && t && (wr(((t) => {
						const n = this.getAxisMotionValue(t);
						n && (this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate));
					})), this.visualElement.render());
				}));
				return () => {
					i(), e(), r(), o && o();
				};
			}
			getProps() {
				const e = this.visualElement.getProps(), { drag: t = !1, dragDirectionLock: n = !1, dragPropagation: r = !1, dragConstraints: i = !1, dragElastic: o = vr, dragMomentum: s = !0 } = e;
				return {
					...e,
					drag: t,
					dragDirectionLock: n,
					dragPropagation: r,
					dragConstraints: i,
					dragElastic: o,
					dragMomentum: s
				};
			}
		}
		function Ur(e, t, n) {
			return !(!0 !== t && t !== e || null !== n && n !== e);
		}
		const qr = (e) => (t, n) => {
			e && X.Gt.postRender((() => e(t, n)));
		};
		var Hr = n(74848), Wr = n(96540), Gr = n(89120), zr = n(29473);
		const $r = (0, Wr.createContext)({}), Kr = {
			hasAnimatedSinceResize: !0,
			hasEverUpdated: !1
		};
		function Xr(e, t) {
			return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
		}
		const Zr = { correct: (e, t) => {
			if (!t.target) return e;
			if ("string" == typeof e) {
				if (!je.test(e)) return e;
				e = parseFloat(e);
			}
			return `${Xr(e, t.target.x)}% ${Xr(e, t.target.y)}%`;
		} }, Qr = { correct: (e, { treeScale: t, projectionDelta: n }) => {
			const r = e, i = et.parse(e);
			if (i.length > 5) return r;
			const o = et.createTransformer(e), s = "number" != typeof i[0] ? 1 : 0, a = n.x.scale * t.x, l = n.y.scale * t.y;
			i[0 + s] /= a, i[1 + s] /= l;
			const c = Ht(a, l, .5);
			return "number" == typeof i[2 + s] && (i[2 + s] /= c), "number" == typeof i[3 + s] && (i[3 + s] /= c), o(i);
		} }, Jr = {};
		var ei = n(18530);
		const { schedule: ti, cancel: ni } = (0, ei.I)(queueMicrotask, !1);
		class ri extends Wr.Component {
			componentDidMount() {
				const { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, { projection: i } = e;
				var o;
				o = oi, Object.assign(Jr, o), i && (t.group && t.group.add(i), n && n.register && r && n.register(i), i.root.didUpdate(), i.addEventListener("animationComplete", (() => {
					this.safeToRemove();
				})), i.setOptions({
					...i.options,
					onExitComplete: () => this.safeToRemove()
				})), Kr.hasEverUpdated = !0;
			}
			getSnapshotBeforeUpdate(e) {
				const { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props, o = n.projection;
				return o ? (o.isPresent = i, r || e.layoutDependency !== t || void 0 === t ? o.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? o.promote() : o.relegate() || X.Gt.postRender((() => {
					const e = o.getStack();
					e && e.members.length || this.safeToRemove();
				}))), null) : null;
			}
			componentDidUpdate() {
				const { projection: e } = this.props.visualElement;
				e && (e.root.didUpdate(), ti.postRender((() => {
					!e.currentAnimation && e.isLead() && this.safeToRemove();
				})));
			}
			componentWillUnmount() {
				const { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props, { projection: r } = e;
				r && (r.scheduleCheckAfterUnmount(), t && t.group && t.group.remove(r), n && n.deregister && n.deregister(r));
			}
			safeToRemove() {
				const { safeToRemove: e } = this.props;
				e && e();
			}
			render() {
				return null;
			}
		}
		function ii(e) {
			const [t, n] = (0, Gr.xQ)(), r = (0, Wr.useContext)(zr.L);
			return (0, Hr.jsx)(ri, {
				...e,
				layoutGroup: r,
				switchLayoutGroup: (0, Wr.useContext)($r),
				isPresent: t,
				safeToRemove: n
			});
		}
		const oi = {
			borderRadius: {
				...Zr,
				applyTo: [
					"borderTopLeftRadius",
					"borderTopRightRadius",
					"borderBottomLeftRadius",
					"borderBottomRightRadius"
				]
			},
			borderTopLeftRadius: Zr,
			borderTopRightRadius: Zr,
			borderBottomLeftRadius: Zr,
			borderBottomRightRadius: Zr,
			boxShadow: Qr
		}, si = (e, t) => e.depth - t.depth;
		class ai {
			constructor() {
				this.children = [], this.isDirty = !1;
			}
			add(e) {
				ee(this.children, e), this.isDirty = !0;
			}
			remove(e) {
				te(this.children, e), this.isDirty = !0;
			}
			forEach(e) {
				this.isDirty && this.children.sort(si), this.isDirty = !1, this.children.forEach(e);
			}
		}
		function li(e) {
			const t = le(e) ? e.get() : e;
			return n = t, Boolean(n && "object" == typeof n && n.mix && n.toValue) ? t.toValue() : t;
			var n;
		}
		const ci = [
			"TopLeft",
			"TopRight",
			"BottomLeft",
			"BottomRight"
		], ui = ci.length, di = (e) => "string" == typeof e ? parseFloat(e) : e, hi = (e) => "number" == typeof e || je.test(e);
		function pi(e, t) {
			return void 0 !== e[t] ? e[t] : e.borderRadius;
		}
		const mi = gi(0, .5, we), fi = gi(.5, .95, W.l);
		function gi(e, t, n) {
			return (r) => r < e ? 0 : r > t ? 1 : n(T(e, t, r));
		}
		function yi(e, t) {
			e.min = t.min, e.max = t.max;
		}
		function vi(e, t) {
			yi(e.x, t.x), yi(e.y, t.y);
		}
		function bi(e, t) {
			e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
		}
		function xi(e, t, n, r, i) {
			return e = _r(e -= t, 1 / n, r), void 0 !== i && (e = _r(e, 1 / i, r)), e;
		}
		function Ci(e, t, [n, r, i], o, s) {
			!function(e, t = 0, n = 1, r = .5, i, o = e, s = e) {
				if (Fe.test(t) && (t = parseFloat(t), t = Ht(s.min, s.max, t / 100) - s.min), "number" != typeof t) return;
				let a = Ht(o.min, o.max, r);
				e === o && (a -= t), e.min = xi(e.min, t, n, a, i), e.max = xi(e.max, t, n, a, i);
			}(e, t[n], t[r], t[i], t.scale, o, s);
		}
		const wi = [
			"x",
			"scaleX",
			"originX"
		], Ai = [
			"y",
			"scaleY",
			"originY"
		];
		function Ei(e, t, n, r) {
			Ci(e.x, t, wi, n ? n.x : void 0, r ? r.x : void 0), Ci(e.y, t, Ai, n ? n.y : void 0, r ? r.y : void 0);
		}
		function Ri(e) {
			return 0 === e.translate && 1 === e.scale;
		}
		function Ti(e) {
			return Ri(e.x) && Ri(e.y);
		}
		function Mi(e, t) {
			return e.min === t.min && e.max === t.max;
		}
		function Pi(e, t) {
			return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
		}
		function _i(e, t) {
			return Pi(e.x, t.x) && Pi(e.y, t.y);
		}
		function Si(e) {
			return ur(e.x) / ur(e.y);
		}
		function ki(e, t) {
			return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
		}
		class Ii {
			constructor() {
				this.members = [];
			}
			add(e) {
				ee(this.members, e), e.scheduleRender();
			}
			remove(e) {
				if (te(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
					const e = this.members[this.members.length - 1];
					e && this.promote(e);
				}
			}
			relegate(e) {
				const t = this.members.findIndex(((t) => e === t));
				if (0 === t) return !1;
				let n;
				for (let e = t; e >= 0; e--) {
					const t = this.members[e];
					if (!1 !== t.isPresent) {
						n = t;
						break;
					}
				}
				return !!n && (this.promote(n), !0);
			}
			promote(e, t) {
				const n = this.lead;
				if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
					n.instance && n.scheduleRender(), e.scheduleRender(), e.resumeFrom = n, t && (e.resumeFrom.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
					const { crossfade: r } = e.options;
					!1 === r && n.hide();
				}
			}
			exitAnimationComplete() {
				this.members.forEach(((e) => {
					const { options: t, resumingFrom: n } = e;
					t.onExitComplete && t.onExitComplete(), n && n.options.onExitComplete && n.options.onExitComplete();
				}));
			}
			scheduleRender() {
				this.members.forEach(((e) => {
					e.instance && e.scheduleRender(!1);
				}));
			}
			removeLeadSnapshot() {
				this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
			}
		}
		const Di = {
			type: "projectionFrame",
			totalNodes: 0,
			resolvedTargetDeltas: 0,
			recalculatedProjection: 0
		}, Ni = "undefined" != typeof window && void 0 !== window.MotionDebug, Oi = [
			"",
			"X",
			"Y",
			"Z"
		], Li = { visibility: "hidden" };
		let Vi = 0;
		function Yi(e, t, n, r) {
			const { latestValues: i } = t;
			i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
		}
		function Fi(e) {
			if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
			const { visualElement: t } = e.options;
			if (!t) return;
			const n = he(t);
			if (window.MotionHasOptimisedAnimation(n, "transform")) {
				const { layout: t, layoutId: r } = e.options;
				window.MotionCancelOptimisedAnimation(n, "transform", X.Gt, !(t || r));
			}
			const { parent: r } = e;
			r && !r.hasCheckedOptimisedAppear && Fi(r);
		}
		function ji({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
			return class {
				constructor(e = {}, n = null == t ? void 0 : t()) {
					this.id = Vi++, this.animationId = 0, this.children = new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
						x: 1,
						y: 1
					}, this.eventHandlers = new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
						this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
					}, this.updateProjection = () => {
						this.projectionUpdateScheduled = !1, Ni && (Di.totalNodes = Di.resolvedTargetDeltas = Di.recalculatedProjection = 0), this.nodes.forEach(qi), this.nodes.forEach(Xi), this.nodes.forEach(Zi), this.nodes.forEach(Hi), Ni && window.MotionDebug.record(Di);
					}, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map(), this.latestValues = e, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
					for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
					this.root === this && (this.nodes = new ai());
				}
				addEventListener(e, t) {
					return this.eventHandlers.has(e) || this.eventHandlers.set(e, new ne()), this.eventHandlers.get(e).add(t);
				}
				notifyListeners(e, ...t) {
					const n = this.eventHandlers.get(e);
					n && n.notify(...t);
				}
				hasListeners(e) {
					return this.eventHandlers.has(e);
				}
				mount(t, n = this.root.hasTreeAnimated) {
					if (this.instance) return;
					var r;
					this.isSVG = (r = t) instanceof SVGElement && "svg" !== r.tagName, this.instance = t;
					const { layoutId: i, layout: o, visualElement: s } = this.options;
					if (s && !s.current && s.mount(t), this.root.nodes.add(this), this.parent && this.parent.children.add(this), n && (o || i) && (this.isLayoutDirty = !0), e) {
						let n;
						const r = () => this.root.updateBlockedByResize = !1;
						e(t, (() => {
							this.root.updateBlockedByResize = !0, n && n(), n = function(e, t) {
								const n = J.now(), r = ({ timestamp: i }) => {
									const o = i - n;
									o >= t && ((0, X.WG)(r), e(o - t));
								};
								return X.Gt.read(r, !0), () => (0, X.WG)(r);
							}(r, 250), Kr.hasAnimatedSinceResize && (Kr.hasAnimatedSinceResize = !1, this.nodes.forEach(Ki));
						}));
					}
					i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && s && (i || o) && this.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t, hasRelativeTargetChanged: n, layout: r }) => {
						if (this.isTreeAnimationBlocked()) return this.target = void 0, void (this.relativeTarget = void 0);
						const i = this.options.transition || s.getDefaultTransition() || ro, { onLayoutAnimationStart: o, onLayoutAnimationComplete: a } = s.getProps(), l = !this.targetLayout || !_i(this.targetLayout, r) || n, c = !t && n;
						if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || c || t && (l || !this.currentAnimation)) {
							this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(e, c);
							const t = {
								...y(i, "layout"),
								onPlay: o,
								onComplete: a
							};
							(s.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t);
						} else t || Ki(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
						this.targetLayout = r;
					}));
				}
				unmount() {
					this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
					const e = this.getStack();
					e && e.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, (0, X.WG)(this.updateProjection);
				}
				blockUpdate() {
					this.updateManuallyBlocked = !0;
				}
				unblockUpdate() {
					this.updateManuallyBlocked = !1;
				}
				isUpdateBlocked() {
					return this.updateManuallyBlocked || this.updateBlockedByResize;
				}
				isTreeAnimationBlocked() {
					return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
				}
				startUpdate() {
					this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Qi), this.animationId++);
				}
				getTransformTemplate() {
					const { visualElement: e } = this.options;
					return e && e.getProps().transformTemplate;
				}
				willUpdate(e = !0) {
					if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) return void (this.options.onExitComplete && this.options.onExitComplete());
					if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Fi(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
					this.isLayoutDirty = !0;
					for (let e = 0; e < this.path.length; e++) {
						const t = this.path[e];
						t.shouldResetTransform = !0, t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1);
					}
					const { layoutId: t, layout: n } = this.options;
					if (void 0 === t && !n) return;
					const r = this.getTransformTemplate();
					this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
				}
				update() {
					if (this.updateScheduled = !1, this.isUpdateBlocked()) return this.unblockUpdate(), this.clearAllSnapshots(), void this.nodes.forEach(Gi);
					this.isUpdating || this.nodes.forEach(zi), this.isUpdating = !1, this.nodes.forEach($i), this.nodes.forEach(Bi), this.nodes.forEach(Ui), this.clearAllSnapshots();
					const e = J.now();
					X.uv.delta = Re(0, 1e3 / 60, e - X.uv.timestamp), X.uv.timestamp = e, X.uv.isProcessing = !0, X.PP.update.process(X.uv), X.PP.preRender.process(X.uv), X.PP.render.process(X.uv), X.uv.isProcessing = !1;
				}
				didUpdate() {
					this.updateScheduled || (this.updateScheduled = !0, ti.read(this.scheduleUpdate));
				}
				clearAllSnapshots() {
					this.nodes.forEach(Wi), this.sharedNodes.forEach(Ji);
				}
				scheduleUpdateProjection() {
					this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, X.Gt.preRender(this.updateProjection, !1, !0));
				}
				scheduleCheckAfterUnmount() {
					X.Gt.postRender((() => {
						this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
					}));
				}
				updateSnapshot() {
					!this.snapshot && this.instance && (this.snapshot = this.measure());
				}
				updateLayout() {
					if (!this.instance) return;
					if (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead() || this.isLayoutDirty)) return;
					if (this.resumeFrom && !this.resumeFrom.instance) for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
					const e = this.layout;
					this.layout = this.measure(!1), this.layoutCorrected = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					}, this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
					const { visualElement: t } = this.options;
					t && t.notify("LayoutMeasure", this.layout.layoutBox, e ? e.layoutBox : void 0);
				}
				updateScroll(e = "measure") {
					let t = Boolean(this.options.layoutScroll && this.instance);
					if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1), t) {
						const t = r(this.instance);
						this.scroll = {
							animationId: this.root.animationId,
							phase: e,
							isRoot: t,
							offset: n(this.instance),
							wasRoot: this.scroll ? this.scroll.isRoot : t
						};
					}
				}
				resetTransform() {
					if (!i) return;
					const e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, t = this.projectionDelta && !Ti(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, o = r !== this.prevTransformTemplateValue;
					e && (t || Tr(this.latestValues) || o) && (i(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
				}
				measure(e = !0) {
					const t = this.measurePageBox();
					let n = this.removeElementScroll(t);
					var r;
					return e && (n = this.removeTransform(n)), so((r = n).x), so(r.y), {
						animationId: this.root.animationId,
						measuredBox: t,
						layoutBox: n,
						latestValues: {},
						source: this.id
					};
				}
				measurePageBox() {
					var e;
					const { visualElement: t } = this.options;
					if (!t) return {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					};
					const n = t.measureViewportBox();
					if (!(null === (e = this.scroll) || void 0 === e ? void 0 : e.wasRoot) && !this.path.some(lo)) {
						const { scroll: e } = this.root;
						e && (Or(n.x, e.offset.x), Or(n.y, e.offset.y));
					}
					return n;
				}
				removeElementScroll(e) {
					var t;
					const n = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					};
					if (vi(n, e), null === (t = this.scroll) || void 0 === t ? void 0 : t.wasRoot) return n;
					for (let t = 0; t < this.path.length; t++) {
						const r = this.path[t], { scroll: i, options: o } = r;
						r !== this.root && i && o.layoutScroll && (i.wasRoot && vi(n, e), Or(n.x, i.offset.x), Or(n.y, i.offset.y));
					}
					return n;
				}
				applyTransform(e, t = !1) {
					const n = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					};
					vi(n, e);
					for (let e = 0; e < this.path.length; e++) {
						const r = this.path[e];
						!t && r.options.layoutScroll && r.scroll && r !== r.root && Vr(n, {
							x: -r.scroll.offset.x,
							y: -r.scroll.offset.y
						}), Tr(r.latestValues) && Vr(n, r.latestValues);
					}
					return Tr(this.latestValues) && Vr(n, this.latestValues), n;
				}
				removeTransform(e) {
					const t = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					};
					vi(t, e);
					for (let e = 0; e < this.path.length; e++) {
						const n = this.path[e];
						if (!n.instance) continue;
						if (!Tr(n.latestValues)) continue;
						Rr(n.latestValues) && n.updateSnapshot();
						const r = {
							x: {
								min: 0,
								max: 0
							},
							y: {
								min: 0,
								max: 0
							}
						};
						vi(r, n.measurePageBox()), Ei(t, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, r);
					}
					return Tr(this.latestValues) && Ei(t, this.latestValues), t;
				}
				setTargetDelta(e) {
					this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
				}
				setOptions(e) {
					this.options = {
						...this.options,
						...e,
						crossfade: void 0 === e.crossfade || e.crossfade
					};
				}
				clearMeasurements() {
					this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
				}
				forceRelativeParentToResolveTarget() {
					this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== X.uv.timestamp && this.relativeParent.resolveTargetDelta(!0);
				}
				resolveTargetDelta(e = !1) {
					var t;
					const n = this.getLead();
					this.isProjectionDirty || (this.isProjectionDirty = n.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = n.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = n.isSharedProjectionDirty);
					const r = Boolean(this.resumingFrom) || this !== n;
					if (!(e || r && this.isSharedProjectionDirty || this.isProjectionDirty || (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty) || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
					const { layout: i, layoutId: o } = this.options;
					if (this.layout && (i || o)) {
						if (this.resolvedRelativeTargetAt = X.uv.timestamp, !this.targetDelta && !this.relativeTarget) {
							const e = this.getClosestProjectingParent();
							e && e.layout && 1 !== this.animationProgress ? (this.relativeParent = e, this.forceRelativeParentToResolveTarget(), this.relativeTarget = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							}, this.relativeTargetOrigin = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							}, fr(this.relativeTargetOrigin, this.layout.layoutBox, e.layout.layoutBox), vi(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
						}
						if (this.relativeTarget || this.targetDelta) {
							var s, a, l;
							if (this.target || (this.target = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							}, this.targetWithTransforms = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							}), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), s = this.target, a = this.relativeTarget, l = this.relativeParent.target, pr(s.x, a.x, l.x), pr(s.y, a.y, l.y)) : this.targetDelta ? (Boolean(this.resumingFrom) ? this.target = this.applyTransform(this.layout.layoutBox) : vi(this.target, this.layout.layoutBox), Ir(this.target, this.targetDelta)) : vi(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
								this.attemptToResolveRelativeTarget = !1;
								const e = this.getClosestProjectingParent();
								e && Boolean(e.resumingFrom) === Boolean(this.resumingFrom) && !e.options.layoutScroll && e.target && 1 !== this.animationProgress ? (this.relativeParent = e, this.forceRelativeParentToResolveTarget(), this.relativeTarget = {
									x: {
										min: 0,
										max: 0
									},
									y: {
										min: 0,
										max: 0
									}
								}, this.relativeTargetOrigin = {
									x: {
										min: 0,
										max: 0
									},
									y: {
										min: 0,
										max: 0
									}
								}, fr(this.relativeTargetOrigin, this.target, e.target), vi(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
							}
							Ni && Di.resolvedTargetDeltas++;
						}
					}
				}
				getClosestProjectingParent() {
					if (this.parent && !Rr(this.parent.latestValues) && !Mr(this.parent.latestValues)) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
				}
				isProjecting() {
					return Boolean((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
				}
				calcProjection() {
					var e;
					const t = this.getLead(), n = Boolean(this.resumingFrom) || this !== t;
					let r = !0;
					if ((this.isProjectionDirty || (null === (e = this.parent) || void 0 === e ? void 0 : e.isProjectionDirty)) && (r = !1), n && (this.isSharedProjectionDirty || this.isTransformDirty) && (r = !1), this.resolvedRelativeTargetAt === X.uv.timestamp && (r = !1), r) return;
					const { layout: i, layoutId: o } = this.options;
					if (this.isTreeAnimating = Boolean(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !i && !o) return;
					vi(this.layoutCorrected, this.layout.layoutBox);
					const s = this.treeScale.x, a = this.treeScale.y;
					!function(e, t, n, r = !1) {
						const i = n.length;
						if (!i) return;
						let o, s;
						t.x = t.y = 1;
						for (let a = 0; a < i; a++) {
							o = n[a], s = o.projectionDelta;
							const { visualElement: i } = o.options;
							i && i.props.style && "contents" === i.props.style.display || (r && o.options.layoutScroll && o.scroll && o !== o.root && Vr(e, {
								x: -o.scroll.offset.x,
								y: -o.scroll.offset.y
							}), s && (t.x *= s.x.scale, t.y *= s.y.scale, Ir(e, s)), r && Tr(o.latestValues) && Vr(e, o.latestValues));
						}
						t.x < Nr && t.x > Dr && (t.x = 1), t.y < Nr && t.y > Dr && (t.y = 1);
					}(this.layoutCorrected, this.treeScale, this.path, n), !t.layout || t.target || 1 === this.treeScale.x && 1 === this.treeScale.y || (t.target = t.layout.layoutBox, t.targetWithTransforms = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					});
					const { target: l } = t;
					l ? (this.projectionDelta && this.prevProjectionDelta ? (bi(this.prevProjectionDelta.x, this.projectionDelta.x), bi(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), hr(this.projectionDelta, this.layoutCorrected, l, this.latestValues), this.treeScale.x === s && this.treeScale.y === a && ki(this.projectionDelta.x, this.prevProjectionDelta.x) && ki(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l)), Ni && Di.recalculatedProjection++) : this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
				}
				hide() {
					this.isVisible = !1;
				}
				show() {
					this.isVisible = !0;
				}
				scheduleRender(e = !0) {
					var t;
					if (null === (t = this.options.visualElement) || void 0 === t || t.scheduleRender(), e) {
						const e = this.getStack();
						e && e.scheduleRender();
					}
					this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
				}
				createProjectionDeltas() {
					this.prevProjectionDelta = {
						x: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						},
						y: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						}
					}, this.projectionDelta = {
						x: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						},
						y: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						}
					}, this.projectionDeltaWithTransform = {
						x: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						},
						y: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						}
					};
				}
				setAnimationOrigin(e, t = !1) {
					const n = this.snapshot, r = n ? n.latestValues : {}, i = { ...this.latestValues }, o = {
						x: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						},
						y: {
							translate: 0,
							scale: 1,
							origin: 0,
							originPoint: 0
						}
					};
					this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
					const s = {
						x: {
							min: 0,
							max: 0
						},
						y: {
							min: 0,
							max: 0
						}
					}, a = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0), l = this.getStack(), c = !l || l.members.length <= 1, u = Boolean(a && !c && !0 === this.options.crossfade && !this.path.some(no));
					let d;
					this.animationProgress = 0, this.mixTargetDelta = (t) => {
						const n = t / 1e3;
						var l, h, p, m, f, g;
						eo(o.x, e.x, n), eo(o.y, e.y, n), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (fr(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p = this.relativeTarget, m = this.relativeTargetOrigin, f = s, g = n, to(p.x, m.x, f.x, g), to(p.y, m.y, f.y, g), d && (l = this.relativeTarget, h = d, Mi(l.x, h.x) && Mi(l.y, h.y)) && (this.isProjectionDirty = !1), d || (d = {
							x: {
								min: 0,
								max: 0
							},
							y: {
								min: 0,
								max: 0
							}
						}), vi(d, this.relativeTarget)), a && (this.animationValues = i, function(e, t, n, r, i, o) {
							i ? (e.opacity = Ht(0, void 0 !== n.opacity ? n.opacity : 1, mi(r)), e.opacityExit = Ht(void 0 !== t.opacity ? t.opacity : 1, 0, fi(r))) : o && (e.opacity = Ht(void 0 !== t.opacity ? t.opacity : 1, void 0 !== n.opacity ? n.opacity : 1, r));
							for (let i = 0; i < ui; i++) {
								const o = `border${ci[i]}Radius`;
								let s = pi(t, o), a = pi(n, o);
								void 0 === s && void 0 === a || (s || (s = 0), a || (a = 0), 0 === s || 0 === a || hi(s) === hi(a) ? (e[o] = Math.max(Ht(di(s), di(a), r), 0), (Fe.test(a) || Fe.test(s)) && (e[o] += "%")) : e[o] = a);
							}
							(t.rotate || n.rotate) && (e.rotate = Ht(t.rotate || 0, n.rotate || 0, r));
						}(i, r, this.latestValues, n, u, c)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n;
					}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
				}
				startAnimation(e) {
					this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && ((0, X.WG)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = X.Gt.update((() => {
						Kr.hasAnimatedSinceResize = !0, this.currentAnimation = function(e, t, n) {
							const r = le(0) ? 0 : se(0);
							return r.start(Vn("", r, 1e3, n)), r.animation;
						}(0, 0, {
							...e,
							onUpdate: (t) => {
								this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
							},
							onComplete: () => {
								e.onComplete && e.onComplete(), this.completeAnimation();
							}
						}), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
					}));
				}
				completeAnimation() {
					this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
					const e = this.getStack();
					e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
				}
				finishAnimation() {
					this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation();
				}
				applyTransformsToTarget() {
					const e = this.getLead();
					let { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
					if (t && n && r) {
						if (this !== e && this.layout && r && ao(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
							n = this.target || {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							};
							const t = ur(this.layout.layoutBox.x);
							n.x.min = e.target.x.min, n.x.max = n.x.min + t;
							const r = ur(this.layout.layoutBox.y);
							n.y.min = e.target.y.min, n.y.max = n.y.min + r;
						}
						vi(t, n), Vr(t, i), hr(this.projectionDeltaWithTransform, this.layoutCorrected, t, i);
					}
				}
				registerSharedNode(e, t) {
					this.sharedNodes.has(e) || this.sharedNodes.set(e, new Ii()), this.sharedNodes.get(e).add(t);
					const n = t.options.initialPromotionConfig;
					t.promote({
						transition: n ? n.transition : void 0,
						preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
					});
				}
				isLead() {
					const e = this.getStack();
					return !e || e.lead === this;
				}
				getLead() {
					var e;
					const { layoutId: t } = this.options;
					return t && (null === (e = this.getStack()) || void 0 === e ? void 0 : e.lead) || this;
				}
				getPrevLead() {
					var e;
					const { layoutId: t } = this.options;
					return t ? null === (e = this.getStack()) || void 0 === e ? void 0 : e.prevLead : void 0;
				}
				getStack() {
					const { layoutId: e } = this.options;
					if (e) return this.root.sharedNodes.get(e);
				}
				promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
					const r = this.getStack();
					r && r.promote(this, n), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({ transition: t });
				}
				relegate() {
					const e = this.getStack();
					return !!e && e.relegate(this);
				}
				resetSkewAndRotation() {
					const { visualElement: e } = this.options;
					if (!e) return;
					let t = !1;
					const { latestValues: n } = e;
					if ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0), !t) return;
					const r = {};
					n.z && Yi("z", e, r, this.animationValues);
					for (let t = 0; t < Oi.length; t++) Yi(`rotate${Oi[t]}`, e, r, this.animationValues), Yi(`skew${Oi[t]}`, e, r, this.animationValues);
					e.render();
					for (const t in r) e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]);
					e.scheduleRender();
				}
				getProjectionStyles(e) {
					var t, n;
					if (!this.instance || this.isSVG) return;
					if (!this.isVisible) return Li;
					const r = { visibility: "" }, i = this.getTransformTemplate();
					if (this.needsReset) return this.needsReset = !1, r.opacity = "", r.pointerEvents = li(null == e ? void 0 : e.pointerEvents) || "", r.transform = i ? i(this.latestValues, "") : "none", r;
					const o = this.getLead();
					if (!this.projectionDelta || !this.layout || !o.target) {
						const t = {};
						return this.options.layoutId && (t.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t.pointerEvents = li(null == e ? void 0 : e.pointerEvents) || ""), this.hasProjected && !Tr(this.latestValues) && (t.transform = i ? i({}, "") : "none", this.hasProjected = !1), t;
					}
					const s = o.animationValues || o.latestValues;
					this.applyTransformsToTarget(), r.transform = function(e, t, n) {
						let r = "";
						const i = e.x.translate / t.x, o = e.y.translate / t.y, s = (null == n ? void 0 : n.z) || 0;
						if ((i || o || s) && (r = `translate3d(${i}px, ${o}px, ${s}px) `), 1 === t.x && 1 === t.y || (r += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
							const { transformPerspective: e, rotate: t, rotateX: i, rotateY: o, skewX: s, skewY: a } = n;
							e && (r = `perspective(${e}px) ${r}`), t && (r += `rotate(${t}deg) `), i && (r += `rotateX(${i}deg) `), o && (r += `rotateY(${o}deg) `), s && (r += `skewX(${s}deg) `), a && (r += `skewY(${a}deg) `);
						}
						const a = e.x.scale * t.x, l = e.y.scale * t.y;
						return 1 === a && 1 === l || (r += `scale(${a}, ${l})`), r || "none";
					}(this.projectionDeltaWithTransform, this.treeScale, s), i && (r.transform = i(s, r.transform));
					const { x: a, y: l } = this.projectionDelta;
					r.transformOrigin = `${100 * a.origin}% ${100 * l.origin}% 0`, o.animationValues ? r.opacity = o === this ? null !== (n = null !== (t = s.opacity) && void 0 !== t ? t : this.latestValues.opacity) && void 0 !== n ? n : 1 : this.preserveOpacity ? this.latestValues.opacity : s.opacityExit : r.opacity = o === this ? void 0 !== s.opacity ? s.opacity : "" : void 0 !== s.opacityExit ? s.opacityExit : 0;
					for (const e in Jr) {
						if (void 0 === s[e]) continue;
						const { correct: t, applyTo: n } = Jr[e], i = "none" === r.transform ? s[e] : t(s[e], o);
						if (n) {
							const e = n.length;
							for (let t = 0; t < e; t++) r[n[t]] = i;
						} else r[e] = i;
					}
					return this.options.layoutId && (r.pointerEvents = o === this ? li(null == e ? void 0 : e.pointerEvents) || "" : "none"), r;
				}
				clearSnapshot() {
					this.resumeFrom = this.snapshot = void 0;
				}
				resetTree() {
					this.root.nodes.forEach(((e) => {
						var t;
						return null === (t = e.currentAnimation) || void 0 === t ? void 0 : t.stop();
					})), this.root.nodes.forEach(Gi), this.root.sharedNodes.clear();
				}
			};
		}
		function Bi(e) {
			e.updateLayout();
		}
		function Ui(e) {
			var t;
			const n = (null === (t = e.resumeFrom) || void 0 === t ? void 0 : t.snapshot) || e.snapshot;
			if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
				const { layoutBox: t, measuredBox: r } = e.layout, { animationType: i } = e.options, o = n.source !== e.layout.source;
				"size" === i ? wr(((e) => {
					const r = o ? n.measuredBox[e] : n.layoutBox[e], i = ur(r);
					r.min = t[e].min, r.max = r.min + i;
				})) : ao(i, n.layoutBox, t) && wr(((r) => {
					const i = o ? n.measuredBox[r] : n.layoutBox[r], s = ur(t[r]);
					i.max = i.min + s, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[r].max = e.relativeTarget[r].min + s);
				}));
				const s = {
					x: {
						translate: 0,
						scale: 1,
						origin: 0,
						originPoint: 0
					},
					y: {
						translate: 0,
						scale: 1,
						origin: 0,
						originPoint: 0
					}
				};
				hr(s, t, n.layoutBox);
				const a = {
					x: {
						translate: 0,
						scale: 1,
						origin: 0,
						originPoint: 0
					},
					y: {
						translate: 0,
						scale: 1,
						origin: 0,
						originPoint: 0
					}
				};
				o ? hr(a, e.applyTransform(r, !0), n.measuredBox) : hr(a, t, n.layoutBox);
				const l = !Ti(s);
				let c = !1;
				if (!e.resumeFrom) {
					const r = e.getClosestProjectingParent();
					if (r && !r.resumeFrom) {
						const { snapshot: i, layout: o } = r;
						if (i && o) {
							const s = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							};
							fr(s, n.layoutBox, i.layoutBox);
							const a = {
								x: {
									min: 0,
									max: 0
								},
								y: {
									min: 0,
									max: 0
								}
							};
							fr(a, t, o.layoutBox), _i(s, a) || (c = !0), r.options.layoutRoot && (e.relativeTarget = a, e.relativeTargetOrigin = s, e.relativeParent = r);
						}
					}
				}
				e.notifyListeners("didUpdate", {
					layout: t,
					snapshot: n,
					delta: a,
					layoutDelta: s,
					hasLayoutChanged: l,
					hasRelativeTargetChanged: c
				});
			} else if (e.isLead()) {
				const { onExitComplete: t } = e.options;
				t && t();
			}
			e.options.transition = void 0;
		}
		function qi(e) {
			Ni && Di.totalNodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = Boolean(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
		}
		function Hi(e) {
			e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
		}
		function Wi(e) {
			e.clearSnapshot();
		}
		function Gi(e) {
			e.clearMeasurements();
		}
		function zi(e) {
			e.isLayoutDirty = !1;
		}
		function $i(e) {
			const { visualElement: t } = e.options;
			t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
		}
		function Ki(e) {
			e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
		}
		function Xi(e) {
			e.resolveTargetDelta();
		}
		function Zi(e) {
			e.calcProjection();
		}
		function Qi(e) {
			e.resetSkewAndRotation();
		}
		function Ji(e) {
			e.removeLeadSnapshot();
		}
		function eo(e, t, n) {
			e.translate = Ht(t.translate, 0, n), e.scale = Ht(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
		}
		function to(e, t, n, r) {
			e.min = Ht(t.min, n.min, r), e.max = Ht(t.max, n.max, r);
		}
		function no(e) {
			return e.animationValues && void 0 !== e.animationValues.opacityExit;
		}
		const ro = {
			duration: .45,
			ease: [
				.4,
				0,
				.1,
				1
			]
		}, io = (e) => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), oo = io("applewebkit/") && !io("chrome/") ? Math.round : W.l;
		function so(e) {
			e.min = oo(e.min), e.max = oo(e.max);
		}
		function ao(e, t, n) {
			return "position" === e || "preserve-aspect" === e && (r = Si(t), i = Si(n), !(Math.abs(r - i) <= .2));
			var r, i;
		}
		function lo(e) {
			var t;
			return e !== e.root && (null === (t = e.scroll) || void 0 === t ? void 0 : t.wasRoot);
		}
		const co = ji({
			attachResizeListener: (e, t) => Qn(e, "resize", t),
			measureScroll: () => ({
				x: document.documentElement.scrollLeft || document.body.scrollLeft,
				y: document.documentElement.scrollTop || document.body.scrollTop
			}),
			checkIsScrollRoot: () => !0
		}), uo = { current: void 0 }, ho = ji({
			measureScroll: (e) => ({
				x: e.scrollLeft,
				y: e.scrollTop
			}),
			defaultParent: () => {
				if (!uo.current) {
					const e = new co({});
					e.mount(window), e.setOptions({ layoutScroll: !0 }), uo.current = e;
				}
				return uo.current;
			},
			resetTransform: (e, t) => {
				e.style.transform = void 0 !== t ? t : "none";
			},
			checkIsScrollRoot: (e) => Boolean("fixed" === window.getComputedStyle(e).position)
		}), po = {
			pan: { Feature: class extends Kn {
				constructor() {
					super(...arguments), this.removePointerDownListener = W.l;
				}
				onPointerDown(e) {
					this.session = new nr(e, this.createPanHandlers(), {
						transformPagePoint: this.node.getTransformPagePoint(),
						contextWindow: Fr(this.node)
					});
				}
				createPanHandlers() {
					const { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
					return {
						onSessionStart: qr(e),
						onStart: qr(t),
						onMove: n,
						onEnd: (e, t) => {
							delete this.session, r && X.Gt.postRender((() => r(e, t)));
						}
					};
				}
				mount() {
					this.removePointerDownListener = er(this.node.current, "pointerdown", ((e) => this.onPointerDown(e)));
				}
				update() {
					this.session && this.session.updateHandlers(this.createPanHandlers());
				}
				unmount() {
					this.removePointerDownListener(), this.session && this.session.end();
				}
			} },
			drag: {
				Feature: class extends Kn {
					constructor(e) {
						super(e), this.removeGroupControls = W.l, this.removeListeners = W.l, this.controls = new Br(e);
					}
					mount() {
						const { dragControls: e } = this.node.getProps();
						e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || W.l;
					}
					unmount() {
						this.removeGroupControls(), this.removeListeners();
					}
				},
				ProjectionNode: ho,
				MeasureLayout: ii
			}
		};
		function mo(e, t, n) {
			const { props: r } = e;
			e.animationState && r.whileHover && e.animationState.setActive("whileHover", "Start" === n);
			const i = r["onHover" + n];
			i && X.Gt.postRender((() => i(t, Jn(t))));
		}
		function fo(e, t, n) {
			const { props: r } = e;
			e.animationState && r.whileTap && e.animationState.setActive("whileTap", "Start" === n);
			const i = r["onTap" + ("End" === n ? "" : n)];
			i && X.Gt.postRender((() => i(t, Jn(t))));
		}
		const go = new WeakMap(), yo = new WeakMap(), vo = (e) => {
			const t = go.get(e.target);
			t && t(e);
		}, bo = (e) => {
			e.forEach(vo);
		};
		const xo = {
			some: 0,
			all: 1
		}, Co = {
			inView: { Feature: class extends Kn {
				constructor() {
					super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
				}
				startObserver() {
					this.unmount();
					const { viewport: e = {} } = this.node.getProps(), { root: t, margin: n, amount: r = "some", once: i } = e, o = {
						root: t ? t.current : void 0,
						rootMargin: n,
						threshold: "number" == typeof r ? r : xo[r]
					};
					return function(e, t, n) {
						const r = function({ root: e, ...t }) {
							const n = e || document;
							yo.has(n) || yo.set(n, {});
							const r = yo.get(n), i = JSON.stringify(t);
							return r[i] || (r[i] = new IntersectionObserver(bo, {
								root: e,
								...t
							})), r[i];
						}(t);
						return go.set(e, n), r.observe(e), () => {
							go.delete(e), r.unobserve(e);
						};
					}(this.node.current, o, ((e) => {
						const { isIntersecting: t } = e;
						if (this.isInView === t) return;
						if (this.isInView = t, i && !t && this.hasEnteredView) return;
						t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
						const { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(), o = t ? n : r;
						o && o(e);
					}));
				}
				mount() {
					this.startObserver();
				}
				update() {
					if ("undefined" == typeof IntersectionObserver) return;
					const { props: e, prevProps: t } = this.node;
					[
						"amount",
						"margin",
						"root"
					].some(function({ viewport: e = {} }, { viewport: t = {} } = {}) {
						return (n) => e[n] !== t[n];
					}(e, t)) && this.startObserver();
				}
				unmount() {}
			} },
			tap: { Feature: class extends Kn {
				mount() {
					const { current: e } = this.node;
					e && (this.unmount = function(e, t, n = {}) {
						const [r, i, o] = N(e, n), s = (e) => {
							const r = e.currentTarget;
							if (!U(e) || F.has(r)) return;
							F.add(r);
							const o = t(e), s = (e, t) => {
								window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", l), U(e) && F.has(r) && (F.delete(r), "function" == typeof o && o(e, { success: t }));
							}, a = (e) => {
								s(e, n.useGlobalTarget || L(r, e.target));
							}, l = (e) => {
								s(e, !1);
							};
							window.addEventListener("pointerup", a, i), window.addEventListener("pointercancel", l, i);
						};
						return r.forEach(((e) => {
							(function(e) {
								return Y.has(e.tagName) || -1 !== e.tabIndex;
							})(e) || null !== e.getAttribute("tabindex") || (e.tabIndex = 0), (n.useGlobalTarget ? window : e).addEventListener("pointerdown", s, i), e.addEventListener("focus", ((e) => ((e, t) => {
								const n = e.currentTarget;
								if (!n) return;
								const r = j((() => {
									if (F.has(n)) return;
									B(n, "down");
									const e = j((() => {
										B(n, "up");
									}));
									n.addEventListener("keyup", e, t), n.addEventListener("blur", (() => B(n, "cancel")), t);
								}));
								n.addEventListener("keydown", r, t), n.addEventListener("blur", (() => n.removeEventListener("keydown", r)), t);
							})(e, i)), i);
						})), o;
					}(e, ((e) => (fo(this.node, e, "Start"), (e, { success: t }) => fo(this.node, e, t ? "End" : "Cancel"))), { useGlobalTarget: this.node.props.globalTapTarget }));
				}
				unmount() {}
			} },
			focus: { Feature: class extends Kn {
				constructor() {
					super(...arguments), this.isActive = !1;
				}
				onFocus() {
					let e = !1;
					try {
						e = this.node.current.matches(":focus-visible");
					} catch (t) {
						e = !0;
					}
					e && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
				}
				onBlur() {
					this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
				}
				mount() {
					this.unmount = Qt(Qn(this.node.current, "focus", (() => this.onFocus())), Qn(this.node.current, "blur", (() => this.onBlur())));
				}
				unmount() {}
			} },
			hover: { Feature: class extends Kn {
				mount() {
					const { current: e } = this.node;
					e && (this.unmount = function(e, t, n = {}) {
						const [r, i, o] = N(e, n), s = O(((e) => {
							const { target: n } = e, r = t(e);
							if ("function" != typeof r || !n) return;
							const o = O(((e) => {
								r(e), n.removeEventListener("pointerleave", o);
							}));
							n.addEventListener("pointerleave", o, i);
						}));
						return r.forEach(((e) => {
							e.addEventListener("pointerenter", s, i);
						})), o;
					}(e, ((e) => (mo(this.node, e, "Start"), (e) => mo(this.node, e, "End")))));
				}
				unmount() {}
			} }
		}, wo = { layout: {
			ProjectionNode: ho,
			MeasureLayout: ii
		} }, Ao = (0, Wr.createContext)({ strict: !1 });
		var Eo = n(35446);
		const Ro = (0, Wr.createContext)({});
		function To(e) {
			return i(e.animate) || h.some(((t) => a(e[t])));
		}
		function Mo(e) {
			return Boolean(To(e) || e.variants);
		}
		function Po(e) {
			return Array.isArray(e) ? e.join(" ") : e;
		}
		var _o = n(75907);
		const So = {
			animation: [
				"animate",
				"variants",
				"whileHover",
				"whileTap",
				"exit",
				"whileInView",
				"whileFocus",
				"whileDrag"
			],
			exit: ["exit"],
			drag: ["drag", "dragControls"],
			focus: ["whileFocus"],
			hover: [
				"whileHover",
				"onHoverStart",
				"onHoverEnd"
			],
			tap: [
				"whileTap",
				"onTap",
				"onTapStart",
				"onTapCancel"
			],
			pan: [
				"onPan",
				"onPanStart",
				"onPanSessionStart",
				"onPanEnd"
			],
			inView: [
				"whileInView",
				"onViewportEnter",
				"onViewportLeave"
			],
			layout: ["layout", "layoutId"]
		}, ko = {};
		for (const e in So) ko[e] = { isEnabled: (t) => So[e].some(((e) => !!t[e])) };
		const Io = Symbol.for("motionComponentSymbol");
		function Do(e, t, n) {
			return (0, Wr.useCallback)(((r) => {
				r && e.onMount && e.onMount(r), t && (r ? t.mount(r) : t.unmount()), n && ("function" == typeof n ? n(r) : cr(n) && (n.current = r));
			}), [t]);
		}
		var No = n(86719), Oo = n(25128);
		function Lo(e, t, n, r, i) {
			var o, s;
			const { visualElement: a } = (0, Wr.useContext)(Ro), l = (0, Wr.useContext)(Ao), c = (0, Wr.useContext)(No.t), u = (0, Wr.useContext)(Eo.Q).reducedMotion, d = (0, Wr.useRef)(null);
			r = r || l.renderer, !d.current && r && (d.current = r(e, {
				visualState: t,
				parent: a,
				props: n,
				presenceContext: c,
				blockInitialAnimation: !!c && !1 === c.initial,
				reducedMotionConfig: u
			}));
			const h = d.current, p = (0, Wr.useContext)($r);
			!h || h.projection || !i || "html" !== h.type && "svg" !== h.type || function(e, t, n, r) {
				const { layoutId: i, layout: o, drag: s, dragConstraints: a, layoutScroll: l, layoutRoot: c } = t;
				e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : Vo(e.parent)), e.projection.setOptions({
					layoutId: i,
					layout: o,
					alwaysMeasureLayout: Boolean(s) || a && cr(a),
					visualElement: e,
					animationType: "string" == typeof o ? o : "both",
					initialPromotionConfig: r,
					layoutScroll: l,
					layoutRoot: c
				});
			}(d.current, n, i, p);
			const m = (0, Wr.useRef)(!1);
			(0, Wr.useInsertionEffect)((() => {
				h && m.current && h.update(n, c);
			}));
			const f = n[de], g = (0, Wr.useRef)(Boolean(f) && !(null === (o = window.MotionHandoffIsComplete) || void 0 === o ? void 0 : o.call(window, f)) && (null === (s = window.MotionHasOptimisedAnimation) || void 0 === s ? void 0 : s.call(window, f)));
			return (0, Oo.E)((() => {
				h && (m.current = !0, window.MotionIsMounted = !0, h.updateFeatures(), ti.render(h.render), g.current && h.animationState && h.animationState.animateChanges());
			})), (0, Wr.useEffect)((() => {
				h && (!g.current && h.animationState && h.animationState.animateChanges(), g.current && (queueMicrotask((() => {
					var e;
					null === (e = window.MotionHandoffMarkAsComplete) || void 0 === e || e.call(window, f);
				})), g.current = !1));
			})), h;
		}
		function Vo(e) {
			if (e) return !1 !== e.options.allowProjection ? e.projection : Vo(e.parent);
		}
		function Yo({ preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: i }) {
			var o, s;
			function l(e, o) {
				let s;
				const l = {
					...(0, Wr.useContext)(Eo.Q),
					...e,
					layoutId: Fo(e)
				}, { isStatic: c } = l, u = function(e) {
					const { initial: t, animate: n } = function(e, t) {
						if (To(e)) {
							const { initial: t, animate: n } = e;
							return {
								initial: !1 === t || a(t) ? t : void 0,
								animate: a(n) ? n : void 0
							};
						}
						return !1 !== e.inherit ? t : {};
					}(e, (0, Wr.useContext)(Ro));
					return (0, Wr.useMemo)((() => ({
						initial: t,
						animate: n
					})), [Po(t), Po(n)]);
				}(e), d = r(e, c);
				if (!c && _o.B) {
					(0, Wr.useContext)(Ao).strict;
					const e = function(e) {
						const { drag: t, layout: n } = ko;
						if (!t && !n) return {};
						const r = {
							...t,
							...n
						};
						return {
							MeasureLayout: (null == t ? void 0 : t.isEnabled(e)) || (null == n ? void 0 : n.isEnabled(e)) ? r.MeasureLayout : void 0,
							ProjectionNode: r.ProjectionNode
						};
					}(l);
					s = e.MeasureLayout, u.visualElement = Lo(i, d, l, t, e.ProjectionNode);
				}
				return (0, Hr.jsxs)(Ro.Provider, {
					value: u,
					children: [s && u.visualElement ? (0, Hr.jsx)(s, {
						visualElement: u.visualElement,
						...l
					}) : null, n(i, e, Do(d, u.visualElement, o), d, c, u.visualElement)]
				});
			}
			e && function(e) {
				for (const t in e) ko[t] = {
					...ko[t],
					...e[t]
				};
			}(e), l.displayName = `motion.${"string" == typeof i ? i : `create(${null !== (s = null !== (o = i.displayName) && void 0 !== o ? o : i.name) && void 0 !== s ? s : ""})`}`;
			const c = (0, Wr.forwardRef)(l);
			return c[Io] = i, c;
		}
		function Fo({ layoutId: e }) {
			const t = (0, Wr.useContext)(zr.L).id;
			return t && void 0 !== e ? t + "-" + e : e;
		}
		const jo = [
			"animate",
			"circle",
			"defs",
			"desc",
			"ellipse",
			"g",
			"image",
			"line",
			"filter",
			"marker",
			"mask",
			"metadata",
			"path",
			"pattern",
			"polygon",
			"polyline",
			"rect",
			"stop",
			"switch",
			"symbol",
			"svg",
			"text",
			"tspan",
			"use",
			"view"
		];
		function Bo(e) {
			return "string" == typeof e && !e.includes("-") && !!(jo.indexOf(e) > -1 || /[A-Z]/u.test(e));
		}
		var Uo = n(28601);
		const qo = (e) => (t, n) => {
			const r = (0, Wr.useContext)(Ro), i = (0, Wr.useContext)(No.t), o = () => function({ scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n }, r, i, o) {
				const s = {
					latestValues: Ho(r, i, o, e),
					renderState: t()
				};
				return n && (s.onMount = (e) => n({
					props: r,
					current: e,
					...s
				}), s.onUpdate = (e) => n(e)), s;
			}(e, t, r, i);
			return n ? o() : (0, Uo.M)(o);
		};
		function Ho(e, t, n, r) {
			const o = {}, s = r(e, {});
			for (const e in s) o[e] = li(s[e]);
			let { initial: a, animate: l } = e;
			const u = To(e), d = Mo(e);
			t && d && !u && !1 !== e.inherit && (void 0 === a && (a = t.initial), void 0 === l && (l = t.animate));
			let h = !!n && !1 === n.initial;
			h = h || !1 === a;
			const p = h ? l : a;
			if (p && "boolean" != typeof p && !i(p)) {
				const t = Array.isArray(p) ? p : [p];
				for (let n = 0; n < t.length; n++) {
					const r = c(e, t[n]);
					if (r) {
						const { transitionEnd: e, transition: t, ...n } = r;
						for (const e in n) {
							let t = n[e];
							Array.isArray(t) && (t = t[h ? t.length - 1 : 0]), null !== t && (o[e] = t);
						}
						for (const t in e) o[t] = e[t];
					}
				}
			}
			return o;
		}
		const Wo = (e, t) => t && "number" == typeof e ? t.transform(e) : e, Go = {
			x: "translateX",
			y: "translateY",
			z: "translateZ",
			transformPerspective: "perspective"
		}, zo = G.length;
		function $o(e, t, n) {
			const { style: r, vars: i, transformOrigin: o } = e;
			let s = !1, a = !1;
			for (const e in t) {
				const n = t[e];
				if (z.has(e)) s = !0;
				else if (_t(e)) i[e] = n;
				else {
					const t = Wo(n, lt[e]);
					e.startsWith("origin") ? (a = !0, o[e] = t) : r[e] = t;
				}
			}
			if (t.transform || (s || n ? r.transform = function(e, t, n) {
				let r = "", i = !0;
				for (let o = 0; o < zo; o++) {
					const s = G[o], a = e[s];
					if (void 0 === a) continue;
					let l = !0;
					if (l = "number" == typeof a ? a === (s.startsWith("scale") ? 1 : 0) : 0 === parseFloat(a), !l || n) {
						const e = Wo(a, lt[s]);
						l || (i = !1, r += `${Go[s] || s}(${e}) `), n && (t[s] = e);
					}
				}
				return r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
			}(t, e.transform, n) : r.transform && (r.transform = "none")), a) {
				const { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = o;
				r.transformOrigin = `${e} ${t} ${n}`;
			}
		}
		const Ko = {
			offset: "stroke-dashoffset",
			array: "stroke-dasharray"
		}, Xo = {
			offset: "strokeDashoffset",
			array: "strokeDasharray"
		};
		function Zo(e, t, n) {
			return "string" == typeof e ? e : je.transform(t + n * e);
		}
		function Qo(e, { attrX: t, attrY: n, attrScale: r, originX: i, originY: o, pathLength: s, pathSpacing: a = 1, pathOffset: l = 0, ...c }, u, d) {
			if ($o(e, c, d), u) return void (e.style.viewBox && (e.attrs.viewBox = e.style.viewBox));
			e.attrs = e.style, e.style = {};
			const { attrs: h, style: p, dimensions: m } = e;
			h.transform && (m && (p.transform = h.transform), delete h.transform), m && (void 0 !== i || void 0 !== o || p.transform) && (p.transformOrigin = function(e, t, n) {
				return `${Zo(t, e.x, e.width)} ${Zo(n, e.y, e.height)}`;
			}(m, void 0 !== i ? i : .5, void 0 !== o ? o : .5)), void 0 !== t && (h.x = t), void 0 !== n && (h.y = n), void 0 !== r && (h.scale = r), void 0 !== s && function(e, t, n = 1, r = 0, i = !0) {
				e.pathLength = 1;
				const o = i ? Ko : Xo;
				e[o.offset] = je.transform(-r);
				const s = je.transform(t), a = je.transform(n);
				e[o.array] = `${s} ${a}`;
			}(h, s, a, l, !1);
		}
		const Jo = (e) => "string" == typeof e && "svg" === e.toLowerCase();
		function es(e, { style: t, vars: n }, r, i) {
			Object.assign(e.style, t, i && i.getProjectionStyles(r));
			for (const t in n) e.style.setProperty(t, n[t]);
		}
		const ts = new Set([
			"baseFrequency",
			"diffuseConstant",
			"kernelMatrix",
			"kernelUnitLength",
			"keySplines",
			"keyTimes",
			"limitingConeAngle",
			"markerHeight",
			"markerWidth",
			"numOctaves",
			"targetX",
			"targetY",
			"surfaceScale",
			"specularConstant",
			"specularExponent",
			"stdDeviation",
			"tableValues",
			"viewBox",
			"gradientTransform",
			"pathLength",
			"startOffset",
			"textLength",
			"lengthAdjust"
		]);
		function ns(e, t, n, r) {
			es(e, t, void 0, r);
			for (const n in t.attrs) e.setAttribute(ts.has(n) ? n : ue(n), t.attrs[n]);
		}
		function rs(e, { layout: t, layoutId: n }) {
			return z.has(e) || e.startsWith("origin") || (t || void 0 !== n) && (!!Jr[e] || "opacity" === e);
		}
		function is(e, t, n) {
			var r;
			const { style: i } = e, o = {};
			for (const s in i) (le(i[s]) || t.style && le(t.style[s]) || rs(s, e) || void 0 !== (null === (r = null == n ? void 0 : n.getValue(s)) || void 0 === r ? void 0 : r.liveStyle)) && (o[s] = i[s]);
			return o;
		}
		function os(e, t, n) {
			const r = is(e, t, n);
			for (const n in e) (le(e[n]) || le(t[n])) && (r[-1 !== G.indexOf(n) ? "attr" + n.charAt(0).toUpperCase() + n.substring(1) : n] = e[n]);
			return r;
		}
		const ss = [
			"x",
			"y",
			"width",
			"height",
			"cx",
			"cy",
			"r"
		], as = { useVisualState: qo({
			scrapeMotionValuesFromProps: os,
			createRenderState: () => ({
				style: {},
				transform: {},
				transformOrigin: {},
				vars: {},
				attrs: {}
			}),
			onUpdate: ({ props: e, prevProps: t, current: n, renderState: r, latestValues: i }) => {
				if (!n) return;
				let o = !!e.drag;
				if (!o) {
					for (const e in i) if (z.has(e)) {
						o = !0;
						break;
					}
				}
				if (!o) return;
				let s = !t;
				if (t) for (let n = 0; n < ss.length; n++) {
					const r = ss[n];
					e[r] !== t[r] && (s = !0);
				}
				s && X.Gt.read((() => {
					!function(e, t) {
						try {
							t.dimensions = "function" == typeof e.getBBox ? e.getBBox() : e.getBoundingClientRect();
						} catch (e) {
							t.dimensions = {
								x: 0,
								y: 0,
								width: 0,
								height: 0
							};
						}
					}(n, r), X.Gt.render((() => {
						Qo(r, i, Jo(n.tagName), e.transformTemplate), ns(n, r);
					}));
				}));
			}
		}) }, ls = { useVisualState: qo({
			scrapeMotionValuesFromProps: is,
			createRenderState: () => ({
				style: {},
				transform: {},
				transformOrigin: {},
				vars: {}
			})
		}) };
		function cs(e, t, n) {
			for (const r in t) le(t[r]) || rs(r, n) || (e[r] = t[r]);
		}
		function us(e, t) {
			const n = {}, r = function(e, t) {
				const n = {};
				return cs(n, e.style || {}, e), Object.assign(n, function({ transformTemplate: e }, t) {
					return (0, Wr.useMemo)((() => {
						const n = {
							style: {},
							transform: {},
							transformOrigin: {},
							vars: {}
						};
						return $o(n, t, e), Object.assign({}, n.vars, n.style);
					}), [t]);
				}(e, t)), n;
			}(e, t);
			return e.drag && !1 !== e.dragListener && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = !0 === e.drag ? "none" : "pan-" + ("x" === e.drag ? "y" : "x")), void 0 === e.tabIndex && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
		}
		const ds = new Set([
			"animate",
			"exit",
			"variants",
			"initial",
			"style",
			"values",
			"variants",
			"transition",
			"transformTemplate",
			"custom",
			"inherit",
			"onBeforeLayoutMeasure",
			"onAnimationStart",
			"onAnimationComplete",
			"onUpdate",
			"onDragStart",
			"onDrag",
			"onDragEnd",
			"onMeasureDragConstraints",
			"onDirectionLock",
			"onDragTransitionEnd",
			"_dragX",
			"_dragY",
			"onHoverStart",
			"onHoverEnd",
			"onViewportEnter",
			"onViewportLeave",
			"globalTapTarget",
			"ignoreStrict",
			"viewport"
		]);
		function hs(e) {
			return e.startsWith("while") || e.startsWith("drag") && "draggable" !== e || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || ds.has(e);
		}
		let ps = (e) => !hs(e);
		try {
			(ms = require("@emotion/is-prop-valid").default) && (ps = (e) => e.startsWith("on") ? !hs(e) : ms(e));
		} catch (e) {}
		var ms;
		function fs(e, t, n, r) {
			const i = (0, Wr.useMemo)((() => {
				const n = {
					style: {},
					transform: {},
					transformOrigin: {},
					vars: {},
					attrs: {}
				};
				return Qo(n, t, Jo(r), e.transformTemplate), {
					...n.attrs,
					style: { ...n.style }
				};
			}), [t]);
			if (e.style) {
				const t = {};
				cs(t, e.style, e), i.style = {
					...t,
					...i.style
				};
			}
			return i;
		}
		function gs(e = !1) {
			return (t, n, r, { latestValues: i }, o) => {
				const s = (Bo(t) ? fs : us)(n, i, o, t), a = function(e, t, n) {
					const r = {};
					for (const i in e) "values" === i && "object" == typeof e.values || (ps(i) || !0 === n && hs(i) || !t && !hs(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
					return r;
				}(n, "string" == typeof t, e), l = t !== Wr.Fragment ? {
					...a,
					...s,
					ref: r
				} : {}, { children: c } = n, u = (0, Wr.useMemo)((() => le(c) ? c.get() : c), [c]);
				return (0, Wr.createElement)(t, {
					...l,
					children: u
				});
			};
		}
		function ys(e, t) {
			return function(n, { forwardMotionProps: r } = { forwardMotionProps: !1 }) {
				return Yo({
					...Bo(n) ? as : ls,
					preloadedFeatures: e,
					useRender: gs(r),
					createVisualElement: t,
					Component: n
				});
			};
		}
		const vs = { current: null }, bs = { current: !1 }, xs = [
			...Lt,
			We,
			et
		], Cs = new WeakMap(), ws = [
			"AnimationStart",
			"AnimationComplete",
			"Update",
			"BeforeLayoutMeasure",
			"LayoutMeasure",
			"LayoutAnimationStart",
			"LayoutAnimationComplete"
		];
		class As {
			scrapeMotionValuesFromProps(e, t, n) {
				return {};
			}
			constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, blockInitialAnimation: i, visualState: o }, s = {}) {
				this.current = null, this.children = new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map(), this.KeyframeResolver = Et, this.features = {}, this.valueSubscriptions = new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
					this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
				}, this.renderScheduledAt = 0, this.scheduleRender = () => {
					const e = J.now();
					this.renderScheduledAt < e && (this.renderScheduledAt = e, X.Gt.render(this.render, !1, !0));
				};
				const { latestValues: a, renderState: l, onUpdate: c } = o;
				this.onUpdate = c, this.latestValues = a, this.baseTarget = { ...a }, this.initialValues = t.initial ? { ...a } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.options = s, this.blockInitialAnimation = Boolean(i), this.isControllingVariants = To(t), this.isVariantNode = Mo(t), this.isVariantNode && (this.variantChildren = new Set()), this.manuallyAnimateOnMount = Boolean(e && e.current);
				const { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
				for (const e in d) {
					const t = d[e];
					void 0 !== a[e] && le(t) && t.set(a[e], !1);
				}
			}
			mount(e) {
				this.current = e, Cs.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach(((e, t) => this.bindToMotionValue(t, e))), bs.current || function() {
					if (bs.current = !0, _o.B) if (window.matchMedia) {
						const e = window.matchMedia("(prefers-reduced-motion)"), t = () => vs.current = e.matches;
						e.addListener(t), t();
					} else vs.current = !1;
				}(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || vs.current), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext);
			}
			unmount() {
				Cs.delete(this.current), this.projection && this.projection.unmount(), (0, X.WG)(this.notifyUpdate), (0, X.WG)(this.render), this.valueSubscriptions.forEach(((e) => e())), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
				for (const e in this.events) this.events[e].clear();
				for (const e in this.features) {
					const t = this.features[e];
					t && (t.unmount(), t.isMounted = !1);
				}
				this.current = null;
			}
			bindToMotionValue(e, t) {
				this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
				const n = z.has(e), r = t.on("change", ((t) => {
					this.latestValues[e] = t, this.props.onUpdate && X.Gt.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0);
				})), i = t.on("renderRequest", this.scheduleRender);
				let o;
				window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, (() => {
					r(), i(), o && o(), t.owner && t.stop();
				}));
			}
			sortNodePosition(e) {
				return this.current && this.sortInstanceNodePosition && this.type === e.type ? this.sortInstanceNodePosition(this.current, e.current) : 0;
			}
			updateFeatures() {
				let e = "animation";
				for (e in ko) {
					const t = ko[e];
					if (!t) continue;
					const { isEnabled: n, Feature: r } = t;
					if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)), this.features[e]) {
						const t = this.features[e];
						t.isMounted ? t.update() : (t.mount(), t.isMounted = !0);
					}
				}
			}
			triggerBuild() {
				this.build(this.renderState, this.latestValues, this.props);
			}
			measureViewportBox() {
				return this.current ? this.measureInstanceViewportBox(this.current, this.props) : {
					x: {
						min: 0,
						max: 0
					},
					y: {
						min: 0,
						max: 0
					}
				};
			}
			getStaticValue(e) {
				return this.latestValues[e];
			}
			setStaticValue(e, t) {
				this.latestValues[e] = t;
			}
			update(e, t) {
				(e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
				for (let t = 0; t < ws.length; t++) {
					const n = ws[t];
					this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
					const r = e["on" + n];
					r && (this.propEventSubscriptions[n] = this.on(n, r));
				}
				this.prevMotionValues = function(e, t, n) {
					for (const r in t) {
						const i = t[r], o = n[r];
						if (le(i)) e.addValue(r, i);
						else if (le(o)) e.addValue(r, se(i, { owner: e }));
						else if (o !== i) if (e.hasValue(r)) {
							const t = e.getValue(r);
							!0 === t.liveStyle ? t.jump(i) : t.hasAnimated || t.set(i);
						} else {
							const t = e.getStaticValue(r);
							e.addValue(r, se(void 0 !== t ? t : i, { owner: e }));
						}
					}
					for (const r in n) void 0 === t[r] && e.removeValue(r);
					return t;
				}(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue(), this.onUpdate && this.onUpdate(this);
			}
			getProps() {
				return this.props;
			}
			getVariant(e) {
				return this.props.variants ? this.props.variants[e] : void 0;
			}
			getDefaultTransition() {
				return this.props.transition;
			}
			getTransformPagePoint() {
				return this.props.transformPagePoint;
			}
			getClosestVariantNode() {
				return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
			}
			addVariantChild(e) {
				const t = this.getClosestVariantNode();
				if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e);
			}
			addValue(e, t) {
				const n = this.values.get(e);
				t !== n && (n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get());
			}
			removeValue(e) {
				this.values.delete(e);
				const t = this.valueSubscriptions.get(e);
				t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
			}
			hasValue(e) {
				return this.values.has(e);
			}
			getValue(e, t) {
				if (this.props.values && this.props.values[e]) return this.props.values[e];
				let n = this.values.get(e);
				return void 0 === n && void 0 !== t && (n = se(null === t ? void 0 : t, { owner: this }), this.addValue(e, n)), n;
			}
			readValue(e, t) {
				var n;
				let r = void 0 === this.latestValues[e] && this.current ? null !== (n = this.getBaseTargetFromProps(this.props, e)) && void 0 !== n ? n : this.readValueFromInstance(this.current, e, this.options) : this.latestValues[e];
				var i;
				return null != r && ("string" == typeof r && (Mt(r) || Ee(r)) ? r = parseFloat(r) : (i = r, !xs.find(Ot(i)) && et.test(t) && (r = dt(e, t))), this.setBaseTarget(e, le(r) ? r.get() : r)), le(r) ? r.get() : r;
			}
			setBaseTarget(e, t) {
				this.baseTarget[e] = t;
			}
			getBaseTarget(e) {
				var t;
				const { initial: n } = this.props;
				let r;
				if ("string" == typeof n || "object" == typeof n) {
					const i = c(this.props, n, null === (t = this.presenceContext) || void 0 === t ? void 0 : t.custom);
					i && (r = i[e]);
				}
				if (n && void 0 !== r) return r;
				const i = this.getBaseTargetFromProps(this.props, e);
				return void 0 === i || le(i) ? void 0 !== this.initialValues[e] && void 0 === r ? void 0 : this.baseTarget[e] : i;
			}
			on(e, t) {
				return this.events[e] || (this.events[e] = new ne()), this.events[e].add(t);
			}
			notify(e, ...t) {
				this.events[e] && this.events[e].notify(...t);
			}
		}
		class Es extends As {
			constructor() {
				super(...arguments), this.KeyframeResolver = Yt;
			}
			sortInstanceNodePosition(e, t) {
				return 2 & e.compareDocumentPosition(t) ? 1 : -1;
			}
			getBaseTargetFromProps(e, t) {
				return e.style ? e.style[t] : void 0;
			}
			removeValueFromRenderState(e, { vars: t, style: n }) {
				delete t[e], delete n[e];
			}
			handleChildMotionValue() {
				this.childSubscription && (this.childSubscription(), delete this.childSubscription);
				const { children: e } = this.props;
				le(e) && (this.childSubscription = e.on("change", ((e) => {
					this.current && (this.current.textContent = `${e}`);
				})));
			}
		}
		class Rs extends Es {
			constructor() {
				super(...arguments), this.type = "html", this.renderInstance = es;
			}
			readValueFromInstance(e, t) {
				if (z.has(t)) {
					const e = ut(t);
					return e && e.default || 0;
				}
				{
					const r = (n = e, window.getComputedStyle(n)), i = (_t(t) ? r.getPropertyValue(t) : r[t]) || 0;
					return "string" == typeof i ? i.trim() : i;
				}
				var n;
			}
			measureInstanceViewportBox(e, { transformPagePoint: t }) {
				return Yr(e, t);
			}
			build(e, t, n) {
				$o(e, t, n.transformTemplate);
			}
			scrapeMotionValuesFromProps(e, t, n) {
				return is(e, t, n);
			}
		}
		class Ts extends Es {
			constructor() {
				super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Cr;
			}
			getBaseTargetFromProps(e, t) {
				return e[t];
			}
			readValueFromInstance(e, t) {
				if (z.has(t)) {
					const e = ut(t);
					return e && e.default || 0;
				}
				return t = ts.has(t) ? t : ue(t), e.getAttribute(t);
			}
			scrapeMotionValuesFromProps(e, t, n) {
				return os(e, t, n);
			}
			build(e, t, n) {
				Qo(e, t, this.isSVGTag, n.transformTemplate);
			}
			renderInstance(e, t, n, r) {
				ns(e, t, 0, r);
			}
			mount(e) {
				this.isSVGTag = Jo(e.tagName), super.mount(e);
			}
		}
		const Ms = r(ys({
			...Zn,
			...Co,
			...po,
			...wo
		}, ((e, t) => Bo(e) ? new Ts(t) : new Rs(t, { allowProjection: e !== Wr.Fragment }))));
	},
	28099: (e, t, n) => {
		"use strict";
		n(96540);
		var r = n(38267), i = n(43874);
		n(27331), r.Ay.label.withConfig({
			displayName: "Reflect__Label",
			componentId: "sc-sg6u6m-0"
		})([
			"",
			" color:",
			";"
		], i.hS, (({ theme: e }) => e.colors.GREY_PRIMARY_70));
	},
	28415: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => p });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(71736);
		const l = "4px", c = s.Ay.div.withConfig({
			displayName: "HorizontalBar__Container",
			componentId: "sc-1exmaus-0"
		})([
			"position:relative;height:17px;width:100%;border-radius:",
			";background:",
			";"
		], l, (({ theme: e }) => e.colors.SECONDARY_TROUT_50)), u = s.Ay.div.withConfig({
			displayName: "HorizontalBar__ProgressMeter",
			componentId: "sc-1exmaus-1"
		})([
			"height:100%;width:100%;border-radius:",
			";background:",
			";background-size:calc( 100% + ",
			" * ",
			" * ",
			" ) 100%;animation:",
			" ",
			" linear infinite;clip-path:inset(0 calc(100% - var(--progress)) 0 0 round ",
			");transition:clip-path 1s;"
		], l, (({ colors: e, poleWidth: t }) => `repeating-linear-gradient(45deg,${e.map(((e, n) => `${e} calc(${t} * ${n}),${e} calc(${t} * ${n + 1})`)).join(",")})`), (({ poleWidth: e }) => e), (({ colors: e }) => e.length), Math.SQRT2, ((e) => (0, s.i7)([
			"from{background-position:calc(",
			" * ",
			" * ",
			" * -1) 0;}to{background-position:0 0;}"
		], e.poleWidth, e.colors.length, Math.SQRT2)), (({ speed: e }) => e), l), d = {
			progress: o().number.isRequired,
			colors: o().arrayOf(o().string),
			poleWidth: o().string,
			speed: o().string
		};
		function h(e) {
			const t = (0, r.useContext)(s.Dx), { colors: n = [t.colors.SUPPORT_GREEN_90, (0, a.n)(t.colors.SUPPORT_GREEN_90, (0, a.M)("white", .36))], speed: i = "0.25s", poleWidth: o = "5px", progress: l, ...d } = e;
			return r.createElement(c, d, r.createElement(u, {
				style: { "--progress": `${l}%` },
				progress: l,
				colors: n,
				poleWidth: o,
				speed: i
			}));
		}
		h.propTypes = d;
		const p = h;
	},
	28419: (e, t, n) => {
		"use strict";
		e.exports = n.p + "7f1514f3b890ca25bc5a.png";
	},
	28601: (e, t, n) => {
		"use strict";
		n.d(t, { M: () => i });
		var r = n(96540);
		function i(e) {
			const t = (0, r.useRef)(null);
			return null === t.current && (t.current = e()), t.current;
		}
	},
	29473: (e, t, n) => {
		"use strict";
		n.d(t, { L: () => r });
		const r = (0, n(96540).createContext)({});
	},
	29698: (e, t) => {
		"use strict";
		var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
		function i(e, t, r) {
			var i = null;
			if (void 0 !== r && (i = "" + r), void 0 !== t.key && (i = "" + t.key), "key" in t) for (var o in r = {}, t) "key" !== o && (r[o] = t[o]);
			else r = t;
			return t = r.ref, {
				$$typeof: n,
				type: e,
				key: i,
				ref: void 0 !== t ? t : null,
				props: r
			};
		}
		t.Fragment = r, t.jsx = i, t.jsxs = i;
	},
	29837: (e, t, n) => {
		"use strict";
		var r, i, o, s, a, l, c;
		n.d(t, {
			Xt: () => o,
			sU: () => i,
			ww: () => r
		}), function(e) {
			e.Single = "single_battery", e.SingleInterval = "single_battery_intervals", e.PrimaryAndBackup = "primary_and_backup_battery", e.LeftRightCase = "left_right_case_battery";
		}(r || (r = {})), function(e) {
			e.Unknown = "unknown", e.Connected = "connected", e.Disconnected = "not_connected", e.NotSupported = "not_supported";
		}(i || (i = {})), function(e) {
			e.RadioBtWired = "radio_bt_wired", e.LeftRightCase = "left_right_case";
		}(o || (o = {})), function(e) {
			e.SingleValue = "single_value";
		}(s || (s = {})), function(e) {
			e.Milliseconds = "ms";
		}(a || (a = {})), function(e) {
			e.Dual = "dual_endpoints";
		}(l || (l = {})), function(e) {
			e.Battery = "batteryLevels", e.Wireless = "wirelessStatus", e.Firmware = "firmwareInfo";
		}(c || (c = {}));
	},
	31574: (e, t, n) => {
		"use strict";
		e.exports = n.p + "fc5dfe66dad143e1284e.png";
	},
	32267: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var r = n(96540), i = n(38963);
		function o() {
			return o = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, o.apply(null, arguments);
		}
		function s(e) {
			return r.createElement(i.A, o({
				step: 1,
				invert: !1,
				onBeforeChange: () => {},
				onChange: () => {},
				onAfterChange: () => {}
			}, e, { orientation: "horizontal" }));
		}
	},
	34245: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(96540);
		function i() {
			return i = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, i.apply(null, arguments);
		}
		function o(e) {
			return r.createElement("svg", i({
				width: "11",
				height: "14"
			}, e, {
				viewBox: "0 0 11 14",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}), r.createElement("path", {
				d: "M10.4448 1.21011H7.40217C7.38025 0.989629 7.1948 0.817383 6.96903 0.817383H4.4727C4.24693 0.817383 4.06122 0.989629 4.03955 1.21011H0.996938C0.756301 1.21011 0.561523 1.4056 0.561523 1.64654V2.47569C0.561523 2.71689 0.756301 2.91212 0.996938 2.91212H10.4448C10.6854 2.91212 10.8802 2.71689 10.8802 2.47569V1.64654C10.8802 1.4056 10.6852 1.21011 10.4448 1.21011Z",
				fill: "currentColor"
			}), r.createElement("path", {
				d: "M1.47583 3.75049V12.7464C1.47583 12.9874 1.67061 13.1829 1.91124 13.1829H9.53327C9.77391 13.1829 9.96869 12.9874 9.96869 12.7464V3.75049H1.47583ZM4.66333 10.5024C4.66333 10.7681 4.44839 10.9836 4.18331 10.9836C3.91823 10.9836 3.7033 10.7681 3.7033 10.5024V5.73283C3.7033 5.46714 3.91798 5.25171 4.18331 5.25171C4.44839 5.25171 4.66333 5.46714 4.66333 5.73283V10.5024ZM7.74122 10.5024C7.74122 10.7681 7.52628 10.9836 7.2612 10.9836C6.99612 10.9836 6.78119 10.7681 6.78119 10.5024V5.73283C6.78119 5.46714 6.99612 5.25171 7.2612 5.25171C7.52628 5.25171 7.74122 5.46714 7.74122 5.73283V10.5024Z",
				fill: "currentColor"
			}));
		}
	},
	34247: function(e, t, n) {
		var r, i, o;
		i = [n(74692)], void 0 === (o = "function" == typeof (r = function(e) {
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
			}, r = /^(?:html)$/i, i = function(t, n) {
				n = n || (document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(t, null) : t.currentStyle);
				var r = !(!document.defaultView || !document.defaultView.getComputedStyle), i = {
					top: parseFloat(r ? n.borderTopWidth : e.css(t, "borderTopWidth")) || 0,
					left: parseFloat(r ? n.borderLeftWidth : e.css(t, "borderLeftWidth")) || 0,
					bottom: parseFloat(r ? n.borderBottomWidth : e.css(t, "borderBottomWidth")) || 0,
					right: parseFloat(r ? n.borderRightWidth : e.css(t, "borderRightWidth")) || 0
				};
				return {
					top: i.top,
					left: i.left,
					bottom: i.bottom,
					right: i.right,
					vertical: i.top + i.bottom,
					horizontal: i.left + i.right
				};
			}, o = function(t) {
				var n = t[0], o = r.test(n.nodeName), s = o ? e(window) : t;
				return {
					border: o ? {
						top: 0,
						left: 0,
						bottom: 0,
						right: 0
					} : i(n),
					scroll: {
						top: s.scrollTop(),
						left: s.scrollLeft(),
						maxtop: n.scrollHeight - n.clientHeight,
						maxleft: n.scrollWidth - n.clientWidth
					},
					scrollbar: o ? {
						right: 0,
						bottom: 0
					} : {
						right: s.innerWidth() - n.clientWidth,
						bottom: s.innerHeight() - n.clientHeight
					},
					rect: o ? {
						top: 0,
						left: 0,
						bottom: n.clientHeight,
						right: n.clientWidth
					} : n.getBoundingClientRect()
				};
			};
			e.fn.extend({ scrollintoview: function(i) {
				(i = e.extend({}, n, i)).direction = t["string" == typeof i.direction && i.direction.toLowerCase()] || t.both, "number" == typeof i.viewPadding ? i.viewPadding = {
					x: i.viewPadding,
					y: i.viewPadding
				} : "object" == typeof i.viewPadding && (null == i.viewPadding.x && (i.viewPadding.x = 0), null == i.viewPadding.y && (i.viewPadding.y = 0));
				var s = "";
				!0 === i.direction.x && (s = "horizontal"), !0 === i.direction.y && (s = s ? "both" : "vertical");
				var a = this.eq(0), l = a.parent().closest(":scrollable(" + s + ")");
				if (l.length > 0) {
					l = l.eq(0);
					var c = {
						e: o(a),
						s: o(l)
					}, u = {
						top: c.e.rect.top - (c.s.rect.top + c.s.border.top),
						bottom: c.s.rect.bottom - c.s.border.bottom - c.s.scrollbar.bottom - c.e.rect.bottom,
						left: c.e.rect.left - (c.s.rect.left + c.s.border.left),
						right: c.s.rect.right - c.s.border.right - c.s.scrollbar.right - c.e.rect.right
					}, d = {};
					if (!0 === i.direction.y && (u.top < 0 ? d.scrollTop = Math.max(0, c.s.scroll.top + u.top - i.viewPadding.y) : u.top > 0 && u.bottom < 0 && (d.scrollTop = Math.min(c.s.scroll.top + Math.min(u.top, -u.bottom) + i.viewPadding.y, c.s.scroll.maxtop))), !0 === i.direction.x && (u.left < 0 ? d.scrollLeft = Math.max(0, c.s.scroll.left + u.left - i.viewPadding.x) : u.left > 0 && u.right < 0 && (d.scrollLeft = Math.min(c.s.scroll.left + Math.min(u.left, -u.right) + i.viewPadding.x, c.s.scroll.maxleft))), e.isEmptyObject(d)) e.isFunction(i.complete) && i.complete.call(l[0]);
					else {
						var h = {}, p = l;
						function m(t) {
							e.each(h, (function(e, t) {
								Math.floor(p[e]()) != Math.floor(t) && (i.complete = null, l.stop("scrollintoview"));
							}));
						}
						r.test(l[0].nodeName) && (l = e("html,body"), p = e(window)), p.on("scroll", m), l.stop("scrollintoview").animate(d, {
							duration: i.duration,
							step: function(e, t) {
								h[t.prop] = Math.floor(e);
							},
							queue: "scrollintoview"
						}).eq(0).queue("scrollintoview", (function(t) {
							p.off("scroll", m), e.isFunction(i.complete) && i.complete.call(l[0]), t();
						})), l.dequeue("scrollintoview");
					}
				}
				return this;
			} });
			var s = {
				auto: !0,
				scroll: !0,
				visible: !1,
				hidden: !1
			};
			e.expr[":"].scrollable = e.expr.createPseudo((function(e) {
				return function(n) {
					return function(e, n) {
						n = t["string" == typeof n && n.toLowerCase()] || t.both;
						var i = document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(e, null) : e.currentStyle, o = {
							x: s[i.overflowX.toLowerCase()] || !1,
							y: s[i.overflowY.toLowerCase()] || !1,
							isRoot: r.test(e.nodeName)
						};
						if (!o.x && !o.y && !o.isRoot) return !1;
						var a = {
							height: {
								scroll: e.scrollHeight,
								client: e.clientHeight
							},
							width: {
								scroll: e.scrollWidth,
								client: e.clientWidth
							},
							scrollableX: function() {
								return (o.x || o.isRoot) && this.width.scroll > this.width.client;
							},
							scrollableY: function() {
								return (o.y || o.isRoot) && this.height.scroll > this.height.client;
							}
						};
						return n.y && a.scrollableY() || n.x && a.scrollableX();
					}(n, e);
				};
			}));
		}) ? r.apply(t, i) : r) || (e.exports = o);
	},
	34493: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => l });
		var r = n(38267), i = n(96540), o = n(28033), s = n(43874);
		const a = (0, r.Ay)(o.A).withConfig({
			displayName: "SelectDark__StyledSelect",
			componentId: "sc-lxjody-0"
		})([
			"box-sizing:border-box;.custom-select__control{margin-left:0;margin-right:0;border:1px solid ",
			";background:",
			";height:32px;padding:5px 10px;&:hover{background-color:",
			";border-color:",
			";.custom-select__single-value{}}&.custom-select__control--menu-is-open{background-color:",
			";.custom-select__single-value{}}.custom-select__value-container{",
			" margin:0;.custom-select__single-value{color:",
			";}}}.custom-select__menu{box-sizing:border-box;width:calc(100% - 2px);padding:6px;margin-left:0;margin-top:3px;background-color:",
			";.custom-select__menu-list{.custom-select__option{padding:8px 10px;color:",
			";background:none transparent;&:hover{color:",
			";background-color:",
			";}&:active{}}.custom-select__option--is-selected,.custom-select__option--is-selected:hover{color:",
			";background-color:",
			";font-weight:500;}.custom-select__option--is-disabled{color:",
			";background-color:",
			";}.custom-select__option--is-disabled:hover{color:",
			";background-color:",
			";}.custom-select__group{.custom-select__group-heading{",
			" text-transform:none;padding-left:10px;padding-top:10px;color:",
			";}.custom-select__option{padding-left:20px;}}}}"
		], (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.BLACK_PRIMARY_20), (({ theme: e }) => e.colors.BLACK_PRIMARY_50), (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.BLACK_PRIMARY_50), s.xK, (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.BLACK_PRIMARY_2), (({ theme: e }) => e.colors.GREY_PRIMARY_60), (({ theme: e }) => e.colors.GREY_PRIMARY_60), (({ theme: e }) => e.colors.SECONDARY_TROUT_10), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_30), (({ theme: e }) => e.colors.GREY_PRIMARY_20), (({ theme: e }) => e.colors.BLACK_PRIMARY_2), (({ theme: e }) => e.colors.GREY_PRIMARY_20), (({ theme: e }) => e.colors.SECONDARY_TROUT_10), s.xK, (({ theme: e }) => e.colors.GREY_PRIMARY_60));
		function l(e) {
			return i.createElement(a, e);
		}
	},
	35415: (e, t, n) => {
		"use strict";
		n.d(t, { f: () => i });
		var r = n(61786);
		function i(e) {
			return (0, r.A)({
				...e,
				openOnLeftClick: !1,
				openOnRightClick: !0
			});
		}
	},
	35446: (e, t, n) => {
		"use strict";
		n.d(t, { Q: () => r });
		const r = (0, n(96540).createContext)({
			transformPagePoint: (e) => e,
			isStatic: !1,
			reducedMotion: "never"
		});
	},
	36636: (e, t, n) => {
		"use strict";
		e.exports = n.p + "e7f6f97b7ca23967dba9.png";
	},
	36907: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(96540);
		function i() {
			return i = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, i.apply(null, arguments);
		}
		function o(e) {
			return r.createElement("svg", i({}, e, {
				xmlns: "http://www.w3.org/2000/svg",
				width: "22",
				height: "22",
				viewBox: "0 0 22 22",
				fill: "none"
			}), r.createElement("path", {
				fill: "currentColor",
				d: "M2.07088 10.9996H0C0.00105006 9.18898 0.448774 7.40661 1.30349 5.81046C2.1582 4.2143 3.3935 2.85367 4.89988 1.84916C6.40627 0.844648 8.13721 0.227292 9.93928 0.0518142C11.7413 -0.123664 13.5589 0.148156 15.2308 0.84318L14.4336 2.75948C13.0768 2.19588 11.602 1.97554 10.1397 2.11797C8.67746 2.26041 7.27288 2.76122 6.05037 3.57605C4.82786 4.39089 3.82514 5.49461 3.13101 6.78948C2.43688 8.08434 2.07275 9.53039 2.07088 10.9996Z"
			}), r.createElement("path", {
				fill: "currentColor",
				d: "M10.9992 22.0004C9.54763 22.0026 8.11018 21.716 6.77052 21.1572L7.5677 19.2409C8.92461 19.8023 10.3989 20.0209 11.8603 19.8774C13.3217 19.7339 14.7253 19.2327 15.9471 18.4181C17.1689 17.6036 18.1713 16.5006 18.8658 15.2068C19.5603 13.9129 19.9255 12.468 19.9291 10.9995H22C21.9966 13.9161 20.8365 16.7123 18.7742 18.7746C16.7119 20.8369 13.9157 21.997 10.9992 22.0004Z"
			}), r.createElement("path", {
				fill: "currentColor",
				d: "M10.9992 12.8188C12.0039 12.8188 12.8184 12.0044 12.8184 10.9996C12.8184 9.99491 12.0039 9.18042 10.9992 9.18042C9.99449 9.18042 9.18001 9.99491 9.18001 10.9996C9.18001 12.0044 9.99449 12.8188 10.9992 12.8188Z"
			}), r.createElement("path", {
				fill: "currentColor",
				d: "M10.9994 17.3808V15.3368C12.1503 15.3368 13.2541 14.88 14.0686 14.0668C14.883 13.2536 15.3413 12.1504 15.343 10.9995H17.3871C17.3854 12.6926 16.7117 14.3156 15.5139 15.5122C14.3162 16.7087 12.6924 17.3808 10.9994 17.3808Z"
			}), r.createElement("path", {
				fill: "currentColor",
				d: "M6.66363 10.9995H4.61958C4.62161 9.30808 5.29444 7.68648 6.49048 6.49044C7.68652 5.29439 9.30812 4.62156 10.9996 4.61953V6.66359C9.85024 6.66562 8.74855 7.12309 7.93584 7.9358C7.12313 8.74851 6.66566 9.8502 6.66363 10.9995Z"
			}));
		}
	},
	38116: (e, t, n) => {
		"use strict";
		n.d(t, {
			Ay: () => w,
			BD: () => b,
			Fh: () => x,
			pu: () => g,
			q7: () => m
		});
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(43874);
		function l() {
			return l = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, l.apply(null, arguments);
		}
		const c = s.Ay.ul.withConfig({
			displayName: "Menu__List",
			componentId: "sc-18v9637-0"
		})([
			"display:flex;flex-direction:column;background-color:",
			";padding:8px;list-style-type:none;border-radius:",
			"px;min-width:154px;box-shadow:0px 8px 8px rgba(0,0,0,0.25);"
		], ((e) => e.theme.colors.SECONDARY_TROUT_20), ((e) => e.theme.borderRadius)), u = s.Ay.li.withConfig({
			displayName: "Menu__StyledItem",
			componentId: "sc-18v9637-1"
		})([
			"",
			" display:flex;cursor:pointer;flex-grow:1;padding-top:8px;padding-bottom:8px;padding-left:10px;padding-right:10px;color:",
			";border-radius:",
			"px;text-align:left;align-items:center;&:hover{background-color:",
			";color:",
			";}&&:active{background-color:",
			";color:",
			";}",
			""
		], a.xK, ((e) => e.theme.colors.GREY_PRIMARY_80), ((e) => e.theme.borderRadius), ((e) => e.theme.colors.SECONDARY_TROUT_60), ((e) => e.theme.colors.GREY_PRIMARY_100), ((e) => e.theme.colors.SECONDARY_TROUT_40), ((e) => e.theme.colors.GREY_PRIMARY_80), ((e) => e.disabled && `\n    cursor: not-allowed;\n    color: ${e.theme.colors.GREY_PRIMARY_40};\n\n    &:hover {\n      ${a.xK}\n      background-color: ${e.theme.colors.SECONDARY_TROUT_20};\n      color: ${e.theme.colors.GREY_PRIMARY_40};\n    }\n\n    &&:active {\n      background-color: ${e.theme.colors.SECONDARY_TROUT_20};\n      color: ${e.theme.colors.GREY_PRIMARY_40};\n    }\n  `)), d = s.Ay.div.withConfig({
			displayName: "Menu__ItemText",
			componentId: "sc-18v9637-2"
		})(["display:flex;align-items:center;flex:1;"]), h = s.Ay.div.withConfig({
			displayName: "Menu__ItemIcon",
			componentId: "sc-18v9637-3"
		})(["display:flex;align-items:center;"]), p = {
			text: o().string.isRequired,
			onClick: o().func,
			disabled: o().bool,
			icon: o().node,
			rightIcon: o().node,
			className: o().string
		};
		function m(e) {
			const { text: t, onClick: n, disabled: i, icon: o, rightIcon: s, className: a, ...c } = e;
			return r.createElement(u, l({}, c, {
				role: "menuitem",
				tabIndex: i ? -1 : 0,
				className: a,
				disabled: i,
				onClick: n,
				onKeyDown: (e) => {
					i || "Enter" !== e.key && " " !== e.key || (e.preventDefault(), null == n || n(e));
				}
			}), o && r.createElement(h, null, o), r.createElement(d, null, t), s && r.createElement(h, null, s));
		}
		m.propTypes = p;
		const f = (0, s.Ay)(m).withConfig({
			displayName: "Menu__StyledDangerItem",
			componentId: "sc-18v9637-4"
		})([
			"color:",
			";&:hover{background-color:",
			";color:",
			";}&&:active{background-color:",
			";color:",
			";}",
			""
		], ((e) => e.theme.colors.SUPPORT_RED_80), ((e) => e.theme.colors.SUPPORT_RED_10), ((e) => e.theme.colors.SUPPORT_RED_100), ((e) => e.theme.colors.SUPPORT_RED_30), ((e) => e.theme.colors.SUPPORT_RED_100), ((e) => e.disabled && `\n    &,\n    &:hover,\n    &&:active {\n      background-color: transparent;\n      color: ${e.theme.colors.SUPPORT_RED_40};\n    }\n  `));
		function g(e) {
			return r.createElement(f, e);
		}
		const y = (0, s.Ay)(m).withConfig({
			displayName: "Menu__StyledGreenItem",
			componentId: "sc-18v9637-5"
		})([
			"&,&:hover,&&:active{color:",
			";}",
			""
		], (({ theme: e }) => e.colors.SUPPORT_GREEN_100), ((e) => e.disabled && `\n    &,\n    &:hover,\n    &&:active {\n      color: ${e.theme.colors.SUPPORT_GREEN_40};\n    }\n  `)), v = (0, s.Ay)(m).withConfig({
			displayName: "Menu__StyledRedItem",
			componentId: "sc-18v9637-6"
		})([
			"&,&:hover,&&:active{color:",
			";}",
			""
		], (({ theme: e }) => e.colors.SUPPORT_RED_100), ((e) => e.disabled && `\n    &,\n    &:hover,\n    &&:active {\n      color: ${e.theme.colors.SUPPORT_RED_40};\n    }\n  `));
		function b(e) {
			return r.createElement(y, e);
		}
		function x(e) {
			return r.createElement(v, e);
		}
		const C = {
			className: o().string,
			menuItems: o().arrayOf(o().shape(p)).isRequired,
			component: o().elementType
		};
		function w(e) {
			const { className: t, menuItems: n } = e, i = (0, r.useRef)(null);
			(0, r.useEffect)((() => {
				var e;
				const t = null === (e = i.current) || void 0 === e ? void 0 : e.querySelector("[role=\"menuitem\"]:not([tabindex=\"-1\"])");
				null == t || t.focus();
			}), []);
			const o = n.map(((e) => {
				const { text: t, component: n, disabled: i, icon: o, rightIcon: s, handler: a, ...c } = e, u = n || m;
				return r.createElement(u, l({}, c, {
					key: t,
					text: t,
					disabled: i,
					icon: o,
					rightIcon: s,
					onClick: (e) => {
						i ? e.stopPropagation() : null == a || a();
					}
				}));
			})), s = e.component || c;
			return r.createElement(s, {
				ref: i,
				className: t,
				role: "menu",
				onKeyDown: (e) => {
					var t;
					const n = Array.from((null === (t = i.current) || void 0 === t ? void 0 : t.querySelectorAll("[role=\"menuitem\"]:not([tabindex=\"-1\"])")) || []), r = n.indexOf(document.activeElement);
					var o;
					if ("ArrowDown" === e.key) e.preventDefault(), null === (o = n[(r + 1) % n.length]) || void 0 === o || o.focus();
					else if ("ArrowUp" === e.key) {
						var s;
						e.preventDefault(), null === (s = n[(r - 1 + n.length) % n.length]) || void 0 === s || s.focus();
					}
				}
			}, o);
		}
		w.propTypes = C;
	},
	38963: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => v });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(59598), l = n(43874), c = n(71736);
		function u() {
			return u = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, u.apply(null, arguments);
		}
		const d = s.Ay.div.withConfig({
			displayName: "Slider__Container",
			componentId: "sc-1dkyk4c-0"
		})(["display:grid;grid-template-columns:1fr auto;gap:4px;width:25px;height:100%;"]), h = (0, s.Ay)(a.A).withConfig({
			displayName: "Slider__StyledSlider",
			componentId: "sc-1dkyk4c-1"
		})([
			"width:",
			";height:",
			";"
		], (({ orientation: e }) => "vertical" === e ? "16px" : "100%"), (({ orientation: e }) => "horizontal" === e ? "16px" : "100%")), p = s.Ay.div.withConfig({
			displayName: "Slider__ThumbContainer",
			componentId: "sc-1dkyk4c-2"
		})(["height:auto;"]), m = s.Ay.div.withConfig({
			displayName: "Slider__GreyedOutBody",
			componentId: "sc-1dkyk4c-3"
		})(["z-index:2;height:100%;width:100%;position:absolute;top:0px;background-color:", ";"], (({ theme: e }) => (0, c.M)(e.colors.BLACK_PRIMARY_100, .5))), f = s.Ay.div.withConfig({
			displayName: "Slider__StyledThumb",
			componentId: "sc-1dkyk4c-4"
		})([
			"display:flex;justify-content:center;align-items:center;width:",
			";height:",
			";margin-top:",
			";background:",
			";box-shadow:0px 4px 4px rgba(0,0,0,0.25);border-radius:2px;position:relative;cursor:pointer;&:before{content:'';display:block;width:",
			";height:",
			";background:",
			";border-radius:1px;}.thumb.active > &:after{",
			" content:",
			";display:flex;justify-content:center;align-items:center;box-sizing:border-box;height:20px;min-width:45px;padding:4px;font-variant-numeric:tabular-nums;color:",
			";background:",
			";border-radius:4px;white-space:nowrap;position:absolute;top:-22px;}"
		], (({ orientation: e }) => "vertical" === e ? "16px" : "22px"), (({ orientation: e }) => "vertical" === e ? "22px" : "16px"), (({ orientation: e }) => "vertical" === e ? "-10px" : "auto"), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ orientation: e }) => "vertical" === e ? "10px" : "2px"), (({ orientation: e }) => "vertical" === e ? "2px" : "10px"), (({ theme: e }) => e.colors.PRIMARY_PURPLE_90), l.Pf, (({ "data-value": e }) => e ? "attr(data-value)" : ""), (({ theme: e }) => e.colors.GREY_PRIMARY_90), (({ theme: e }) => e.colors.BLACK_SECONDARY_30)), g = s.Ay.div.withConfig({
			displayName: "Slider__StyledTrack",
			componentId: "sc-1dkyk4c-5"
		})([
			"top:",
			";bottom:0;left:5px;width:",
			";height:",
			";background:",
			";"
		], (({ orientation: e }) => "vertical" === e ? "auto" : "5px"), (({ orientation: e }) => "vertical" === e ? "6px" : "auto"), (({ orientation: e }) => "horizontal" === e ? "6px" : "auto"), (({ theme: e, index: t, disabled: n }) => (0, c.M)(0 === t ? e.colors.PRIMARY_PURPLE_90 : e.colors.BLACK_PRIMARY_40, n ? .5 : 1))), y = {
			className: o().string,
			min: o().number.isRequired,
			max: o().number.isRequired,
			step: o().number.isRequired,
			invert: o().bool.isRequired,
			orientation: o().string.isRequired,
			value: o().number.isRequired,
			disabled: o().bool,
			toolTipValueConverter: o().func,
			onBeforeChange: o().func.isRequired,
			onChange: o().func.isRequired,
			onAfterChange: o().func.isRequired,
			marks: o().oneOfType([
				o().bool,
				o().number,
				o().array
			]),
			renderMark: o().func,
			"aria-label": o().string,
			"aria-labelledby": o().string,
			"aria-valuetext": o().string
		};
		function v(e) {
			const { className: t, min: n, max: i, step: o, invert: s, orientation: a, value: l, disabled: c, toolTipValueConverter: y, onBeforeChange: v, onChange: b, onAfterChange: x, marks: C, renderMark: w, "aria-label": A, "aria-labelledby": E, "aria-valuetext": R } = e, T = (0, r.useRef)(), M = (0, r.useRef)();
			return (0, r.useEffect)((() => {
				const e = () => {
					T.current && T.current.querySelector(".thumb").blur();
				};
				return document.addEventListener("mouseup", e), document.addEventListener("touchend", e), () => {
					document.removeEventListener("mouseup", e), document.removeEventListener("touchend", e);
				};
			}), []), (0, r.useEffect)((() => {
				if ("undefined" == typeof ResizeObserver) return;
				const e = new ResizeObserver((() => {
					var e;
					null === (e = M.current) || void 0 === e || e.resize();
				}));
				e.observe(T.current);
				const t = T.current;
				return () => {
					e.unobserve(t);
				};
			}), []), r.createElement(d, {
				ref: T,
				className: t,
				disabled: c
			}, r.createElement(h, {
				ref: M,
				renderTrack: (e, t) => r.createElement(g, u({}, e, {
					index: t.index,
					orientation: a,
					disabled: c
				})),
				renderThumb: (e, t) => {
					let n;
					return y && (n = y(t.valueNow)), r.createElement(p, u({}, e, c && { tabIndex: -1 }), c && r.createElement(m, { "data-test-id": "test-greyed-panel" }), r.createElement(f, {
						"data-value": n,
						orientation: a
					}));
				},
				min: n,
				max: i,
				value: l,
				step: o,
				orientation: a,
				invert: s,
				disabled: c,
				onBeforeChange: v,
				onChange: b,
				onAfterChange: x,
				marks: C,
				renderMark: w,
				ariaLabel: A,
				ariaLabelledby: E,
				ariaValuetext: R
			}));
		}
		v.propTypes = y;
	},
	39575: (e, t, n) => {
		"use strict";
		n(96540);
		var r = n(5556), i = n.n(r), o = n(38267), s = (n(46942), n(74585));
		const a = (0, o.Ay)(s.gH).withConfig({
			displayName: "MacroListItem__StyledPencil",
			componentId: "sc-ori7sn-0"
		})(["display:none;margin-right:15px;color:", ";"], (({ theme: e }) => e.colors.GREY_PRIMARY_100));
		o.Ay.li.withConfig({
			displayName: "MacroListItem__Container",
			componentId: "sc-ori7sn-1"
		})([
			"display:grid;grid-template-columns:49px 1fr;grid-gap:5px;cursor:pointer;border:1px solid transparent;border-radius:",
			"px;&.active{border:1px solid blue;& ",
			"{display:block;}}"
		], (({ theme: e }) => e.borderRadius), a), o.Ay.div.withConfig({
			displayName: "MacroListItem__Content",
			componentId: "sc-ori7sn-2"
		})([
			"display:flex;justify-content:space-between;align-items:center;border-radius:",
			"px;background-color:",
			";"
		], (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.SUPPORT_BLUE_5)), o.Ay.div.withConfig({
			displayName: "MacroListItem__ShortName",
			componentId: "sc-ori7sn-3"
		})([
			"display:flex;align-items:center;justify-content:center;height:49px;border-radius:",
			"px;background-color:",
			";"
		], (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.SUPPORT_BLUE_5)), o.Ay.div.withConfig({
			displayName: "MacroListItem__LongName",
			componentId: "sc-ori7sn-4"
		})(["display:flex;align-items:center;padding-left:14px;height:49px;"]), i().string, i().string.isRequired, i().string.isRequired, i().func.isRequired, i().bool.isRequired;
		var l = n(99888);
		o.Ay.div.withConfig({
			displayName: "MacroList__Container",
			componentId: "sc-86end-0"
		})([""]), (0, o.Ay)(l.XM).withConfig({
			displayName: "MacroList__LaunchMacroEditorButton",
			componentId: "sc-86end-1"
		})(["width:100%;margin-top:16px;"]), i().string, i().array.isRequired, i().func.isRequired;
	},
	40936: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(96540);
		function i(e, t, n) {
			return e[t] ? e[t][0] ? e[t][0][n] : e[t][n] : "contentBoxSize" === t ? e.contentRect["inlineSize" === n ? "width" : "height"] : void 0;
		}
		function o(e) {
			void 0 === e && (e = {});
			var t = e.onResize, n = (0, r.useRef)(void 0);
			n.current = t;
			var o = e.round || Math.round, s = (0, r.useRef)(), a = (0, r.useState)({
				width: void 0,
				height: void 0
			}), l = a[0], c = a[1], u = (0, r.useRef)(!1);
			(0, r.useEffect)((function() {
				return u.current = !1, function() {
					u.current = !0;
				};
			}), []);
			var d = (0, r.useRef)({
				width: void 0,
				height: void 0
			}), h = function(e, t) {
				var n = (0, r.useRef)(null), i = (0, r.useRef)(null);
				i.current = t;
				var o = (0, r.useRef)(null);
				(0, r.useEffect)((function() {
					s();
				}));
				var s = (0, r.useCallback)((function() {
					var t = o.current, r = i.current, s = t || (r ? r instanceof Element ? r : r.current : null);
					n.current && n.current.element === s && n.current.subscriber === e || (n.current && n.current.cleanup && n.current.cleanup(), n.current = {
						element: s,
						subscriber: e,
						cleanup: s ? e(s) : void 0
					});
				}), [e]);
				return (0, r.useEffect)((function() {
					return function() {
						n.current && n.current.cleanup && (n.current.cleanup(), n.current = null);
					};
				}), []), (0, r.useCallback)((function(e) {
					o.current = e, s();
				}), [s]);
			}((0, r.useCallback)((function(t) {
				return s.current && s.current.box === e.box && s.current.round === o || (s.current = {
					box: e.box,
					round: o,
					instance: new ResizeObserver((function(t) {
						var r = t[0], s = "border-box" === e.box ? "borderBoxSize" : "device-pixel-content-box" === e.box ? "devicePixelContentBoxSize" : "contentBoxSize", a = i(r, s, "inlineSize"), l = i(r, s, "blockSize"), h = a ? o(a) : void 0, p = l ? o(l) : void 0;
						if (d.current.width !== h || d.current.height !== p) {
							var m = {
								width: h,
								height: p
							};
							d.current.width = h, d.current.height = p, n.current ? n.current(m) : u.current || c(m);
						}
					}))
				}), s.current.instance.observe(t, { box: e.box }), function() {
					s.current && s.current.instance.unobserve(t);
				};
			}), [e.box, o]), e.ref);
			return (0, r.useMemo)((function() {
				return {
					ref: h,
					width: l.width,
					height: l.height
				};
			}), [
				h,
				l.width,
				l.height
			]);
		}
	},
	41533: (e, t, n) => {
		"use strict";
		n.d(t, { l: () => r });
		const r = (e) => e;
	},
	41537: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => g });
		var r = n(96540), i = n(27629), o = n(6196), s = n(39494), a = n(87788), l = n(26739), c = n(94018), u = n(38391);
		function d() {
			return d = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, d.apply(null, arguments);
		}
		const h = ({ enabledColor: e }) => r.createElement(o.A, null, r.createElement("path", {
			d: "M 3 7 C 3 4.79086 4.79086 3 7 3 H 17 C 19.2091 3 21 4.79086 21 7 V 17 C 21 19.2091 19.2091 21 17 21 H 7 C 4.79086 21 3 19.2091 3 17 V 7 Z",
			fill: e
		}), r.createElement("path", {
			d: "M 10.1625 14.3625 L 16.5188 8.00625 C 16.6688 7.85625 16.8438 7.78125 17.0438 7.78125 C 17.2438 7.78125 17.4188 7.85625 17.5688 8.00625 C 17.7188 8.15625 17.7938 8.33438 17.7938 8.54063 C 17.7938 8.74688 17.7188 8.925 17.5688 9.075 L 10.6875 15.975 C 10.5375 16.125 10.3625 16.2 10.1625 16.2 C 9.96253 16.2 9.78753 16.125 9.63753 15.975 L 6.41253 12.75 C 6.26253 12.6 6.19066 12.4219 6.19691 12.2156 C 6.20316 12.0094 6.28128 11.8313 6.43128 11.6813 C 6.58128 11.5313 6.75941 11.4563 6.96566 11.4563 C 7.17191 11.4563 7.35003 11.5313 7.50003 11.6813 L 10.1625 14.3625 Z",
			fill: u.ct.text.primary
		})), p = r.createElement(o.A, null, r.createElement("path", {
			d: "M 7 4 H 17 C 18.6569 4 20 5.34315 20 7 V 17 C 20 18.6569 18.6569 20 17 20 H 7 C 5.34315 20 4 18.6569 4 17 V 7 C 4 5.34315 5.34315 4 7 4 Z",
			stroke: u.ct.state.transparent.border,
			strokeWidth: "2",
			fill: "none"
		})), m = ({ enabledColor: e }) => r.createElement(o.A, null, r.createElement("path", {
			d: "M 3 7 C 3 4.79086 4.79086 3 7 3 H 17 C 19.2091 3 21 4.79086 21 7 V 17 C 21 19.2091 19.2091 21 17 21 H 7 C 4.79086 21 3 19.2091 3 17 V 7 Z",
			fill: e
		}), r.createElement("path", {
			d: "M 7.5 12.75 C 7.2875 12.75 7.10937 12.6781 6.96562 12.5344 C 6.82187 12.3906 6.75 12.2125 6.75 12 C 6.75 11.7875 6.82187 11.6094 6.96562 11.4656 C 7.10937 11.3219 7.2875 11.25 7.5 11.25 H 16.5 C 16.7125 11.25 16.8906 11.3219 17.0344 11.4656 C 17.1781 11.6094 17.25 11.7875 17.25 12 C 17.25 12.2125 17.1781 12.3906 17.0344 12.5344 C 16.8906 12.6781 16.7125 12.75 16.5 12.75 H 7.5 Z",
			fill: u.ct.text.primary
		})), f = (0, l.Ay)(i.A)((() => ({
			padding: "4px",
			width: "32px",
			height: "32px",
			"& .MuiSvgIcon-root": {
				width: "24px",
				height: "24px"
			},
			"&.MuiTouchRipple-root": { color: u.ct.state.transparent.hover },
			"&:active .MuiTouchRipple-root": { color: u.ct.state.transparent.hover },
			"&.Mui-disabled": { filter: "brightness(60%)" }
		})));
		function g({ label: e = "", checked: t = !1, onChange: n = () => {}, disabled: i = !1, indeterminate: o = !1, brandVariant: l = u.bo.PURPLE, ...g }) {
			const y = (0, u.Rw)(l);
			return r.createElement(a.A, {
				control: r.createElement(f, d({
					checked: t,
					onChange: n,
					disabled: i,
					indeterminate: o,
					checkedIcon: r.createElement(h, { enabledColor: y.enabled }),
					icon: p,
					indeterminateIcon: r.createElement(m, { enabledColor: y.enabled })
				}, g)),
				label: r.createElement(s.A, {
					component: "span",
					sx: {
						...c.mP,
						color: i ? u.ct.text.tertiary : u.ct.text.primary
					}
				}, e),
				sx: {
					gap: "3px",
					marginLeft: "-5px"
				}
			});
		}
	},
	44494: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => m });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(43874), l = n(46942), c = n.n(l);
		function u() {
			return u = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, u.apply(null, arguments);
		}
		const d = {
			className: o().string,
			selectedEQTab: o().string.isRequired,
			setSelectedEQTab: o().func.isRequired,
			isSyncMode: o().bool,
			dongleBluetoothTab: o().array.isRequired
		}, h = s.Ay.div.withConfig({
			displayName: "DongleBluetoothOptions__Container",
			componentId: "sc-lxa07l-0"
		})(["display:flex;flex-direction:row;background:", ";padding:1px;margin-right:20px;border-radius:2px;"], (({ theme: e }) => e.colors.BLACK_PRIMARY_40)), p = s.Ay.input.attrs({ type: "button" }).withConfig({
			displayName: "DongleBluetoothOptions__StyledInput",
			componentId: "sc-lxa07l-1"
		})([
			"min-width:105px !important;appearance:none;outline:none;height:26px !important;display:block;align-items:center;margin:1px;padding:1px;box-sizing:border-box;overflow:hidden;text-align:center;",
			" color:",
			";text-overflow:ellipsis;padding:5px 10px;&:not(:disabled){cursor:pointer;border:1px solid ",
			";background-color:",
			";&:before{background-color:",
			";}&:hover{box-shadow:0 0 0 1px ",
			";border:1px solid ",
			";background-color:",
			";}&:hover:before{background-color:",
			";}&:hover:active{background-color:",
			";}}&.selected{background-color:",
			";color:",
			";border-radius:2px;&:hover{background-color:",
			";}&:hover:active{background-color:",
			";}}&:disabled{cursor:not-allowed;border:1px solid ",
			";background-color:",
			";opacity:0.5;&:before{background-color:",
			";}&.selected{border:1px solid ",
			";background-color:",
			";}}&:before{content:'';box-shadow:0px 4px 4px rgba(0,0,0,0.25);transition:width 100ms ease;}"
		], a.Pf, (({ theme: e }) => e.colors.GREY_PRIMARY_80), (({ theme: e }) => e.colors.BLACK_PRIMARY_40), (({ theme: e }) => e.colors.BLACK_PRIMARY_40), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_60), (({ theme: e }) => e.colors.GREY_SECONDARY_90), (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.GREY_PRIMARY_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_60), (({ theme: e }) => e.colors.PRIMARY_PURPLE_20), (({ theme: e }) => e.colors.BLACK_PRIMARY_40), (({ theme: e }) => e.colors.BLACK_PRIMARY_40), (({ theme: e }) => e.colors.GREY_SECONDARY_50), (({ theme: e }) => e.colors.PRIMARY_PURPLE_50), (({ theme: e }) => e.colors.PRIMARY_PURPLE_50));
		function m(e) {
			const { className: t, selectedEQTab: n, isSyncMode: i = !1, dongleBluetoothTab: o, setSelectedEQTab: s } = e, a = o.map(((e) => ({
				value: e.label,
				isSelected: n == e.id,
				onClick: () => {
					s(e.id);
				},
				disabled: i
			})));
			return r.createElement(h, { "data-test-id": "dongleBluetoothOptions-mainContainer" }, a.map(((e) => r.createElement(p, u({
				className: c()(`${t} option option-${e.value}`, { selected: e.isSelected }),
				value: e.value
			}, e, { key: e.value })))));
		}
		m.propTypes = d;
	},
	44656: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var r = n(38267), i = n(56443), o = n(87345);
		const s = (0, r.Ay)(i.A).withConfig({
			displayName: "SmallNegativeButton",
			componentId: "sc-1oi5fdv-0"
		})(["", ""], o.Ee);
	},
	45368: (e, t, n) => {
		"use strict";
		n.d(t, { O: () => o });
		var r = n(96540), i = n(6196);
		function o(e) {
			return r.createElement(i.A, e, r.createElement("path", { d: "M3.54545 6.96699C6.00818 4.72524 9.99818 4.72524 12.4545 6.96699L11.1818 8.12852C9.42545 6.52561 6.57455 6.52561 4.81818 8.12852L3.54545 6.96699Z" }), r.createElement("path", { d: "M1 4.64393C4.86909 1.11869 11.1373 1.11869 15 4.64393L13.7273 5.80546C10.5645 2.91906 5.43545 2.91906 2.27273 5.80546L1 4.64393Z" }), r.createElement("path", { d: "M4.24509 9.65554H5.02789V11.8499C5.02789 12.0963 4.96341 12.3119 4.83445 12.4967C4.7067 12.6815 4.52772 12.8256 4.29752 12.9289C4.06732 13.0312 3.79916 13.0824 3.49303 13.0824C3.18569 13.0824 2.91692 13.0312 2.68673 12.9289C2.45653 12.8256 2.27755 12.6815 2.14979 12.4967C2.02204 12.3119 1.95816 12.0963 1.95816 11.8499V9.65554H2.74096V11.7889C2.74096 11.9176 2.77169 12.0319 2.83316 12.132C2.89583 12.2321 2.98382 12.3108 3.09711 12.368C3.2104 12.4252 3.34237 12.4538 3.49303 12.4538C3.64489 12.4538 3.77686 12.4252 3.88895 12.368C4.00224 12.3108 4.08962 12.2321 4.15108 12.132C4.21376 12.0319 4.24509 11.9176 4.24509 11.7889V9.65554Z" }), r.createElement("path", { d: "M6.50536 13.0345L5.44596 9.65554H6.30107L6.91393 12.0034H6.94467L7.6208 9.65554H8.35298L9.02731 12.0083H9.05985L9.67271 9.65554H10.5278L9.46843 13.0345H8.70551L8.00045 10.8253H7.97153L7.26827 13.0345H6.50536Z" }), r.createElement("path", { d: "M10.9468 13.0345V9.65554H12.4292C12.7016 9.65554 12.9288 9.69239 13.1108 9.76608C13.2928 9.83978 13.4296 9.94207 13.5212 10.073C13.6128 10.2028 13.6586 10.3523 13.6586 10.5217C13.6586 10.6537 13.6296 10.7698 13.5718 10.8699C13.5139 10.9689 13.4344 11.0503 13.3332 11.1141C13.2331 11.1768 13.1186 11.2213 12.9897 11.2477V11.2807C13.1307 11.2862 13.2627 11.3225 13.3856 11.3896C13.5097 11.4567 13.6104 11.5507 13.6875 11.6717C13.7646 11.7916 13.8032 11.9346 13.8032 12.1007C13.8032 12.28 13.7544 12.44 13.6568 12.5808C13.5603 12.7205 13.4175 12.831 13.2283 12.9124C13.0391 12.9938 12.8059 13.0345 12.5287 13.0345H10.9468ZM11.7296 12.4505H12.3678C12.5859 12.4505 12.745 12.4125 12.845 12.3366C12.9451 12.2596 12.9951 12.1573 12.9951 12.0297C12.9951 11.9363 12.9704 11.8538 12.921 11.7823C12.8716 11.7108 12.8011 11.6547 12.7095 11.614C12.6191 11.5733 12.5112 11.5529 12.3858 11.5529H11.7296V12.4505ZM11.7296 11.0695H12.3099C12.4172 11.0695 12.5124 11.0525 12.5956 11.0184C12.6799 10.9832 12.7462 10.9337 12.7944 10.8699C12.8438 10.8061 12.8685 10.7296 12.8685 10.6405C12.8685 10.5184 12.8209 10.42 12.7257 10.3452C12.6317 10.2704 12.4979 10.233 12.3244 10.233H11.7296V11.0695Z" }));
		}
	},
	46212: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(96540);
		function i() {
			return i = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, i.apply(null, arguments);
		}
		function o(e) {
			return r.createElement("svg", i({
				width: "11",
				height: "11"
			}, e, {
				viewBox: "0 0 11 11",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}), r.createElement("path", {
				d: "M0.487305 8.0256V10.1086H2.57035L8.71394 3.96505L6.6309 1.88201L0.487305 8.0256ZM10.3248 2.35416C10.5415 2.13753 10.5415 1.78758 10.3248 1.57094L9.02501 0.27112C8.80837 0.0544834 8.45842 0.0544834 8.24178 0.27112L7.22526 1.28765L9.3083 3.37069L10.3248 2.35416Z",
				fill: "currentColor"
			}));
		}
	},
	47841: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8m0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4z" }), "SyncOutlined");
	},
	50023: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M20 9c-.04-4.39-3.6-7.93-8-7.93S4.04 4.61 4 9v6c0 4.42 3.58 8 8 8s8-3.58 8-8zm-2 0h-5V3.16c2.81.47 4.96 2.9 5 5.84m-7-5.84V9H6c.04-2.94 2.19-5.37 5-5.84M18 15c0 3.31-2.69 6-6 6s-6-2.69-6-6v-4h12z" }), "MouseOutlined");
	},
	50204: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(38267);
		const i = (0, r.AH)(["& *"]), o = (0, r.AH)(["&:active,&:focus,&:focus-visible,&:focus-within,&:hover,&:target,&:visited"]), s = (0, r.AH)(["&::after,&::backdrop,&::before,&::cue,&::cue-region,&::first-letter,&::first-line,&::file-selector-button,&::grammar-error,&::marker,&::part(*),&::placeholder,&::selection,&::slotted(*),&::spelling-error,&::target-text"]), a = (0, r.AH)([
			"all:initial;",
			",",
			"{all:initial;}",
			"{all:initial;",
			",",
			"{all:initial;}}"
		], i, s, o, i, s);
	},
	50430: (e, t, n) => {
		"use strict";
		n.d(t, { Ay: () => b });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a), c = n(2543), u = n(43874), d = n(23778);
		function h() {
			return h = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, h.apply(null, arguments);
		}
		const p = s.Ay.div.withConfig({
			displayName: "Fader__Container",
			componentId: "sc-13bv536-0"
		})([
			"height:",
			"px;position:relative;width:",
			"px;"
		], (({ height: e }) => e), (({ width: e }) => e)), m = (0, s.Ay)(d.Cu).withConfig({
			displayName: "Fader__GainRangeInput",
			componentId: "sc-13bv536-1"
		})([
			"&&&{transform:rotate(270deg) translateX(-100%);transform-origin:top left;&.focus,&:focus{background-color:",
			";outline:1px solid ",
			";}}"
		], (({ theme: e }) => e.colors.BLACK_PRIMARY_100), (({ theme: e }) => e.colors.BRAND_ORANGE)), f = s.Ay.label.withConfig({
			displayName: "Fader__FrequencyLabel",
			componentId: "sc-13bv536-2"
		})([
			"&&&{all:unset;",
			" align-items:center;color:",
			";display:flex;justify-content:center;left:2px;position:absolute;text-align:center;top:2px;width:calc(100% - 4px);}"
		], u.xK, (({ theme: e }) => e.colors.GREY_PRIMARY_70)), g = s.Ay.input.attrs({ type: "number" }).withConfig({
			displayName: "Fader__GainNumberInput",
			componentId: "sc-13bv536-3"
		})([
			"&&&{all:unset;",
			" align-items:center;border-radius:",
			"px;bottom:2px;color:",
			";justify-content:center;left:2px;position:absolute;text-align:center;width:calc(100% - 4px);&.focus,&:focus{background-color:",
			";}}"
		], u.xK, (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.GREY_PRIMARY_70), (({ theme: e }) => e.colors.GREY_PRIMARY_20)), y = {
			className: o().string,
			frequency: o().number.isRequired,
			gain: o().number.isRequired,
			gainStep: o().number,
			height: o().number,
			id: o().string,
			maxGain: o().number,
			minGain: o().number,
			name: o().string,
			onGainChanged: o().func.isRequired,
			width: o().number,
			isDisabled: o().bool
		};
		function v(e) {
			const { className: t, frequency: n, gain: i, id: o, onGainChanged: s, gainStep: a = .5, height: u = 160, maxGain: d = 12, minGain: y = -12, width: v = 40, isDisabled: b = !1 } = e, [x, C] = (0, r.useState)(!1), [w, A] = (0, r.useState)(i);
			return (0, r.useEffect)((() => {
				A(i);
			}), [i]), r.createElement(p, {
				className: t,
				height: u,
				onBlur: () => {
					const e = Math.floor(w / a) * a;
					A(e), s(e), C(!1);
				},
				onFocus: () => {
					C(!0);
				},
				width: v
			}, r.createElement(m, h({
				className: l()({ focus: x }),
				id: `${o}-range-input`,
				max: d,
				height: v,
				min: y,
				name: `${o}-range-input`,
				onChange: (e) => {
					const t = e.target.valueAsNumber;
					A(t), s(t);
				},
				padding: 32,
				value: w,
				step: a,
				width: u
			}, b && { tabIndex: "-1" })), r.createElement(f, { htmlFor: `${o}-range-input` }, ((e) => e < 1e3 ? `${e}` : `${Math.trunc(e / 1e3)}K`)(n)), r.createElement(g, {
				className: l()({ focus: x }),
				id: `${o}-number-input`,
				max: d,
				min: y,
				name: `${o}-number-input`,
				onChange: (e) => {
					if ("" === e.target.value) return void e.preventDefault();
					const t = (0, c.clamp)(e.target.valueAsNumber, y, d);
					A(t);
				},
				step: a,
				tabIndex: -1,
				value: w,
				onKeyDown: (e) => {
					"Enter" !== e.key && "Escape" !== e.key || e.target.blur();
				}
			}));
		}
		v.propTypes = y;
		const b = v;
	},
	50472: (e, t, n) => {
		"use strict";
		e.exports = n.p + "2130848be5ac8e334477.png";
	},
	54461: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => A });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a), c = n(61990), u = n(2543);
		const d = {
			className: o().string,
			onMouseDown: o().func,
			fillColor: o().string.isRequired,
			lineColor: o().string.isRequired
		};
		function h(e) {
			return r.createElement("g", { transform: "translate(-9, -14)" }, r.createElement("svg", {
				width: "17",
				height: "25",
				viewBox: "0 0 17 25",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}, r.createElement("g", {
				className: e.className,
				onMouseDown: e.onMouseDown
			}, r.createElement("path", {
				d: "M6.87284 3C7.64264 1.66667 9.56714 1.66667 10.3369 3L14.6086 10.3988C14.9785 11.0395 14.9645 11.8321 14.5722 12.4593L10.3005 19.289C9.51709 20.5416 7.69269 20.5416 6.90924 19.289L2.63756 12.4593C2.24524 11.8321 2.23123 11.0395 2.60115 10.3988L6.87284 3Z",
				fill: e.fillColor
			}), r.createElement("line", {
				x1: "8.65015",
				y1: "15.2134",
				x2: "8.65015",
				y2: "7.00005",
				stroke: e.lineColor
			}), r.createElement("line", {
				x1: "6.15015",
				y1: "14.2134",
				x2: "6.15015",
				y2: "8.34671",
				stroke: e.lineColor
			}), r.createElement("line", {
				x1: "11.1501",
				y1: "14.0801",
				x2: "11.1501",
				y2: "8.21341",
				stroke: e.lineColor
			}))));
		}
		h.propTypes = d;
		var p = n(94542);
		const m = s.Ay.svg.withConfig({
			displayName: "CPIRange__SVGBody",
			componentId: "sc-iutvtl-0"
		})(["width:100%;height:100%;"]), f = s.Ay.rect.withConfig({
			displayName: "CPIRange__Slider",
			componentId: "sc-iutvtl-1"
		})(["fill-opacity:0;cursor:pointer;&.dragging{cursor:grabbing;}"]), g = s.Ay.rect.withConfig({
			displayName: "CPIRange__Range",
			componentId: "sc-iutvtl-2"
		})(["fill:black;&.dragging{pointer-events:none;}"]), y = s.Ay.rect.withConfig({
			displayName: "CPIRange__FilledRange",
			componentId: "sc-iutvtl-3"
		})(["fill:#303030;&.dragging{pointer-events:none;}"]), v = s.Ay.path.withConfig({
			displayName: "CPIRange__TickMark",
			componentId: "sc-iutvtl-4"
		})(["stroke:#cccccc;stroke-width:1;pointer-events:none;"]), b = s.Ay.text.withConfig({
			displayName: "CPIRange__TickText",
			componentId: "sc-iutvtl-5"
		})(["text-anchor:middle;pointer-events:none;fill:#cccccc;"]), x = (0, s.Ay)((function(e) {
			return h({
				...e,
				fillColor: "#A5A7AA",
				lineColor: "#5C5C5C"
			});
		})).withConfig({
			displayName: "CPIRange__StyledInactiveStop",
			componentId: "sc-iutvtl-6"
		})(["cursor:grab;"]), C = (0, s.Ay)((function(e) {
			return h({
				...e,
				fillColor: "#E54628",
				lineColor: "#FFA680"
			});
		})).withConfig({
			displayName: "CPIRange__StyledActiveStop",
			componentId: "sc-iutvtl-7"
		})(["cursor:grabbing;pointer-events:none;"]), w = {
			width: o().number.isRequired,
			height: o().number.isRequired,
			value: o().number.isRequired,
			onDrag: o().func.isRequired,
			onDragEnd: o().func.isRequired,
			displayLevels: o().array.isRequired,
			ticks: o().array.isRequired
		};
		function A(e) {
			const [t, n] = (0, r.useState)(!1), i = (0, r.useRef)(null);
			let o = e.width - 25;
			o < 0 && (o = 0);
			const s = o - 10, a = (0, c.A)().domain([10, s]).range(e.displayLevels), d = a.invertExtent(e.value)[0], h = `translate(${d}, 4)`, w = (0, u.throttle)(((t) => {
				e.onDrag(a(t.x));
			})), A = (e) => {
				if (!t) return w.cancel(), void E(e);
				w(e);
			}, E = function(t) {
				w.flush(), n(!1), e.onDragEnd(a(t.x));
			}, R = (0, p.i3)({
				onDragStart: () => n(!0),
				onDrag: A,
				onDragEnd: E,
				dragBoundaryContainerRef: i
			}), T = (0, p.i3)({
				onDragStart: (e) => {
					n(!0), w(e);
				},
				onDrag: A,
				onDragEnd: E,
				dragBoundaryContainerRef: i
			}), M = r.createElement("g", { transform: h }, t ? r.createElement(C, null) : r.createElement(x, { onMouseDown: R })), P = "translate(0, 25)", _ = l()({ dragging: t }), S = e.ticks.map(((e) => {
				const t = a.invertExtent(e);
				return t[0] || console.error(`unable to invert value ${e}, is it a valid position?`), r.createElement("g", {
					transform: `translate(${t[0]}, 0)`,
					key: t[0]
				}, r.createElement(v, { d: "M 0 -2 V 5" }), r.createElement(b, { transform: "translate(0, 25)" }, e));
			}));
			return r.createElement(m, null, r.createElement("g", { transform: P }, S, r.createElement(g, {
				height: "3px",
				width: `${o}px`,
				rx: "10px",
				ry: "10px",
				className: t ? "dragging" : null
			}), r.createElement(y, {
				height: "3px",
				width: `${d}px`,
				rx: "10px",
				ry: "10px",
				className: t ? "dragging" : null
			})), r.createElement(f, {
				id: "cpi-slider",
				width: "100%",
				height: "100%",
				className: _,
				onMouseDown: (e) => {
					T(e);
				},
				ref: i
			}), r.createElement("g", { transform: P }, M));
		}
		A.propTypes = w;
	},
	54496: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => x });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a), c = n(43874);
		const u = s.Ay.li.withConfig({
			displayName: "PillRadioButton__Container",
			componentId: "sc-1mdk38k-0"
		})(["flex:1 1 0px;"]), d = s.Ay.div.withConfig({
			displayName: "PillRadioButton__Button",
			componentId: "sc-1mdk38k-1"
		})([
			"",
			" display:flex;align-items:center;justify-content:center;border:3px solid ",
			";border-radius:",
			"px;color:",
			";cursor:pointer;padding-top:10px;padding-bottom:10px;min-width:80px;&.selected{color:",
			";border-color:",
			";}&:hover:not(.selected){background-color:",
			";color:",
			";}"
		], c.q2, (({ theme: e }) => e.colors.GREY_SECONDARY_40), (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.GREY_PRIMARY_60), (({ theme: e }) => e.colors.GREY_SECONDARY_90), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ theme: e }) => e.colors.BLACK_PRIMARY_70), (({ theme: e }) => e.colors.GREY_PRIMARY_100)), h = {
			className: o().string,
			selected: o().bool.isRequired,
			children: o().node.isRequired,
			onClick: o().func.isRequired
		};
		function p(e) {
			return r.createElement(u, null, r.createElement(d, {
				className: l()({ selected: e.selected }, e.className),
				onClick: e.onClick
			}, e.children));
		}
		p.propTypes = h;
		const m = s.Ay.ul.withConfig({
			displayName: "PillRadioToggle__Container",
			componentId: "sc-1va1fdj-0"
		})(["display:inline-flex;flex-direction:row;flex:1;padding:0;margin:0;list-style:none;border-radius:4px;background-color:transparent;"]), f = (0, s.Ay)(p).withConfig({
			displayName: "PillRadioToggle__PillButton",
			componentId: "sc-1va1fdj-1"
		})(["padding-top:7px;padding-bottom:7px;&.selected{border:3px solid ", ";}"], (({ theme: e }) => e.colors.GREY_SECONDARY_100)), g = (0, s.Ay)(f).withConfig({
			displayName: "PillRadioToggle__LeftButton",
			componentId: "sc-1va1fdj-2"
		})(["&,&.selected{border-right:none;}border-radius:27.5px 0 0 27.5px;"]), y = (0, s.Ay)(f).withConfig({
			displayName: "PillRadioToggle__RightButton",
			componentId: "sc-1va1fdj-3"
		})(["&,&.selected{border-left:none;}border-radius:0 27.5px 27.5px 0;"]), v = s.Ay.div.withConfig({
			displayName: "PillRadioToggle__Divider",
			componentId: "sc-1va1fdj-4"
		})(["width:3px;background-color:", ";"], (({ theme: e }) => e.colors.GREY_SECONDARY_100)), b = {
			className: o().string,
			onSelect: o().func.isRequired,
			selectedId: o().oneOfType([o().string, o().number]).isRequired,
			items: function(e, t, n) {
				if (!Array.isArray(e[t]) || 2 != e[t].length) return new Error(`${t} needs to be an array of two items`);
			}
		};
		function x(e) {
			const [t, n] = e.items;
			return r.createElement(m, { className: e.className }, r.createElement(g, {
				key: t.id,
				selected: t.id === e.selectedId,
				onClick: () => e.onSelect(t.id)
			}, t.content), r.createElement(v, null), r.createElement(y, {
				key: n.id,
				selected: n.id === e.selectedId,
				onClick: () => e.onSelect(n.id)
			}, n.content));
		}
		x.propTypes = b;
	},
	55964: (e, t, n) => {
		"use strict";
		n.d(t, {
			VY: () => o,
			Y3: () => s.A
		});
		var r = n(38267), i = n(43874);
		const o = r.Ay.span.withConfig({
			displayName: "Description",
			componentId: "sc-1ewgfne-0"
		})([
			"",
			" margin:0 auto 22px 0;color:",
			";"
		], i.q2, (({ theme: e }) => e.colors.GREY_PRIMARY_80));
		n(52085);
		var s = n(56397);
		n(86434), n(17110);
	},
	57487: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => h });
		var r = n(96540), i = n(38267), o = n(48283), s = n(43874);
		function a() {
			return a = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, a.apply(null, arguments);
		}
		const l = i.Ay.div.withConfig({
			displayName: "NamedInput__Container",
			componentId: "sc-1652rky-0"
		})(["position:relative;"]), c = i.Ay.input.withConfig({
			displayName: "NamedInput__Input",
			componentId: "sc-1652rky-1"
		})([
			"",
			" border-radius:",
			"px;color:",
			";background-color:",
			";caret-color:",
			";width:100%;margin-top:5px;padding-left:22px;padding-top:20px;padding-bottom:20px;border:none;box-shadow:0 0 0 1px ",
			";box-sizing:border-box;&:hover{box-shadow:0 0 0 2px ",
			";}&:disabled{border-color:",
			";box-shadow:0 0 0 1px ",
			";background-color:",
			";color:",
			";cursor:not-allowed;&::placeholder{font-style:italic;color:",
			";}}&:invalid,&&.invalid{box-shadow:0 0 0 2px ",
			";}&&.valid{background:url(",
			");background-size:11px 8px;background-repeat:no-repeat;background-position:right 23px bottom 50%;&:focus{box-shadow:0 0 0 1px ",
			";}}&:focus{box-shadow:0 0 0 2px ",
			";background-color:",
			";&::placeholder{color:",
			";}outline:none;}&::placeholder{color:",
			";}"
		], s.q2, (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.GREY_PRIMARY_100), (({ theme: e }) => e.colors.GREY_PRIMARY_10), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_50), (({ theme: e }) => e.colors.SECONDARY_TROUT_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_50), (({ theme: e }) => e.colors.SECONDARY_TROUT_50), (({ theme: e }) => e.colors.BLACK_PRIMARY_100), (({ theme: e }) => e.colors.GREY_PRIMARY_40), (({ theme: e }) => e.colors.GREY_PRIMARY_40), (({ theme: e }) => e.colors.SUPPORT_RED_100), o, (({ theme: e }) => e.colors.SUPPORT_GREEN_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100), (({ theme: e }) => e.colors.SECONDARY_TROUT_30), (({ theme: e }) => e.colors.GREY_PRIMARY_30), (({ theme: e }) => e.colors.GREY_PRIMARY_60)), u = i.Ay.label.withConfig({
			displayName: "NamedInput__Label",
			componentId: "sc-1652rky-2"
		})([
			"",
			" border-radius:",
			"px;position:absolute;left:16px;top:-3px;padding-left:8px;padding-right:8px;padding-bottom:4px;text-transform:uppercase;color:",
			";background-color:",
			";&:focus{border-color:",
			";}"
		], s.Pf, (({ theme: e }) => e.borderRadius), (({ theme: e }) => e.colors.GREY_PRIMARY_70), (({ theme: e }) => e.colors.BLACK_PRIMARY_100), (({ theme: e }) => e.colors.PRIMARY_PURPLE_100)), d = ({ className: e, name: t, displayName: n, invalid: i, ...o }) => {
			const s = (0, r.useRef)(null);
			return (0, r.useEffect)((() => {
				s.current && s.current.setCustomValidity(i || "");
			}), [s, i]), r.createElement(l, { className: e }, r.createElement(u, { htmlFor: t }, n), r.createElement(c, a({}, o, {
				ref: s,
				id: t,
				name: t
			})));
		}, h = r.memo(d);
	},
	58282: (e, t, n) => {
		"use strict";
		e.exports = n.p + "b9c9b9cc8d28708964ab.png";
	},
	58634: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => b });
		var r = n(96540), i = n(39494), o = n(26739), s = n(94018), a = n(10843), l = n(59636), c = n(37786), u = n(88629), d = n(38391), h = n(26829);
		function p() {
			return p = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, p.apply(null, arguments);
		}
		const m = (0, o.Ay)(a.A)((() => ({
			width: "100%",
			background: d.ct.state.transparent.enabled,
			boxShadow: "none",
			"&::before": { display: "none" },
			"&.Mui-disabled": { background: d.ct.state.transparent.disabled }
		}))), f = (0, o.Ay)(l.A)((() => ({
			gap: h.A["spacing-sixteen"],
			minHeight: "unset",
			paddingTop: h.A["spacing-eight"],
			paddingBottom: h.A["spacing-eight"],
			paddingLeft: h.A["spacing-sixteen"],
			paddingRight: h.A["spacing-sixteen"],
			"&.Mui-expanded": { minHeight: "unset" },
			"& .MuiAccordionSummary-content": {
				margin: 0,
				"&.Mui-expanded": { margin: 0 }
			}
		}))), g = (0, o.Ay)(c.A)((() => ({
			paddingTop: h.A["spacing-eight"],
			paddingBottom: h.A["spacing-sixteen"],
			paddingLeft: h.A["spacing-sixteen"],
			paddingRight: h.A["spacing-sixteen"],
			boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25)"
		}))), y = (0, o.Ay)(i.A)((() => ({
			...s.mP,
			color: d.ct.text.primary
		}))), v = (0, o.Ay)("div")((() => ({
			display: "flex",
			alignItems: "center",
			gap: h.A["spacing-four"]
		}))), b = function({ headerText: e, details: t, headerIcon: n, headerTextStyle: i, disabled: o, ...s }) {
			return r.createElement(m, p({
				className: "steelForge-accordion",
				square: !0,
				disabled: o
			}, s), r.createElement(f, { expandIcon: r.createElement(u.A, null) }, r.createElement(v, null, n, r.createElement(y, { style: {
				color: o ? d.ct.text.tertiary : d.ct.text.primary,
				...i
			} }, e))), r.createElement(g, null, t));
		};
	},
	60405: (e, t, n) => {
		"use strict";
		e.exports = n.p + "f7efba5aa586a187c5ac.png";
	},
	60809: (e, t, n) => {
		"use strict";
		n.d(t, { j: () => o });
		var r = n(96540), i = n(6196);
		function o(e) {
			return r.createElement(i.A, e, r.createElement("path", { d: "M17.3346 21.3133C17.5166 21.3133 17.7115 21.3133 17.9194 21.2744C19.0241 21.1314 19.9077 20.7675 20.5575 20.1956C21.8441 19.0649 22 17.3233 22 15.9326C22 14.5419 20.6485 13.0473 18.9721 12.6313C20.0247 13.7491 20.9344 14.9968 20.5315 17.0893C20.3236 18.1551 18.8941 19.2858 17.1007 19.2858C16.4899 19.2858 15.8922 19.1558 15.3204 18.8959C15.3204 18.8959 14.6706 19.1428 14.4497 19.2208C14.2417 19.2988 14.0208 19.3898 13.7869 19.4678C14.2547 20.0916 15.4113 21.3003 17.3346 21.3003L17.3346 21.3133Z" }), r.createElement("path", { d: "M10.252 5.30129C9.71922 5.17132 9.2124 5.35328 9.12144 5.7042C9.04346 6.05511 9.40733 6.44502 9.94015 6.57499C10.473 6.70496 10.9798 6.52301 11.0707 6.17209C11.1487 5.82117 10.7848 5.43126 10.252 5.30129ZM10.0051 6.32805C9.66724 6.25007 9.44632 6.00313 9.4983 5.79517C9.55028 5.57423 9.86218 5.47025 10.2001 5.54823C10.5379 5.62621 10.7589 5.87316 10.7069 6.08111C10.6549 6.30206 10.343 6.40603 10.0051 6.32805Z" }), r.createElement("path", { d: "M10.1224 5.82091C10.0185 5.79491 9.92751 5.8209 9.91451 5.89889C9.90151 5.96387 9.96649 6.04185 10.0705 6.05485C10.1744 6.08084 10.2654 6.05485 10.2784 5.97687C10.2914 5.91188 10.2264 5.8339 10.1224 5.82091Z" }), r.createElement("path", { d: "M12.3185 4.50853C11.6558 3.28681 10.3432 2.85791 9.32959 2.85791C8.39392 2.85791 7.83512 3.36479 7.36728 3.91067C6.89945 4.45654 6.62655 5.0674 6.62655 5.54829C6.62655 6.58805 8.21198 7.69279 9.75844 8.62858C11.5258 9.69433 13.0073 10.2532 13.5531 10.2532C13.956 10.2532 14.4238 10.1362 14.4238 9.57736C14.4238 8.73256 13.3582 6.41909 12.3055 4.49553L12.3185 4.50853ZM8.92673 4.46954C9.08268 4.50853 9.18664 4.61251 9.16065 4.71648C9.13466 4.82046 8.99171 4.87245 8.83576 4.83345C8.67982 4.79446 8.57586 4.69049 8.60185 4.58651C8.62784 4.48254 8.77079 4.43055 8.92673 4.46954ZM9.8624 6.93897C9.10867 6.75701 8.56286 6.26312 8.54987 5.75624L8.14701 5.66526C7.99106 5.62627 7.8871 5.5223 7.91309 5.41832C7.93908 5.31434 8.08203 5.26236 8.23798 5.30135L8.64083 5.39233C8.84876 5.01541 9.42056 4.80746 10.0573 4.87245L10.1223 4.61251C10.1483 4.50853 10.2912 4.45654 10.4472 4.49553C10.6031 4.53452 10.7071 4.6385 10.6811 4.74248L10.6161 5.00242C11.3049 5.26236 11.7597 5.79523 11.6428 6.28912C11.5128 6.84799 10.7201 7.13392 9.8624 6.92597L9.8624 6.93897Z" }), r.createElement("path", { d: "M18.0753 12.4366L18.0623 12.4366C17.9843 12.3586 17.9064 12.2676 17.8284 12.1897C17.8024 12.1637 17.7764 12.1377 17.7374 12.0987C16.9707 11.3059 16.4509 10.799 16.048 10.2141C15.7361 9.73322 15.4762 9.22633 15.2423 8.45951C14.6965 6.7569 13.7738 5.43121 13.202 4.37845C12.3183 2.75383 10.6419 2 8.97853 2C7.15917 2 5.82064 3.23472 4.87198 4.87234C4.07926 6.22403 2.62377 8.83642 2.15593 11.1109C2.06497 11.5658 1.99999 12.0207 1.99999 12.4366C1.99999 14.932 3.83234 19.533 10.0311 19.533C11.3047 19.533 12.3313 19.312 13.241 19.0131C13.6049 18.8961 13.9428 18.7791 14.2677 18.6492C14.5925 18.5322 14.9174 18.4022 15.2293 18.2852C17.4385 19.377 19.6478 18.0253 19.8817 16.8426C20.2845 14.802 19.3229 13.7233 18.0753 12.4366ZM13.163 14.1522C13.163 13.9832 13.306 13.8403 13.4749 13.8403C13.6439 13.8403 13.7868 13.9832 13.7868 14.1522C13.7868 14.3212 13.6439 14.4641 13.4749 14.4641C13.306 14.4641 13.163 14.3212 13.163 14.1522ZM14.1507 13.8793C13.9818 13.8793 13.8388 13.7363 13.8388 13.5673C13.8388 13.3984 13.9818 13.2554 14.1507 13.2554C14.3196 13.2554 14.4626 13.3984 14.4626 13.5673C14.4626 13.7363 14.3196 13.8793 14.1507 13.8793ZM14.7485 14.3602C14.7485 14.5291 14.6055 14.6721 14.4366 14.6721C14.2677 14.6721 14.1247 14.5291 14.1247 14.3602C14.1247 14.1912 14.2677 14.0482 14.4366 14.0482C14.6055 14.0482 14.7485 14.1912 14.7485 14.3602ZM6.7693 3.54664C7.36709 2.81881 8.06885 2.24694 9.19945 2.24694C10.486 2.24694 12.0194 2.81881 12.8122 4.24848C13.5919 5.69115 15.2033 8.86242 15.2033 10.0581C15.2033 11.0329 14.2677 11.1369 13.9038 11.1369C13.1371 11.1369 11.3567 10.3961 9.51134 9.27832C7.66599 8.16058 5.87262 6.91287 5.87262 5.57418C5.87262 4.93732 6.2235 4.1835 6.7693 3.54664Z" }));
		}
	},
	60882: (e, t, n) => {
		"use strict";
		n.d(t, {
			_: () => s,
			x: () => o
		});
		var r = n(5556), i = n.n(r);
		const o = i().shape({
			hue: i().number,
			saturation: i().number,
			lightness: i().number
		}), s = i().objectOf(i().shape({ tabs: i().shape({
			animation: i().shape({ speed_spinner: i().exact({
				max: i().number,
				min: i().number
			}) }),
			color: i().shape({
				brightness_spinner: i().exact({
					max: i().number,
					min: i().number
				}),
				color_palette: i().exact({ num_colors: i().number })
			})
		}) }));
	},
	61990: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(67562), i = n(52016), o = n(12902), s = n(99065);
		function a() {
			var e, t = [], n = [], l = [];
			function c() {
				var e = 0, i = Math.max(1, n.length);
				for (l = new Array(i - 1); ++e < i;) l[e - 1] = (0, r.Z4)(t, e / i);
				return u;
			}
			function u(t) {
				return null == t || isNaN(t = +t) ? e : n[(0, i.Ay)(l, t)];
			}
			return u.invertExtent = function(e) {
				var r = n.indexOf(e);
				return r < 0 ? [NaN, NaN] : [r > 0 ? l[r - 1] : t[0], r < l.length ? l[r] : t[t.length - 1]];
			}, u.domain = function(e) {
				if (!arguments.length) return t.slice();
				t = [];
				for (let n of e) null == n || isNaN(n = +n) || t.push(n);
				return t.sort(o.A), c();
			}, u.range = function(e) {
				return arguments.length ? (n = Array.from(e), c()) : n.slice();
			}, u.unknown = function(t) {
				return arguments.length ? (e = t, u) : e;
			}, u.quantiles = function() {
				return l.slice();
			}, u.copy = function() {
				return a().domain(t).range(n).unknown(e);
			}, s.C.apply(u, arguments);
		}
	},
	62156: (e, t, n) => {
		"use strict";
		e.exports = n.p + "9d92ababd0de088c10ad.png";
	},
	62605: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var r = n(38267), i = n(75291), o = n(87345);
		const s = (0, r.Ay)(i.A).withConfig({
			displayName: "NormalTransparentButton",
			componentId: "sc-wp45ex-0"
		})(["", ""], o.zb);
	},
	62913: (e, t, n) => {
		"use strict";
		e.exports = n.p + "983b199fa9fd1a30afac.svg";
	},
	63774: (e, t, n) => {
		"use strict";
		n.d(t, {
			RV: () => a.A,
			XI: () => o.A,
			a5: () => c.A,
			fT: () => r.A,
			i3: () => l.A,
			m_: () => i.A,
			sr: () => u.A,
			vt: () => s.A
		});
		var r = n(10596), i = n(13435), o = n(38074), s = n(50792), a = n(97122), l = n(76001), c = n(74497), u = n(17583);
	},
	64360: (e, t, n) => {
		"use strict";
		n.d(t, {
			H: () => l,
			j: () => a
		});
		var r = n(96540), i = r.createContext(void 0), o = r.createContext(!1);
		function s(e) {
			return e && "undefined" != typeof window ? (window.ReactQueryClientContext || (window.ReactQueryClientContext = i), window.ReactQueryClientContext) : i;
		}
		var a = function() {
			var e = r.useContext(s(r.useContext(o)));
			if (!e) throw new Error("No QueryClient set, use QueryClientProvider to set one");
			return e;
		}, l = function(e) {
			var t = e.client, n = e.contextSharing, i = void 0 !== n && n, a = e.children;
			r.useEffect((function() {
				return t.mount(), function() {
					t.unmount();
				};
			}), [t]);
			var l = s(i);
			return r.createElement(o.Provider, { value: i }, r.createElement(l.Provider, { value: t }, a));
		};
	},
	65373: (e, t, n) => {
		"use strict";
		n.d(t, { C: () => h });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(76502);
		function l() {
			return l = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, l.apply(null, arguments);
		}
		const c = s.Ay.input.attrs({ type: "range" }).withConfig({
			displayName: "SliderWithMiddleFill__StyledRangeInput",
			componentId: "sc-19ay0ag-0"
		})([
			"&&&{all:unset;box-sizing:border-box;height:",
			"px;padding:0 ",
			"px;position:relative;-webkit-appearance:none;width:",
			"px;&:before{background-color:",
			";border-radius:5px;box-shadow:0px 0px 0px 1px rgba(255,255,255,0.02);content:'';display:block;height:",
			"px;position:absolute;top:50%;transform:translateY(-50%);width:",
			"px;z-index:-1;}&:after{background-color:",
			";content:'';display:block;height:",
			"px;left:",
			"px;position:absolute;top:50%;transform:translateY(-50%);width:",
			"px;z-index:-1;}&::-webkit-slider-runnable-track{background-color:transparent;cursor:pointer;height:100%;width:100%;}&::-webkit-slider-thumb{background:",
			";border-radius:50%;box-shadow:-4px 0px 4px rgba(0,0,0,0.25);cursor:grab;height:",
			"px;left:",
			"px;position:absolute;top:50%;transform:translateY(-50%);-webkit-appearance:none;width:",
			"px;}}"
		], (({ height: e }) => e), (({ padding: e }) => e), (({ width: e }) => e), (({ theme: e }) => e.colors.BLACK_PRIMARY_2), (({ trackHeight: e }) => e), (({ trackWidth: e }) => e), (({ theme: e }) => e.colors.BRAND_ORANGE), (({ trackHeight: e }) => e), (({ fillLeft: e }) => e), (({ fillWidth: e }) => e), (({ theme: e }) => e.colors.GREY_SECONDARY_100), (({ thumbHeight: e }) => e), (({ thumbLeft: e }) => e), (({ thumbWidth: e }) => e)), u = {
			height: o().number,
			id: o().string,
			key: o().string,
			max: o().number.isRequired,
			min: o().number.isRequired,
			name: o().string,
			onChange: o().func,
			onWheel: o().func,
			padding: o().number,
			thumbHeight: o().number,
			thumbWidth: o().number,
			trackHeight: o().number,
			value: o().number.isRequired,
			width: o().number
		}, d = (e) => {
			const { max: t, min: n, value: i, height: o = 40, width: s = 160, padding: u = 0, thumbHeight: d = 15, thumbWidth: h = 15, trackHeight: p = 6, ...m } = e, f = ((e, t, n) => (0, a.A)().domain([t, n]).range([0, 100])(e))(i, n, t), g = ((e, t, n) => (0, a.A)().domain([t, n]).range([-100, 100])(e))(i, n, t), y = ((e, t) => t - 2 * e)(u, s), v = ((e, t) => e / 2 * Math.abs(t / 100))(y, g), b = ((e, t, n) => n ? Math.max(0, e / 2 - t) : e / 2)(s, v, g < 0), x = ((e, t, n, r) => (0, a.A)().domain([0, t]).range([e - n / 2, e + t - n / 2])(r / 100 * t))(u, y, h, f);
			return r.createElement(c, l({}, m, {
				padding: u,
				width: s,
				min: n,
				max: t,
				value: i,
				height: o,
				thumbHeight: d,
				thumbWidth: h,
				trackHeight: p,
				fillLeft: b,
				fillWidth: v,
				thumbLeft: x,
				trackWidth: y
			}));
		};
		d.propTypes = u;
		const h = d;
	},
	66221: (e, t, n) => {
		"use strict";
		n.d(t, { N: () => y });
		var r = n(74848), i = n(96540), o = n(29473), s = n(28601), a = n(86719), l = n(35446);
		class c extends i.Component {
			getSnapshotBeforeUpdate(e) {
				const t = this.props.childRef.current;
				if (t && e.isPresent && !this.props.isPresent) {
					const e = this.props.sizeRef.current;
					e.height = t.offsetHeight || 0, e.width = t.offsetWidth || 0, e.top = t.offsetTop, e.left = t.offsetLeft;
				}
				return null;
			}
			componentDidUpdate() {}
			render() {
				return this.props.children;
			}
		}
		function u({ children: e, isPresent: t }) {
			const n = (0, i.useId)(), o = (0, i.useRef)(null), s = (0, i.useRef)({
				width: 0,
				height: 0,
				top: 0,
				left: 0
			}), { nonce: a } = (0, i.useContext)(l.Q);
			return (0, i.useInsertionEffect)((() => {
				const { width: e, height: r, top: i, left: l } = s.current;
				if (t || !o.current || !e || !r) return;
				o.current.dataset.motionPopId = n;
				const c = document.createElement("style");
				return a && (c.nonce = a), document.head.appendChild(c), c.sheet && c.sheet.insertRule(`\n          [data-motion-pop-id="${n}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${r}px !important;\n            top: ${i}px !important;\n            left: ${l}px !important;\n          }\n        `), () => {
					document.head.removeChild(c);
				};
			}), [t]), (0, r.jsx)(c, {
				isPresent: t,
				childRef: o,
				sizeRef: s,
				children: i.cloneElement(e, { ref: o })
			});
		}
		const d = ({ children: e, initial: t, isPresent: n, onExitComplete: o, custom: l, presenceAffectsLayout: c, mode: d }) => {
			const p = (0, s.M)(h), m = (0, i.useId)(), f = (0, i.useCallback)(((e) => {
				p.set(e, !0);
				for (const e of p.values()) if (!e) return;
				o && o();
			}), [p, o]), g = (0, i.useMemo)((() => ({
				id: m,
				initial: t,
				isPresent: n,
				custom: l,
				onExitComplete: f,
				register: (e) => (p.set(e, !1), () => p.delete(e))
			})), c ? [Math.random(), f] : [n, f]);
			return (0, i.useMemo)((() => {
				p.forEach(((e, t) => p.set(t, !1)));
			}), [n]), i.useEffect((() => {
				!n && !p.size && o && o();
			}), [n]), "popLayout" === d && (e = (0, r.jsx)(u, {
				isPresent: n,
				children: e
			})), (0, r.jsx)(a.t.Provider, {
				value: g,
				children: e
			});
		};
		function h() {
			return new Map();
		}
		var p = n(89120);
		const m = (e) => e.key || "";
		function f(e) {
			const t = [];
			return i.Children.forEach(e, ((e) => {
				(0, i.isValidElement)(e) && t.push(e);
			})), t;
		}
		var g = n(25128);
		const y = ({ children: e, custom: t, initial: n = !0, onExitComplete: a, presenceAffectsLayout: l = !0, mode: c = "sync", propagate: u = !1 }) => {
			const [h, y] = (0, p.xQ)(u), v = (0, i.useMemo)((() => f(e)), [e]), b = u && !h ? [] : v.map(m), x = (0, i.useRef)(!0), C = (0, i.useRef)(v), w = (0, s.M)((() => new Map())), [A, E] = (0, i.useState)(v), [R, T] = (0, i.useState)(v);
			(0, g.E)((() => {
				x.current = !1, C.current = v;
				for (let e = 0; e < R.length; e++) {
					const t = m(R[e]);
					b.includes(t) ? w.delete(t) : !0 !== w.get(t) && w.set(t, !1);
				}
			}), [
				R,
				b.length,
				b.join("-")
			]);
			const M = [];
			if (v !== A) {
				let e = [...v];
				for (let t = 0; t < R.length; t++) {
					const n = R[t], r = m(n);
					b.includes(r) || (e.splice(t, 0, n), M.push(n));
				}
				return "wait" === c && M.length && (e = M), T(f(e)), void E(v);
			}
			const { forceRender: P } = (0, i.useContext)(o.L);
			return (0, r.jsx)(r.Fragment, { children: R.map(((e) => {
				const i = m(e), o = !(u && !h) && (v === R || b.includes(i));
				return (0, r.jsx)(d, {
					isPresent: o,
					initial: !(x.current && !n) && void 0,
					custom: o ? void 0 : t,
					presenceAffectsLayout: l,
					mode: c,
					onExitComplete: o ? void 0 : () => {
						if (!w.has(i)) return;
						w.set(i, !0);
						let e = !0;
						w.forEach(((t) => {
							t || (e = !1);
						})), e && (null == P || P(), T(C.current), u && (null == y || y()), a && a());
					},
					children: e
				}, i);
			})) });
		};
	},
	66320: (e, t, n) => {
		"use strict";
		e.exports = n.p + "df1d1e4570dbe8e4948c.png";
	},
	66582: (e, t, n) => {
		"use strict";
		e.exports = n.p + "6a1cbddf44834852b1d2.png";
	},
	67362: (e, t, n) => {
		"use strict";
		e.exports = n.p + "38c0baa8cb43673a3fa7.png";
	},
	67562: (e, t, n) => {
		"use strict";
		function r(e, t) {
			let n;
			if (void 0 === t) for (const t of e) null != t && (n < t || void 0 === n && t >= t) && (n = t);
			else {
				let r = -1;
				for (let i of e) null != (i = t(i, ++r, e)) && (n < i || void 0 === n && i >= i) && (n = i);
			}
			return n;
		}
		function i(e, t) {
			let n;
			if (void 0 === t) for (const t of e) null != t && (n > t || void 0 === n && t >= t) && (n = t);
			else {
				let r = -1;
				for (let i of e) null != (i = t(i, ++r, e)) && (n > i || void 0 === n && i >= i) && (n = i);
			}
			return n;
		}
		n.d(t, {
			Ay: () => u,
			Z4: () => d
		});
		var o = n(12902);
		function s(e, t) {
			return (null == e || !(e >= e)) - (null == t || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
		}
		function a(e, t, n = 0, r = 1 / 0, i) {
			if (t = Math.floor(t), n = Math.floor(Math.max(0, n)), r = Math.floor(Math.min(e.length - 1, r)), !(n <= t && t <= r)) return e;
			for (i = void 0 === i ? s : function(e = o.A) {
				if (e === o.A) return s;
				if ("function" != typeof e) throw new TypeError("compare is not a function");
				return (t, n) => {
					const r = e(t, n);
					return r || 0 === r ? r : (0 === e(n, n)) - (0 === e(t, t));
				};
			}(i); r > n;) {
				if (r - n > 600) {
					const o = r - n + 1, s = t - n + 1, l = Math.log(o), c = .5 * Math.exp(2 * l / 3), u = .5 * Math.sqrt(l * c * (o - c) / o) * (s - o / 2 < 0 ? -1 : 1);
					a(e, t, Math.max(n, Math.floor(t - s * c / o + u)), Math.min(r, Math.floor(t + (o - s) * c / o + u)), i);
				}
				const o = e[t];
				let s = n, c = r;
				for (l(e, n, t), i(e[r], o) > 0 && l(e, n, r); s < c;) {
					for (l(e, s, c), ++s, --c; i(e[s], o) < 0;) ++s;
					for (; i(e[c], o) > 0;) --c;
				}
				0 === i(e[n], o) ? l(e, n, c) : (++c, l(e, c, r)), c <= t && (n = c + 1), t <= c && (r = c - 1);
			}
			return e;
		}
		function l(e, t, n) {
			const r = e[t];
			e[t] = e[n], e[n] = r;
		}
		var c = n(83131);
		function u(e, t, n) {
			if ((o = (e = Float64Array.from((0, c.n)(e, n))).length) && !isNaN(t = +t)) {
				if (t <= 0 || o < 2) return i(e);
				if (t >= 1) return r(e);
				var o, s = (o - 1) * t, l = Math.floor(s), u = r(a(e, l).subarray(0, l + 1));
				return u + (i(e.subarray(l + 1)) - u) * (s - l);
			}
		}
		function d(e, t, n = c.A) {
			if ((r = e.length) && !isNaN(t = +t)) {
				if (t <= 0 || r < 2) return +n(e[0], 0, e);
				if (t >= 1) return +n(e[r - 1], r - 1, e);
				var r, i = (r - 1) * t, o = Math.floor(i), s = +n(e[o], o, e);
				return s + (+n(e[o + 1], o + 1, e) - s) * (i - o);
			}
		}
	},
	67941: (e, t, n) => {
		"use strict";
		n.d(t, { o: () => h });
		var r = n(74848), i = n(96540), o = n(29473);
		const s = (0, i.createContext)(null);
		var a = n(25128), l = n(10104);
		const c = (e) => !e.isLayoutDirty && e.willUpdate(!1);
		function u() {
			const e = new Set(), t = new WeakMap(), n = () => e.forEach(c);
			return {
				add: (r) => {
					e.add(r), t.set(r, r.addEventListener("willUpdate", n));
				},
				remove: (r) => {
					e.delete(r);
					const i = t.get(r);
					i && (i(), t.delete(r)), n();
				},
				dirty: n
			};
		}
		const d = (e) => !0 === e, h = ({ children: e, id: t, inherit: n = !0 }) => {
			const c = (0, i.useContext)(o.L), h = (0, i.useContext)(s), [p, m] = function() {
				const e = function() {
					const e = (0, i.useRef)(!1);
					return (0, a.E)((() => (e.current = !0, () => {
						e.current = !1;
					})), []), e;
				}(), [t, n] = (0, i.useState)(0), r = (0, i.useCallback)((() => {
					e.current && n(t + 1);
				}), [t]);
				return [(0, i.useCallback)((() => l.Gt.postRender(r)), [r]), t];
			}(), f = (0, i.useRef)(null), g = c.id || h;
			null === f.current && (((e) => d(!0 === e) || "id" === e)(n) && g && (t = t ? g + "-" + t : g), f.current = {
				id: t,
				group: d(n) && c.group || u()
			});
			const y = (0, i.useMemo)((() => ({
				...f.current,
				forceRender: p
			})), [m]);
			return (0, r.jsx)(o.L.Provider, {
				value: y,
				children: e
			});
		};
	},
	68273: (e, t, n) => {
		"use strict";
		n.d(t, { V: () => o });
		var r = n(96540), i = n(6196);
		function o(e) {
			return r.createElement(i.A, e, r.createElement("path", {
				fillRule: "evenodd",
				clipRule: "evenodd",
				d: "M6.00001 6C3.79087 6 2 7.79086 2 10L2 10.8L22 10.8L22 10C22 7.79086 20.2091 6 18 6L6.00001 6ZM22 13.2L2 13.2L2 14C2 16.2091 3.79086 18 6 18L18 18C20.2091 18 22 16.2091 22 14L22 13.2Z"
			}));
		}
	},
	68671: (e, t, n) => {
		"use strict";
		n.d(t, { l: () => r.A });
		var r = n(28033);
		n(34493);
	},
	69325: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => d });
		var r = n(5556), i = n.n(r), o = n(96540), s = n(34493), a = n(38267), l = n(27331);
		const c = (0, a.Ay)(s.A).withConfig({
			displayName: "ColorShiftEffectSelect__EffectSelect",
			componentId: "sc-e8qy60-0"
		})(["", " input[type='text']{box-shadow:none;}"], ((e) => !0 !== e.disabled ? "z-index: 2;" : "")), u = {
			className: i().string,
			effect: i().string.isRequired,
			effects: i().array.isRequired,
			onChange: i().func.isRequired,
			EFFECTS: i().object.isRequired,
			EFFECT_TO_LOCALIZATION_KEY_MAPPINGS: i().object.isRequired,
			disabled: i().bool
		};
		function d(e) {
			const t = (0, l.o)(), n = e.effects.map(((n) => ({
				label: t.getText(e.EFFECT_TO_LOCALIZATION_KEY_MAPPINGS[n]),
				value: n
			}))), r = {
				label: t.getText(e.EFFECT_TO_LOCALIZATION_KEY_MAPPINGS[e.EFFECTS.MIXED]),
				value: e.EFFECTS.MIXED
			}, i = e.effect === e.EFFECTS.MIXED ? r : (s = e.effect, n.find(((e) => e.value === s)));
			var s;
			return o.createElement(c, {
				className: e.className,
				value: i,
				options: n,
				onChange: (t) => {
					e.onChange(t.value);
				},
				disabled: e.disabled
			});
		}
		d.propTypes = u;
	},
	70051: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(96540), i = n(5556);
		function o() {
			return o = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, o.apply(null, arguments);
		}
		const s = { className: n.n(i)().string };
		function a(e) {
			return r.createElement("svg", o({}, e, {
				width: "15",
				height: "8",
				viewBox: "0 0 15 8",
				xmlns: "http://www.w3.org/2000/svg"
			}), r.createElement("path", {
				d: "M9.23047 7.04015V0.660151C9.23047 0.410151 9.51047 0.270151 9.71047 0.420151L13.9905 3.61015C14.1505 3.73015 14.1505 3.97015 13.9905 4.09015L9.72047 7.28015C9.52047 7.43015 9.23047 7.29015 9.23047 7.04015Z",
				fill: "currentColor"
			}), r.createElement("path", {
				d: "M4.36006 0H5.79006C5.96006 0 6.09006 0.14 6.09006 0.3V7.39C6.09006 7.56 5.95006 7.69 5.79006 7.69H4.36006C4.19006 7.69 4.06006 7.55 4.06006 7.39V0.3C4.06006 0.14 4.19006 0 4.36006 0Z",
				fill: "currentColor"
			}), r.createElement("path", {
				d: "M0.3 0H1.73C1.9 0 2.03 0.14 2.03 0.3V7.39C2.03 7.56 1.89 7.69 1.73 7.69H0.3C0.13 7.69 0 7.55 0 7.39V0.3C0 0.14 0.14 0 0.3 0Z",
				fill: "currentColor"
			}));
		}
		a.propTypes = s;
	},
	70259: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => c });
		var r = n(96540), i = n(27331), o = n(28764), s = n(38267);
		const a = s.Ay.div.withConfig({
			displayName: "ForceFirmwareUpdateModal__TextContainer",
			componentId: "sc-1k7ktfi-0"
		})(["display:flex;align-items:flex-start;"]), l = s.Ay.p.withConfig({
			displayName: "ForceFirmwareUpdateModal__Description",
			componentId: "sc-1k7ktfi-1"
		})(["margin:0;"]), c = function(e) {
			const { description: t, isOpen: n, onUpdateFirmwareClick: s, onCancel: c, routingFromEngine: u = !0, withCloseButton: d = !1 } = e, h = (0, i.o)();
			return r.createElement(o.lG, {
				isOpen: n,
				onClose: c,
				onSecondaryButtonClick: c,
				onPrimaryButtonClick: s,
				title: h.getText("main.firmwareUpdateRequired"),
				withCloseButton: d,
				primaryButtonLabel: u ? h.getText("main.updateFirmware") : h.getText("main.goToEngine"),
				secondaryButtonLabel: h.getText("common.cancel"),
				secondaryButtonStyle: o.Ak.OUTLINE,
				primaryButtonStyle: o.Ak.CONTAINED
			}, r.createElement(a, null, r.createElement(l, null, t ?? h.getText("main.firmwareUpdateRequiredText"))));
		};
	},
	71367: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(96540);
		const i = n(38267).Ay.button.withConfig({
			displayName: "PlusButton__Button",
			componentId: "sc-9gyzjw-0"
		})(["&&&{font-family:Arial,Helvetica,sans-serif;font-weight:bold;font-size:19px;color:#666666;text-align:center;background:transparent;border:1px solid #666666;border-radius:2px;background-image:none;line-height:unset;min-width:auto;margin:inherit;padding:inherit;box-shadow:none;height:30px;&:disabled{cursor:not-allowed;border:1px solid #333333;color:#333333;&:hover{border:1px solid #333333;color:#333333;background:transparent;}}&:hover,&:hover &:active{border:1px solid #ccc;color:#ccc;background:transparent;background-image:none;}}"]);
		function o(e) {
			return r.createElement(i, e, r.createElement("strong", null, "+"));
		}
	},
	71850: (e, t, n) => {
		"use strict";
		n.r(t), n.d(t, {
			scaleBand: () => c,
			scaleDiverging: () => pn,
			scaleDivergingLog: () => mn,
			scaleDivergingPow: () => gn,
			scaleDivergingSqrt: () => yn,
			scaleDivergingSymlog: () => fn,
			scaleIdentity: () => m,
			scaleImplicit: () => a,
			scaleLinear: () => h.A,
			scaleLog: () => f.A,
			scaleOrdinal: () => l,
			scalePoint: () => d,
			scalePow: () => R,
			scaleQuantile: () => _.A,
			scaleQuantize: () => S.A,
			scaleRadial: () => P,
			scaleSequential: () => rn,
			scaleSequentialLog: () => on,
			scaleSequentialPow: () => an,
			scaleSequentialQuantile: () => dn,
			scaleSequentialSqrt: () => ln,
			scaleSequentialSymlog: () => sn,
			scaleSqrt: () => T,
			scaleSymlog: () => x,
			scaleThreshold: () => I,
			scaleTime: () => Zt,
			scaleUtc: () => Qt,
			tickFormat: () => vn.A
		});
		var r = n(99065);
		class i extends Map {
			constructor(e, t = s) {
				if (super(), Object.defineProperties(this, {
					_intern: { value: new Map() },
					_key: { value: t }
				}), null != e) for (const [t, n] of e) this.set(t, n);
			}
			get(e) {
				return super.get(o(this, e));
			}
			has(e) {
				return super.has(o(this, e));
			}
			set(e, t) {
				return super.set(function({ _intern: e, _key: t }, n) {
					const r = t(n);
					return e.has(r) ? e.get(r) : (e.set(r, n), n);
				}(this, e), t);
			}
			delete(e) {
				return super.delete(function({ _intern: e, _key: t }, n) {
					const r = t(n);
					return e.has(r) && (n = e.get(r), e.delete(r)), n;
				}(this, e));
			}
		}
		function o({ _intern: e, _key: t }, n) {
			const r = t(n);
			return e.has(r) ? e.get(r) : n;
		}
		function s(e) {
			return null !== e && "object" == typeof e ? e.valueOf() : e;
		}
		Set;
		const a = Symbol("implicit");
		function l() {
			var e = new i(), t = [], n = [], o = a;
			function s(r) {
				let i = e.get(r);
				if (void 0 === i) {
					if (o !== a) return o;
					e.set(r, i = t.push(r) - 1);
				}
				return n[i % n.length];
			}
			return s.domain = function(n) {
				if (!arguments.length) return t.slice();
				t = [], e = new i();
				for (const r of n) e.has(r) || e.set(r, t.push(r) - 1);
				return s;
			}, s.range = function(e) {
				return arguments.length ? (n = Array.from(e), s) : n.slice();
			}, s.unknown = function(e) {
				return arguments.length ? (o = e, s) : o;
			}, s.copy = function() {
				return l(t, n).unknown(o);
			}, r.C.apply(s, arguments), s;
		}
		function c() {
			var e, t, n = l().unknown(void 0), i = n.domain, o = n.range, s = 0, a = 1, u = !1, d = 0, h = 0, p = .5;
			function m() {
				var n = i().length, r = a < s, l = r ? a : s, c = r ? s : a;
				e = (c - l) / Math.max(1, n - d + 2 * h), u && (e = Math.floor(e)), l += (c - l - e * (n - d)) * p, t = e * (1 - d), u && (l = Math.round(l), t = Math.round(t));
				var m = function(e, t, n) {
					e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
					for (var r = -1, i = 0 | Math.max(0, Math.ceil((t - e) / n)), o = new Array(i); ++r < i;) o[r] = e + r * n;
					return o;
				}(n).map((function(t) {
					return l + e * t;
				}));
				return o(r ? m.reverse() : m);
			}
			return delete n.unknown, n.domain = function(e) {
				return arguments.length ? (i(e), m()) : i();
			}, n.range = function(e) {
				return arguments.length ? ([s, a] = e, s = +s, a = +a, m()) : [s, a];
			}, n.rangeRound = function(e) {
				return [s, a] = e, s = +s, a = +a, u = !0, m();
			}, n.bandwidth = function() {
				return t;
			}, n.step = function() {
				return e;
			}, n.round = function(e) {
				return arguments.length ? (u = !!e, m()) : u;
			}, n.padding = function(e) {
				return arguments.length ? (d = Math.min(1, h = +e), m()) : d;
			}, n.paddingInner = function(e) {
				return arguments.length ? (d = Math.min(1, e), m()) : d;
			}, n.paddingOuter = function(e) {
				return arguments.length ? (h = +e, m()) : h;
			}, n.align = function(e) {
				return arguments.length ? (p = Math.max(0, Math.min(1, e)), m()) : p;
			}, n.copy = function() {
				return c(i(), [s, a]).round(u).paddingInner(d).paddingOuter(h).align(p);
			}, r.C.apply(m(), arguments);
		}
		function u(e) {
			var t = e.copy;
			return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
				return u(t());
			}, e;
		}
		function d() {
			return u(c.apply(null, arguments).paddingInner(1));
		}
		var h = n(76502), p = n(70414);
		function m(e) {
			var t;
			function n(e) {
				return null == e || isNaN(e = +e) ? t : e;
			}
			return n.invert = n, n.domain = n.range = function(t) {
				return arguments.length ? (e = Array.from(t, p.A), n) : e.slice();
			}, n.unknown = function(e) {
				return arguments.length ? (t = e, n) : t;
			}, n.copy = function() {
				return m(e).unknown(t);
			}, e = arguments.length ? Array.from(e, p.A) : [0, 1], (0, h.C)(n);
		}
		var f = n(21721), g = n(21052);
		function y(e) {
			return function(t) {
				return Math.sign(t) * Math.log1p(Math.abs(t / e));
			};
		}
		function v(e) {
			return function(t) {
				return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
			};
		}
		function b(e) {
			var t = 1, n = e(y(t), v(t));
			return n.constant = function(n) {
				return arguments.length ? e(y(t = +n), v(t)) : t;
			}, (0, h.C)(n);
		}
		function x() {
			var e = b((0, g.Gu)());
			return e.copy = function() {
				return (0, g.C)(e, x()).constant(e.constant());
			}, r.C.apply(e, arguments);
		}
		function C(e) {
			return function(t) {
				return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
			};
		}
		function w(e) {
			return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
		}
		function A(e) {
			return e < 0 ? -e * e : e * e;
		}
		function E(e) {
			var t = e(g.D_, g.D_), n = 1;
			return t.exponent = function(t) {
				return arguments.length ? 1 == (n = +t) ? e(g.D_, g.D_) : .5 === n ? e(w, A) : e(C(n), C(1 / n)) : n;
			}, (0, h.C)(t);
		}
		function R() {
			var e = E((0, g.Gu)());
			return e.copy = function() {
				return (0, g.C)(e, R()).exponent(e.exponent());
			}, r.C.apply(e, arguments), e;
		}
		function T() {
			return R.apply(null, arguments).exponent(.5);
		}
		function M(e) {
			return Math.sign(e) * e * e;
		}
		function P() {
			var e, t = (0, g.Ay)(), n = [0, 1], i = !1;
			function o(n) {
				var r = function(e) {
					return Math.sign(e) * Math.sqrt(Math.abs(e));
				}(t(n));
				return isNaN(r) ? e : i ? Math.round(r) : r;
			}
			return o.invert = function(e) {
				return t.invert(M(e));
			}, o.domain = function(e) {
				return arguments.length ? (t.domain(e), o) : t.domain();
			}, o.range = function(e) {
				return arguments.length ? (t.range((n = Array.from(e, p.A)).map(M)), o) : n.slice();
			}, o.rangeRound = function(e) {
				return o.range(e).round(!0);
			}, o.round = function(e) {
				return arguments.length ? (i = !!e, o) : i;
			}, o.clamp = function(e) {
				return arguments.length ? (t.clamp(e), o) : t.clamp();
			}, o.unknown = function(t) {
				return arguments.length ? (e = t, o) : e;
			}, o.copy = function() {
				return P(t.domain(), n).round(i).clamp(t.clamp()).unknown(e);
			}, r.C.apply(o, arguments), (0, h.C)(o);
		}
		var _ = n(61990), S = n(94660), k = n(52016);
		function I() {
			var e, t = [.5], n = [0, 1], i = 1;
			function o(r) {
				return null != r && r <= r ? n[(0, k.Ay)(t, r, 0, i)] : e;
			}
			return o.domain = function(e) {
				return arguments.length ? (t = Array.from(e), i = Math.min(t.length, n.length - 1), o) : t.slice();
			}, o.range = function(e) {
				return arguments.length ? (n = Array.from(e), i = Math.min(t.length, n.length - 1), o) : n.slice();
			}, o.invertExtent = function(e) {
				var r = n.indexOf(e);
				return [t[r - 1], t[r]];
			}, o.unknown = function(t) {
				return arguments.length ? (e = t, o) : e;
			}, o.copy = function() {
				return I().domain(t).range(n).unknown(e);
			}, r.C.apply(o, arguments);
		}
		var D = n(90321), N = n(6946);
		const O = 1e3, L = 6e4, V = 36e5, Y = 864e5, F = 6048e5, j = 31536e6, B = new Date(), U = new Date();
		function q(e, t, n, r) {
			function i(t) {
				return e(t = 0 === arguments.length ? new Date() : new Date(+t)), t;
			}
			return i.floor = (t) => (e(t = new Date(+t)), t), i.ceil = (n) => (e(n = new Date(n - 1)), t(n, 1), e(n), n), i.round = (e) => {
				const t = i(e), n = i.ceil(e);
				return e - t < n - e ? t : n;
			}, i.offset = (e, n) => (t(e = new Date(+e), null == n ? 1 : Math.floor(n)), e), i.range = (n, r, o) => {
				const s = [];
				if (n = i.ceil(n), o = null == o ? 1 : Math.floor(o), !(n < r && o > 0)) return s;
				let a;
				do {
					s.push(a = new Date(+n)), t(n, o), e(n);
				} while (a < n && n < r);
				return s;
			}, i.filter = (n) => q(((t) => {
				if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
			}), ((e, r) => {
				if (e >= e) if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
				else for (; --r >= 0;) for (; t(e, 1), !n(e););
			})), n && (i.count = (t, r) => (B.setTime(+t), U.setTime(+r), e(B), e(U), Math.floor(n(B, U))), i.every = (e) => (e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? i.filter(r ? (t) => r(t) % e == 0 : (t) => i.count(0, t) % e == 0) : i : null)), i;
		}
		const H = q((() => {}), ((e, t) => {
			e.setTime(+e + t);
		}), ((e, t) => t - e));
		H.every = (e) => (e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? q(((t) => {
			t.setTime(Math.floor(t / e) * e);
		}), ((t, n) => {
			t.setTime(+t + n * e);
		}), ((t, n) => (n - t) / e)) : H : null), H.range;
		const W = q(((e) => {
			e.setTime(e - e.getMilliseconds());
		}), ((e, t) => {
			e.setTime(+e + t * O);
		}), ((e, t) => (t - e) / O), ((e) => e.getUTCSeconds())), G = (W.range, q(((e) => {
			e.setTime(e - e.getMilliseconds() - e.getSeconds() * O);
		}), ((e, t) => {
			e.setTime(+e + t * L);
		}), ((e, t) => (t - e) / L), ((e) => e.getMinutes()))), z = (G.range, q(((e) => {
			e.setUTCSeconds(0, 0);
		}), ((e, t) => {
			e.setTime(+e + t * L);
		}), ((e, t) => (t - e) / L), ((e) => e.getUTCMinutes()))), $ = (z.range, q(((e) => {
			e.setTime(e - e.getMilliseconds() - e.getSeconds() * O - e.getMinutes() * L);
		}), ((e, t) => {
			e.setTime(+e + t * V);
		}), ((e, t) => (t - e) / V), ((e) => e.getHours()))), K = ($.range, q(((e) => {
			e.setUTCMinutes(0, 0, 0);
		}), ((e, t) => {
			e.setTime(+e + t * V);
		}), ((e, t) => (t - e) / V), ((e) => e.getUTCHours()))), X = (K.range, q(((e) => e.setHours(0, 0, 0, 0)), ((e, t) => e.setDate(e.getDate() + t)), ((e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * L) / Y), ((e) => e.getDate() - 1))), Z = (X.range, q(((e) => {
			e.setUTCHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setUTCDate(e.getUTCDate() + t);
		}), ((e, t) => (t - e) / Y), ((e) => e.getUTCDate() - 1))), Q = (Z.range, q(((e) => {
			e.setUTCHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setUTCDate(e.getUTCDate() + t);
		}), ((e, t) => (t - e) / Y), ((e) => Math.floor(e / Y))));
		function J(e) {
			return q(((t) => {
				t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
			}), ((e, t) => {
				e.setDate(e.getDate() + 7 * t);
			}), ((e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * L) / F));
		}
		Q.range;
		const ee = J(0), te = J(1), ne = J(2), re = J(3), ie = J(4), oe = J(5), se = J(6);
		function ae(e) {
			return q(((t) => {
				t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
			}), ((e, t) => {
				e.setUTCDate(e.getUTCDate() + 7 * t);
			}), ((e, t) => (t - e) / F));
		}
		ee.range, te.range, ne.range, re.range, ie.range, oe.range, se.range;
		const le = ae(0), ce = ae(1), ue = ae(2), de = ae(3), he = ae(4), pe = ae(5), me = ae(6), fe = (le.range, ce.range, ue.range, de.range, he.range, pe.range, me.range, q(((e) => {
			e.setDate(1), e.setHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setMonth(e.getMonth() + t);
		}), ((e, t) => t.getMonth() - e.getMonth() + 12 * (t.getFullYear() - e.getFullYear())), ((e) => e.getMonth()))), ge = (fe.range, q(((e) => {
			e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setUTCMonth(e.getUTCMonth() + t);
		}), ((e, t) => t.getUTCMonth() - e.getUTCMonth() + 12 * (t.getUTCFullYear() - e.getUTCFullYear())), ((e) => e.getUTCMonth()))), ye = (ge.range, q(((e) => {
			e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setFullYear(e.getFullYear() + t);
		}), ((e, t) => t.getFullYear() - e.getFullYear()), ((e) => e.getFullYear())));
		ye.every = (e) => isFinite(e = Math.floor(e)) && e > 0 ? q(((t) => {
			t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
		}), ((t, n) => {
			t.setFullYear(t.getFullYear() + n * e);
		})) : null, ye.range;
		const ve = q(((e) => {
			e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
		}), ((e, t) => {
			e.setUTCFullYear(e.getUTCFullYear() + t);
		}), ((e, t) => t.getUTCFullYear() - e.getUTCFullYear()), ((e) => e.getUTCFullYear()));
		function be(e, t, n, r, i, o) {
			const s = [
				[
					W,
					1,
					O
				],
				[
					W,
					5,
					5e3
				],
				[
					W,
					15,
					15e3
				],
				[
					W,
					30,
					3e4
				],
				[
					o,
					1,
					L
				],
				[
					o,
					5,
					3e5
				],
				[
					o,
					15,
					9e5
				],
				[
					o,
					30,
					18e5
				],
				[
					i,
					1,
					V
				],
				[
					i,
					3,
					108e5
				],
				[
					i,
					6,
					216e5
				],
				[
					i,
					12,
					432e5
				],
				[
					r,
					1,
					Y
				],
				[
					r,
					2,
					1728e5
				],
				[
					n,
					1,
					F
				],
				[
					t,
					1,
					2592e6
				],
				[
					t,
					3,
					7776e6
				],
				[
					e,
					1,
					j
				]
			];
			function a(t, n, r) {
				const i = Math.abs(n - t) / r, o = (0, D.A)((([, , e]) => e)).right(s, i);
				if (o === s.length) return e.every((0, N.sG)(t / j, n / j, r));
				if (0 === o) return H.every(Math.max((0, N.sG)(t, n, r), 1));
				const [a, l] = s[i / s[o - 1][2] < s[o][2] / i ? o - 1 : o];
				return a.every(l);
			}
			return [function(e, t, n) {
				const r = t < e;
				r && ([e, t] = [t, e]);
				const i = n && "function" == typeof n.range ? n : a(e, t, n), o = i ? i.range(e, +t + 1) : [];
				return r ? o.reverse() : o;
			}, a];
		}
		ve.every = (e) => isFinite(e = Math.floor(e)) && e > 0 ? q(((t) => {
			t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
		}), ((t, n) => {
			t.setUTCFullYear(t.getUTCFullYear() + n * e);
		})) : null, ve.range;
		const [xe, Ce] = be(ve, ge, le, Q, K, z), [we, Ae] = be(ye, fe, ee, X, $, G);
		function Ee(e) {
			if (0 <= e.y && e.y < 100) {
				var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
				return t.setFullYear(e.y), t;
			}
			return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
		}
		function Re(e) {
			if (0 <= e.y && e.y < 100) {
				var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
				return t.setUTCFullYear(e.y), t;
			}
			return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
		}
		function Te(e, t, n) {
			return {
				y: e,
				m: t,
				d: n,
				H: 0,
				M: 0,
				S: 0,
				L: 0
			};
		}
		var Me, Pe, _e, Se = {
			"-": "",
			_: " ",
			0: "0"
		}, ke = /^\s*\d+/, Ie = /^%/, De = /[\\^$*+?|[\]().{}]/g;
		function Ne(e, t, n) {
			var r = e < 0 ? "-" : "", i = (r ? -e : e) + "", o = i.length;
			return r + (o < n ? new Array(n - o + 1).join(t) + i : i);
		}
		function Oe(e) {
			return e.replace(De, "\\$&");
		}
		function Le(e) {
			return new RegExp("^(?:" + e.map(Oe).join("|") + ")", "i");
		}
		function Ve(e) {
			return new Map(e.map(((e, t) => [e.toLowerCase(), t])));
		}
		function Ye(e, t, n) {
			var r = ke.exec(t.slice(n, n + 1));
			return r ? (e.w = +r[0], n + r[0].length) : -1;
		}
		function Fe(e, t, n) {
			var r = ke.exec(t.slice(n, n + 1));
			return r ? (e.u = +r[0], n + r[0].length) : -1;
		}
		function je(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.U = +r[0], n + r[0].length) : -1;
		}
		function Be(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.V = +r[0], n + r[0].length) : -1;
		}
		function Ue(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.W = +r[0], n + r[0].length) : -1;
		}
		function qe(e, t, n) {
			var r = ke.exec(t.slice(n, n + 4));
			return r ? (e.y = +r[0], n + r[0].length) : -1;
		}
		function He(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), n + r[0].length) : -1;
		}
		function We(e, t, n) {
			var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
			return r ? (e.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), n + r[0].length) : -1;
		}
		function Ge(e, t, n) {
			var r = ke.exec(t.slice(n, n + 1));
			return r ? (e.q = 3 * r[0] - 3, n + r[0].length) : -1;
		}
		function ze(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.m = r[0] - 1, n + r[0].length) : -1;
		}
		function $e(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.d = +r[0], n + r[0].length) : -1;
		}
		function Ke(e, t, n) {
			var r = ke.exec(t.slice(n, n + 3));
			return r ? (e.m = 0, e.d = +r[0], n + r[0].length) : -1;
		}
		function Xe(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.H = +r[0], n + r[0].length) : -1;
		}
		function Ze(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.M = +r[0], n + r[0].length) : -1;
		}
		function Qe(e, t, n) {
			var r = ke.exec(t.slice(n, n + 2));
			return r ? (e.S = +r[0], n + r[0].length) : -1;
		}
		function Je(e, t, n) {
			var r = ke.exec(t.slice(n, n + 3));
			return r ? (e.L = +r[0], n + r[0].length) : -1;
		}
		function et(e, t, n) {
			var r = ke.exec(t.slice(n, n + 6));
			return r ? (e.L = Math.floor(r[0] / 1e3), n + r[0].length) : -1;
		}
		function tt(e, t, n) {
			var r = Ie.exec(t.slice(n, n + 1));
			return r ? n + r[0].length : -1;
		}
		function nt(e, t, n) {
			var r = ke.exec(t.slice(n));
			return r ? (e.Q = +r[0], n + r[0].length) : -1;
		}
		function rt(e, t, n) {
			var r = ke.exec(t.slice(n));
			return r ? (e.s = +r[0], n + r[0].length) : -1;
		}
		function it(e, t) {
			return Ne(e.getDate(), t, 2);
		}
		function ot(e, t) {
			return Ne(e.getHours(), t, 2);
		}
		function st(e, t) {
			return Ne(e.getHours() % 12 || 12, t, 2);
		}
		function at(e, t) {
			return Ne(1 + X.count(ye(e), e), t, 3);
		}
		function lt(e, t) {
			return Ne(e.getMilliseconds(), t, 3);
		}
		function ct(e, t) {
			return lt(e, t) + "000";
		}
		function ut(e, t) {
			return Ne(e.getMonth() + 1, t, 2);
		}
		function dt(e, t) {
			return Ne(e.getMinutes(), t, 2);
		}
		function ht(e, t) {
			return Ne(e.getSeconds(), t, 2);
		}
		function pt(e) {
			var t = e.getDay();
			return 0 === t ? 7 : t;
		}
		function mt(e, t) {
			return Ne(ee.count(ye(e) - 1, e), t, 2);
		}
		function ft(e) {
			var t = e.getDay();
			return t >= 4 || 0 === t ? ie(e) : ie.ceil(e);
		}
		function gt(e, t) {
			return e = ft(e), Ne(ie.count(ye(e), e) + (4 === ye(e).getDay()), t, 2);
		}
		function yt(e) {
			return e.getDay();
		}
		function vt(e, t) {
			return Ne(te.count(ye(e) - 1, e), t, 2);
		}
		function bt(e, t) {
			return Ne(e.getFullYear() % 100, t, 2);
		}
		function xt(e, t) {
			return Ne((e = ft(e)).getFullYear() % 100, t, 2);
		}
		function Ct(e, t) {
			return Ne(e.getFullYear() % 1e4, t, 4);
		}
		function wt(e, t) {
			var n = e.getDay();
			return Ne((e = n >= 4 || 0 === n ? ie(e) : ie.ceil(e)).getFullYear() % 1e4, t, 4);
		}
		function At(e) {
			var t = e.getTimezoneOffset();
			return (t > 0 ? "-" : (t *= -1, "+")) + Ne(t / 60 | 0, "0", 2) + Ne(t % 60, "0", 2);
		}
		function Et(e, t) {
			return Ne(e.getUTCDate(), t, 2);
		}
		function Rt(e, t) {
			return Ne(e.getUTCHours(), t, 2);
		}
		function Tt(e, t) {
			return Ne(e.getUTCHours() % 12 || 12, t, 2);
		}
		function Mt(e, t) {
			return Ne(1 + Z.count(ve(e), e), t, 3);
		}
		function Pt(e, t) {
			return Ne(e.getUTCMilliseconds(), t, 3);
		}
		function _t(e, t) {
			return Pt(e, t) + "000";
		}
		function St(e, t) {
			return Ne(e.getUTCMonth() + 1, t, 2);
		}
		function kt(e, t) {
			return Ne(e.getUTCMinutes(), t, 2);
		}
		function It(e, t) {
			return Ne(e.getUTCSeconds(), t, 2);
		}
		function Dt(e) {
			var t = e.getUTCDay();
			return 0 === t ? 7 : t;
		}
		function Nt(e, t) {
			return Ne(le.count(ve(e) - 1, e), t, 2);
		}
		function Ot(e) {
			var t = e.getUTCDay();
			return t >= 4 || 0 === t ? he(e) : he.ceil(e);
		}
		function Lt(e, t) {
			return e = Ot(e), Ne(he.count(ve(e), e) + (4 === ve(e).getUTCDay()), t, 2);
		}
		function Vt(e) {
			return e.getUTCDay();
		}
		function Yt(e, t) {
			return Ne(ce.count(ve(e) - 1, e), t, 2);
		}
		function Ft(e, t) {
			return Ne(e.getUTCFullYear() % 100, t, 2);
		}
		function jt(e, t) {
			return Ne((e = Ot(e)).getUTCFullYear() % 100, t, 2);
		}
		function Bt(e, t) {
			return Ne(e.getUTCFullYear() % 1e4, t, 4);
		}
		function Ut(e, t) {
			var n = e.getUTCDay();
			return Ne((e = n >= 4 || 0 === n ? he(e) : he.ceil(e)).getUTCFullYear() % 1e4, t, 4);
		}
		function qt() {
			return "+0000";
		}
		function Ht() {
			return "%";
		}
		function Wt(e) {
			return +e;
		}
		function Gt(e) {
			return Math.floor(+e / 1e3);
		}
		Me = function(e) {
			var t = e.dateTime, n = e.date, r = e.time, i = e.periods, o = e.days, s = e.shortDays, a = e.months, l = e.shortMonths, c = Le(i), u = Ve(i), d = Le(o), h = Ve(o), p = Le(s), m = Ve(s), f = Le(a), g = Ve(a), y = Le(l), v = Ve(l), b = {
				a: function(e) {
					return s[e.getDay()];
				},
				A: function(e) {
					return o[e.getDay()];
				},
				b: function(e) {
					return l[e.getMonth()];
				},
				B: function(e) {
					return a[e.getMonth()];
				},
				c: null,
				d: it,
				e: it,
				f: ct,
				g: xt,
				G: wt,
				H: ot,
				I: st,
				j: at,
				L: lt,
				m: ut,
				M: dt,
				p: function(e) {
					return i[+(e.getHours() >= 12)];
				},
				q: function(e) {
					return 1 + ~~(e.getMonth() / 3);
				},
				Q: Wt,
				s: Gt,
				S: ht,
				u: pt,
				U: mt,
				V: gt,
				w: yt,
				W: vt,
				x: null,
				X: null,
				y: bt,
				Y: Ct,
				Z: At,
				"%": Ht
			}, x = {
				a: function(e) {
					return s[e.getUTCDay()];
				},
				A: function(e) {
					return o[e.getUTCDay()];
				},
				b: function(e) {
					return l[e.getUTCMonth()];
				},
				B: function(e) {
					return a[e.getUTCMonth()];
				},
				c: null,
				d: Et,
				e: Et,
				f: _t,
				g: jt,
				G: Ut,
				H: Rt,
				I: Tt,
				j: Mt,
				L: Pt,
				m: St,
				M: kt,
				p: function(e) {
					return i[+(e.getUTCHours() >= 12)];
				},
				q: function(e) {
					return 1 + ~~(e.getUTCMonth() / 3);
				},
				Q: Wt,
				s: Gt,
				S: It,
				u: Dt,
				U: Nt,
				V: Lt,
				w: Vt,
				W: Yt,
				x: null,
				X: null,
				y: Ft,
				Y: Bt,
				Z: qt,
				"%": Ht
			}, C = {
				a: function(e, t, n) {
					var r = p.exec(t.slice(n));
					return r ? (e.w = m.get(r[0].toLowerCase()), n + r[0].length) : -1;
				},
				A: function(e, t, n) {
					var r = d.exec(t.slice(n));
					return r ? (e.w = h.get(r[0].toLowerCase()), n + r[0].length) : -1;
				},
				b: function(e, t, n) {
					var r = y.exec(t.slice(n));
					return r ? (e.m = v.get(r[0].toLowerCase()), n + r[0].length) : -1;
				},
				B: function(e, t, n) {
					var r = f.exec(t.slice(n));
					return r ? (e.m = g.get(r[0].toLowerCase()), n + r[0].length) : -1;
				},
				c: function(e, n, r) {
					return E(e, t, n, r);
				},
				d: $e,
				e: $e,
				f: et,
				g: He,
				G: qe,
				H: Xe,
				I: Xe,
				j: Ke,
				L: Je,
				m: ze,
				M: Ze,
				p: function(e, t, n) {
					var r = c.exec(t.slice(n));
					return r ? (e.p = u.get(r[0].toLowerCase()), n + r[0].length) : -1;
				},
				q: Ge,
				Q: nt,
				s: rt,
				S: Qe,
				u: Fe,
				U: je,
				V: Be,
				w: Ye,
				W: Ue,
				x: function(e, t, r) {
					return E(e, n, t, r);
				},
				X: function(e, t, n) {
					return E(e, r, t, n);
				},
				y: He,
				Y: qe,
				Z: We,
				"%": tt
			};
			function w(e, t) {
				return function(n) {
					var r, i, o, s = [], a = -1, l = 0, c = e.length;
					for (n instanceof Date || (n = new Date(+n)); ++a < c;) 37 === e.charCodeAt(a) && (s.push(e.slice(l, a)), null != (i = Se[r = e.charAt(++a)]) ? r = e.charAt(++a) : i = "e" === r ? " " : "0", (o = t[r]) && (r = o(n, i)), s.push(r), l = a + 1);
					return s.push(e.slice(l, a)), s.join("");
				};
			}
			function A(e, t) {
				return function(n) {
					var r, i, o = Te(1900, void 0, 1);
					if (E(o, e, n += "", 0) != n.length) return null;
					if ("Q" in o) return new Date(o.Q);
					if ("s" in o) return new Date(1e3 * o.s + ("L" in o ? o.L : 0));
					if (t && !("Z" in o) && (o.Z = 0), "p" in o && (o.H = o.H % 12 + 12 * o.p), void 0 === o.m && (o.m = "q" in o ? o.q : 0), "V" in o) {
						if (o.V < 1 || o.V > 53) return null;
						"w" in o || (o.w = 1), "Z" in o ? (i = (r = Re(Te(o.y, 0, 1))).getUTCDay(), r = i > 4 || 0 === i ? ce.ceil(r) : ce(r), r = Z.offset(r, 7 * (o.V - 1)), o.y = r.getUTCFullYear(), o.m = r.getUTCMonth(), o.d = r.getUTCDate() + (o.w + 6) % 7) : (i = (r = Ee(Te(o.y, 0, 1))).getDay(), r = i > 4 || 0 === i ? te.ceil(r) : te(r), r = X.offset(r, 7 * (o.V - 1)), o.y = r.getFullYear(), o.m = r.getMonth(), o.d = r.getDate() + (o.w + 6) % 7);
					} else ("W" in o || "U" in o) && ("w" in o || (o.w = "u" in o ? o.u % 7 : "W" in o ? 1 : 0), i = "Z" in o ? Re(Te(o.y, 0, 1)).getUTCDay() : Ee(Te(o.y, 0, 1)).getDay(), o.m = 0, o.d = "W" in o ? (o.w + 6) % 7 + 7 * o.W - (i + 5) % 7 : o.w + 7 * o.U - (i + 6) % 7);
					return "Z" in o ? (o.H += o.Z / 100 | 0, o.M += o.Z % 100, Re(o)) : Ee(o);
				};
			}
			function E(e, t, n, r) {
				for (var i, o, s = 0, a = t.length, l = n.length; s < a;) {
					if (r >= l) return -1;
					if (37 === (i = t.charCodeAt(s++))) {
						if (i = t.charAt(s++), !(o = C[i in Se ? t.charAt(s++) : i]) || (r = o(e, n, r)) < 0) return -1;
					} else if (i != n.charCodeAt(r++)) return -1;
				}
				return r;
			}
			return b.x = w(n, b), b.X = w(r, b), b.c = w(t, b), x.x = w(n, x), x.X = w(r, x), x.c = w(t, x), {
				format: function(e) {
					var t = w(e += "", b);
					return t.toString = function() {
						return e;
					}, t;
				},
				parse: function(e) {
					var t = A(e += "", !1);
					return t.toString = function() {
						return e;
					}, t;
				},
				utcFormat: function(e) {
					var t = w(e += "", x);
					return t.toString = function() {
						return e;
					}, t;
				},
				utcParse: function(e) {
					var t = A(e += "", !0);
					return t.toString = function() {
						return e;
					}, t;
				}
			};
		}({
			dateTime: "%x, %X",
			date: "%-m/%-d/%Y",
			time: "%-I:%M:%S %p",
			periods: ["AM", "PM"],
			days: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			],
			shortDays: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			months: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			],
			shortMonths: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			]
		}), Pe = Me.format, Me.parse, _e = Me.utcFormat, Me.utcParse;
		var zt = n(8206);
		function $t(e) {
			return new Date(e);
		}
		function Kt(e) {
			return e instanceof Date ? +e : +new Date(+e);
		}
		function Xt(e, t, n, r, i, o, s, a, l, c) {
			var u = (0, g.Ay)(), d = u.invert, h = u.domain, p = c(".%L"), m = c(":%S"), f = c("%I:%M"), y = c("%I %p"), v = c("%a %d"), b = c("%b %d"), x = c("%B"), C = c("%Y");
			function w(e) {
				return (l(e) < e ? p : a(e) < e ? m : s(e) < e ? f : o(e) < e ? y : r(e) < e ? i(e) < e ? v : b : n(e) < e ? x : C)(e);
			}
			return u.invert = function(e) {
				return new Date(d(e));
			}, u.domain = function(e) {
				return arguments.length ? h(Array.from(e, Kt)) : h().map($t);
			}, u.ticks = function(t) {
				var n = h();
				return e(n[0], n[n.length - 1], null == t ? 10 : t);
			}, u.tickFormat = function(e, t) {
				return null == t ? w : c(t);
			}, u.nice = function(e) {
				var n = h();
				return e && "function" == typeof e.range || (e = t(n[0], n[n.length - 1], null == e ? 10 : e)), e ? h((0, zt.A)(n, e)) : u;
			}, u.copy = function() {
				return (0, g.C)(u, Xt(e, t, n, r, i, o, s, a, l, c));
			}, u;
		}
		function Zt() {
			return r.C.apply(Xt(we, Ae, ye, fe, ee, X, $, G, W, Pe).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
		}
		function Qt() {
			return r.C.apply(Xt(xe, Ce, ve, ge, le, Z, K, z, W, _e).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
		}
		var Jt = n(83320), en = n(49770);
		function tn() {
			var e, t, n, r, i, o = 0, s = 1, a = g.D_, l = !1;
			function c(t) {
				return null == t || isNaN(t = +t) ? i : a(0 === n ? .5 : (t = (r(t) - e) * n, l ? Math.max(0, Math.min(1, t)) : t));
			}
			function u(e) {
				return function(t) {
					var n, r;
					return arguments.length ? ([n, r] = t, a = e(n, r), c) : [a(0), a(1)];
				};
			}
			return c.domain = function(i) {
				return arguments.length ? ([o, s] = i, e = r(o = +o), t = r(s = +s), n = e === t ? 0 : 1 / (t - e), c) : [o, s];
			}, c.clamp = function(e) {
				return arguments.length ? (l = !!e, c) : l;
			}, c.interpolator = function(e) {
				return arguments.length ? (a = e, c) : a;
			}, c.range = u(Jt.A), c.rangeRound = u(en.A), c.unknown = function(e) {
				return arguments.length ? (i = e, c) : i;
			}, function(i) {
				return r = i, e = i(o), t = i(s), n = e === t ? 0 : 1 / (t - e), c;
			};
		}
		function nn(e, t) {
			return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
		}
		function rn() {
			var e = (0, h.C)(tn()(g.D_));
			return e.copy = function() {
				return nn(e, rn());
			}, r.K.apply(e, arguments);
		}
		function on() {
			var e = (0, f.g)(tn()).domain([1, 10]);
			return e.copy = function() {
				return nn(e, on()).base(e.base());
			}, r.K.apply(e, arguments);
		}
		function sn() {
			var e = b(tn());
			return e.copy = function() {
				return nn(e, sn()).constant(e.constant());
			}, r.K.apply(e, arguments);
		}
		function an() {
			var e = E(tn());
			return e.copy = function() {
				return nn(e, an()).exponent(e.exponent());
			}, r.K.apply(e, arguments);
		}
		function ln() {
			return an.apply(null, arguments).exponent(.5);
		}
		var cn = n(12902), un = n(67562);
		function dn() {
			var e = [], t = g.D_;
			function n(n) {
				if (null != n && !isNaN(n = +n)) return t(((0, k.Ay)(e, n, 1) - 1) / (e.length - 1));
			}
			return n.domain = function(t) {
				if (!arguments.length) return e.slice();
				e = [];
				for (let n of t) null == n || isNaN(n = +n) || e.push(n);
				return e.sort(cn.A), n;
			}, n.interpolator = function(e) {
				return arguments.length ? (t = e, n) : t;
			}, n.range = function() {
				return e.map(((n, r) => t(r / (e.length - 1))));
			}, n.quantiles = function(t) {
				return Array.from({ length: t + 1 }, ((n, r) => (0, un.Ay)(e, r / t)));
			}, n.copy = function() {
				return dn(t).domain(e);
			}, r.K.apply(n, arguments);
		}
		function hn() {
			var e, t, n, r, i, o, s, a = 0, l = .5, c = 1, u = 1, d = g.D_, h = !1;
			function p(e) {
				return isNaN(e = +e) ? s : (e = .5 + ((e = +o(e)) - t) * (u * e < u * t ? r : i), d(h ? Math.max(0, Math.min(1, e)) : e));
			}
			function m(e) {
				return function(t) {
					var n, r, i;
					return arguments.length ? ([n, r, i] = t, d = function(e, t) {
						void 0 === t && (t = e, e = Jt.A);
						for (var n = 0, r = t.length - 1, i = t[0], o = new Array(r < 0 ? 0 : r); n < r;) o[n] = e(i, i = t[++n]);
						return function(e) {
							var t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
							return o[t](e - t);
						};
					}(e, [
						n,
						r,
						i
					]), p) : [
						d(0),
						d(.5),
						d(1)
					];
				};
			}
			return p.domain = function(s) {
				return arguments.length ? ([a, l, c] = s, e = o(a = +a), t = o(l = +l), n = o(c = +c), r = e === t ? 0 : .5 / (t - e), i = t === n ? 0 : .5 / (n - t), u = t < e ? -1 : 1, p) : [
					a,
					l,
					c
				];
			}, p.clamp = function(e) {
				return arguments.length ? (h = !!e, p) : h;
			}, p.interpolator = function(e) {
				return arguments.length ? (d = e, p) : d;
			}, p.range = m(Jt.A), p.rangeRound = m(en.A), p.unknown = function(e) {
				return arguments.length ? (s = e, p) : s;
			}, function(s) {
				return o = s, e = s(a), t = s(l), n = s(c), r = e === t ? 0 : .5 / (t - e), i = t === n ? 0 : .5 / (n - t), u = t < e ? -1 : 1, p;
			};
		}
		function pn() {
			var e = (0, h.C)(hn()(g.D_));
			return e.copy = function() {
				return nn(e, pn());
			}, r.K.apply(e, arguments);
		}
		function mn() {
			var e = (0, f.g)(hn()).domain([
				.1,
				1,
				10
			]);
			return e.copy = function() {
				return nn(e, mn()).base(e.base());
			}, r.K.apply(e, arguments);
		}
		function fn() {
			var e = b(hn());
			return e.copy = function() {
				return nn(e, fn()).constant(e.constant());
			}, r.K.apply(e, arguments);
		}
		function gn() {
			var e = E(hn());
			return e.copy = function() {
				return nn(e, gn()).exponent(e.exponent());
			}, r.K.apply(e, arguments);
		}
		function yn() {
			return gn.apply(null, arguments).exponent(.5);
		}
		var vn = n(41275);
	},
	72067: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => a });
		var r = n(96540), i = n(20982), o = n(66188);
		function s() {
			return s = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, s.apply(null, arguments);
		}
		function a(e) {
			return r.createElement(i.g, s({}, e, { icon: o.byU }));
		}
	},
	74668: (e, t, n) => {
		"use strict";
		n.d(t, { W: () => r });
		const r = {
			skipAnimations: !1,
			useManualTiming: !1
		};
	},
	74848: (e, t, n) => {
		"use strict";
		e.exports = n(29698);
	},
	75299: (e, t, n) => {
		"use strict";
		e.exports = n.p + "6c9fb6ce1b422281b747.png";
	},
	75434: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => d });
		var r = n(5556), i = n.n(r), o = n(96540), s = n(34493), a = n(38267), l = n(27331);
		const c = (0, a.Ay)(s.A).withConfig({
			displayName: "EffectTypeSelect__EffectSelect",
			componentId: "sc-yesk0-0"
		})(["", " input[type='text']{box-shadow:none;}"], ((e) => !0 !== e.disabled ? "z-index: 3;" : "")), u = {
			className: i().string,
			effectType: i().string.isRequired,
			effectTypes: i().array.isRequired,
			onChange: i().func.isRequired,
			EFFECT_TYPES: i().object.isRequired,
			EFFECT_TO_LOCALIZATION_KEY_MAPPINGS: i().object.isRequired,
			disabled: i().bool
		};
		function d(e) {
			const t = (0, l.o)(), n = e.effectTypes.map(((n) => ({
				label: t.getText(e.EFFECT_TO_LOCALIZATION_KEY_MAPPINGS[n]),
				value: n
			}))), r = {
				label: t.getText(e.EFFECT_TO_LOCALIZATION_KEY_MAPPINGS[e.EFFECT_TYPES.MIXED]),
				value: e.EFFECT_TYPES.MIXED
			}, i = e.effectType === e.EFFECT_TYPES.MIXED ? r : (s = e.effectType, n.find(((e) => e.value === s)));
			var s;
			return o.createElement(c, {
				className: e.className,
				value: i,
				options: n,
				onChange: (t) => {
					e.onChange(t.value);
				},
				disabled: e.disabled
			});
		}
		d.propTypes = u;
	},
	75907: (e, t, n) => {
		"use strict";
		n.d(t, { B: () => r });
		const r = "undefined" != typeof window;
	},
	76001: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => d });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267);
		function a() {
			return a = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, a.apply(null, arguments);
		}
		const l = {
			base: o().number.isRequired,
			height: o().number.isRequired
		}, c = s.Ay.div.withConfig({
			displayName: "Arrow__StyledDiv",
			componentId: "sc-1dryzip-0"
		})([
			"display:block;height:0;width:0;border-width:0;border-style:solid;border-color:",
			";&[data-direction^='down']{border-top-width:",
			"px;border-right-width:",
			"px;border-left-width:",
			"px;border-right-color:transparent !important;border-bottom-color:transparent !important;border-left-color:transparent !important;}&[data-direction^='left']{border-top-width:",
			"px;border-right-width:",
			"px;border-bottom-width:",
			"px;border-top-color:transparent !important;border-bottom-color:transparent !important;border-left-color:transparent !important;}&[data-direction^='up']{border-right-width:",
			"px;border-bottom-width:",
			"px;border-left-width:",
			"px;border-top-color:transparent !important;border-right-color:transparent !important;border-left-color:transparent !important;}&[data-direction^='right']{border-top-width:",
			"px;border-bottom-width:",
			"px;border-left-width:",
			"px;border-top-color:transparent !important;border-right-color:transparent !important;border-bottom-color:transparent !important;}"
		], (({ theme: e }) => e.colors.SUPPORT_GREEN_80), (({ height: e }) => e), (({ base: e }) => e / 2), (({ base: e }) => e / 2), (({ base: e }) => e / 2), (({ height: e }) => e), (({ base: e }) => e / 2), (({ base: e }) => e / 2), (({ height: e }) => e), (({ base: e }) => e / 2), (({ base: e }) => e / 2), (({ base: e }) => e / 2), (({ height: e }) => e)), u = r.forwardRef(((e, t) => r.createElement(c, a({}, e, { ref: t }))));
		u.propTypes = l, u.displayName = "Arrow";
		const d = u;
	},
	76126: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => v });
		var r = n(96540), i = n(88943), o = n(5076), s = n(14636), a = n(39494), l = n(26739), c = n(53852), u = n(94018);
		function d() {
			return d = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, d.apply(null, arguments);
		}
		const h = { success: r.createElement(c.A, null) }, p = { closeButton: { size: "small" } }, m = (0, l.Ay)(i.A)((() => ({
			width: "100%",
			maxWidth: "100%",
			minHeight: "48px",
			borderRadius: "var(--radius-four, 4px)",
			background: "var(--state-transparent-enabled, rgba(255, 255, 255, 0.08))",
			color: "var(--text-primary, #D0D9F6)",
			padding: 0,
			alignItems: "stretch",
			overflow: "hidden",
			"& .MuiAlert-icon": {
				width: "48px",
				minWidth: "48px",
				margin: 0,
				padding: 0,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				alignSelf: "stretch",
				color: "var(--text-primary, #D0D9F6)"
			},
			"& .MuiAlert-icon .MuiSvgIcon-root": {
				width: "24px",
				height: "24px",
				fontSize: "24px",
				color: "var(--text-primary, #D0D9F6)"
			},
			"&.MuiAlert-standardInfo .MuiAlert-icon": { background: "var(--background-info, #17597E)" },
			"&.MuiAlert-standardWarning .MuiAlert-icon": { background: "var(--background-warning, #886027)" },
			"&.MuiAlert-standardError .MuiAlert-icon": { background: "var(--background-error, #8A363B)" },
			"&.MuiAlert-standardSuccess .MuiAlert-icon": { background: "var(--background-success, #0C7B6D)" },
			"& .MuiAlert-message": {
				minWidth: 0,
				flex: 1,
				display: "flex",
				alignItems: "stretch",
				padding: "10px 12px"
			},
			"& .MuiAlert-action": {
				margin: 0,
				padding: 0,
				width: "48px",
				minWidth: "48px",
				display: "flex",
				alignItems: "center",
				alignSelf: "stretch",
				justifyContent: "center"
			},
			"& .MuiAlert-action .MuiIconButton-root": {
				color: "var(--text-primary, #D0D9F6)",
				width: "48px",
				minWidth: "48px",
				height: "100%",
				borderRadius: 0
			},
			"& .MuiAlert-action .MuiSvgIcon-root": {
				width: "24px",
				height: "24px",
				fontSize: "24px",
				color: "var(--text-primary, #D0D9F6)"
			}
		}))), f = (0, l.Ay)(s.A)((() => ({
			minWidth: 0,
			width: "100%"
		}))), g = (0, l.Ay)(a.A)((() => ({
			...u.mP,
			color: "var(--text-primary, #D0D9F6)",
			overflow: "hidden",
			textOverflow: "ellipsis",
			minWidth: 0,
			flex: 1
		}))), y = (0, l.Ay)(o.A)((() => ({
			...u.mP,
			marginLeft: "8px",
			display: "inline",
			textDecorationStyle: "solid",
			textDecorationSkipInk: "auto",
			textUnderlineOffset: "auto",
			textUnderlinePosition: "from-font",
			cursor: "pointer"
		}))), v = function({ message: e, linkText: t, linkHref: n, onLinkClick: i, open: o, dismissible: s = !0, closeButtonAriaLabel: a = "Close alert", severity: l = "info", onClose: c, ...u }) {
			return o ? r.createElement(m, d({
				variant: "standard",
				severity: l,
				iconMapping: h,
				closeText: a,
				onClose: s ? (e) => {
					null == c || c(e);
				} : void 0,
				slotProps: p,
				"data-test-id": "steel-forge-alert"
			}, u), r.createElement(f, {
				direction: "row",
				alignItems: "center"
			}, r.createElement(g, { variant: "body1" }, e, t ? r.createElement(y, {
				href: n ?? "#",
				onClick: (e) => {
					n || e.preventDefault(), null == i || i(e);
				},
				underline: "always",
				color: "inherit"
			}, t) : null))) : null;
		};
	},
	76405: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8" }), "InfoOutlined");
	},
	76449: () => {},
	76502: (e, t, n) => {
		"use strict";
		n.d(t, {
			A: () => l,
			C: () => a
		});
		var r = n(6946), i = n(21052), o = n(99065), s = n(41275);
		function a(e) {
			var t = e.domain;
			return e.ticks = function(e) {
				var n = t();
				return (0, r.Ay)(n[0], n[n.length - 1], null == e ? 10 : e);
			}, e.tickFormat = function(e, n) {
				var r = t();
				return (0, s.A)(r[0], r[r.length - 1], null == e ? 10 : e, n);
			}, e.nice = function(n) {
				null == n && (n = 10);
				var i, o, s = t(), a = 0, l = s.length - 1, c = s[a], u = s[l], d = 10;
				for (u < c && (o = c, c = u, u = o, o = a, a = l, l = o); d-- > 0;) {
					if ((o = (0, r.lq)(c, u, n)) === i) return s[a] = c, s[l] = u, t(s);
					if (o > 0) c = Math.floor(c / o) * o, u = Math.ceil(u / o) * o;
					else {
						if (!(o < 0)) break;
						c = Math.ceil(c * o) / o, u = Math.floor(u * o) / o;
					}
					i = o;
				}
				return e;
			}, e;
		}
		function l() {
			var e = (0, i.Ay)();
			return e.copy = function() {
				return (0, i.C)(e, l());
			}, o.C.apply(e, arguments), a(e);
		}
	},
	76630: (e, t, n) => {
		"use strict";
		e.exports = n.p + "4b19f28507d36ef4e477.png";
	},
	79466: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => c });
		var r = n(96540), i = n(2543);
		function o(e = [], t = 0) {
			const { closestValue: n } = e.reduce(((e, n) => {
				const r = Math.abs(n - t);
				return e.closestDistance > r ? {
					closestDistance: r,
					closestValue: n
				} : e;
			}), {
				closestValue: null,
				closestDistance: 1 / 0
			});
			return n;
		}
		class s {
			constructor({ allowedValues: e, displayValues: t, maxStops: n }) {
				this.allowedValues = e, this.displayValues = t, this.maxStops = n;
			}
			isLegalConfiguration(e) {
				return !(e.length > this.maxValues || 0 === e.length || (0, i.difference)(e, this.allowedValues).length > 0 || (t = e, (0, i.uniq)(t).length != t.length));
				var t;
			}
			aliasToDisplayValue(e) {
				return o(this.displayValues, e);
			}
			nearestLegalValue(e, t) {
				if (e.length > 0 && !this.isLegalConfiguration(e)) throw new Error("Existing CPI Values are illegal", e);
				if ("number" != typeof t || isNaN(t)) throw new Error("Proposed Value is not a number", t);
				return o((0, i.difference)(this.allowedValues, e), t);
			}
		}
		var a = n(33829);
		function l(e) {
			return {
				value: e,
				id: (0, a.A)()
			};
		}
		function c({ allowedLevels: e, displayLevels: t, maxStops: n, CPILevels: i, currentCPI: o, onChange: a }) {
			const c = (0, r.useMemo)((() => new s({
				allowedValues: e,
				displayValues: t,
				maxStops: n
			})), [
				e,
				t,
				n
			]), [u, d] = (0, r.useState)(i.map(((e) => l(e)))), [h, p] = (0, r.useState)(u.find((({ value: e }) => e === o))), [m, f] = (0, r.useState)(c.aliasToDisplayValue(h.value)), [g, y] = (0, r.useState)(h.value), v = (0, r.useCallback)(((e) => {
				f(c.aliasToDisplayValue(e));
			}), [c]);
			function b({ value: e, stops: t }) {
				a({
					current: e,
					levels: t.map(((e) => e.value))
				});
			}
			return (0, r.useEffect)((() => {
				d(((e) => {
					const t = [];
					for (const n of i) {
						const r = e.find((({ value: e }) => e === n));
						if (r) t.push(r);
						else {
							const e = l(n);
							t.push(e);
						}
					}
					return t;
				}));
			}), [i, d]), (0, r.useEffect)((() => {
				if (h.value !== o) {
					const e = u.find((({ value: e }) => e === o));
					if (void 0 === e) return void console.warn("cannot find stop, skipping");
					p(e), y(o), v(o);
				}
			}), [
				o,
				h.value,
				u,
				v
			]), {
				displayValue: m,
				inputValue: g,
				setInputValue: y,
				stops: u,
				selectedStop: h,
				addStop() {
					try {
						const e = u.map(((e) => e.value)), t = c.nearestLegalValue(e, h.value), n = l(t), r = [...u, n];
						p(n), d(r), y(n.value), v(n.value), b({
							value: t,
							stops: r
						});
					} catch {
						console.error("Illegal CPI value saved to the mouse, cannot add stop.");
					}
				},
				removeSelectedStop() {
					const e = u.filter(((e) => e.id !== h.id)), t = e[0];
					p(t), d(e), y(t.value), v(t.value), b({
						value: t.value,
						stops: e
					});
				},
				selectStop(e) {
					p(e), y(e.value), v(e.value), b({
						value: e.value,
						stops: u
					});
				},
				updateValue(e, t = !0) {
					const n = function({ value: e, stops: t, selectedStop: n, valueRange: r }) {
						const i = t.filter(((e) => e.id !== n.id)).map(((e) => e.value));
						try {
							const o = r.nearestLegalValue(i, parseInt(e, 10)), s = t.map(((e) => e.id === n.id ? {
								...e,
								value: o
							} : e));
							return {
								value: o,
								stops: s
							};
						} catch {
							return {
								value: n.value,
								stops: t
							};
						}
					}({
						value: e,
						stops: u,
						selectedStop: h,
						valueRange: c
					});
					!function({ value: e, stops: t }) {
						p({
							...h,
							value: e
						}), d(t), y(e), v(e);
					}(n), t && b(n);
				}
			};
		}
	},
	79654: (e, t, n) => {
		"use strict";
		n.d(t, { Ay: () => x });
		var r = n(5556), i = n.n(r), o = n(96540), s = n(38267), a = n(46942), l = n.n(a), c = n(43874), u = n(2543);
		const d = (0, s.AH)(["background:transparent;cursor:not-allowed;opacity:0.4;"]), h = s.Ay.div.withConfig({
			displayName: "MixSliders__Container",
			componentId: "sc-j2bzcd-0"
		})([
			"box-sizing:border-box;display:grid;grid-template-areas:'levels ticks faders ';grid-template-columns:auto auto 1fr;grid-template-rows:1fr;height:100%;width:100%;padding-top:",
			"px;&.disabled{",
			"}"
		], ((e) => e.paddingTopContainer), d), p = s.Ay.div.withConfig({
			displayName: "MixSliders__LevelsContainer",
			componentId: "sc-j2bzcd-1"
		})([
			"align-items:flex-end;display:flex;flex-direction:column;grid-area:levels;justify-content:space-between;margin-right:2px;margin-top:",
			"px;height:",
			"px;&.disabled{",
			"}"
		], 28, ((e) => e.height), d), m = s.Ay.span.withConfig({
			displayName: "MixSliders__Level",
			componentId: "sc-j2bzcd-2"
		})([
			"",
			" color:",
			";line-height:0px;"
		], c.xK, (({ theme: e }) => e.colors.GREY_PRIMARY_70)), f = s.Ay.div.withConfig({
			displayName: "MixSliders__TicksContainer",
			componentId: "sc-j2bzcd-3"
		})([
			"align-items:flex-end;display:flex;flex-direction:column;grid-area:ticks;justify-content:space-between;margin-right:12px;margin-top:",
			"px;height:",
			"px;&.disabled{",
			"}"
		], 28, ((e) => e.height), d), g = s.Ay.div.withConfig({
			displayName: "MixSliders__Tick",
			componentId: "sc-j2bzcd-4"
		})(["background-color:", ";height:1px;width:4px;&.long{width:8px;}"], (({ theme: e }) => e.colors.GREY_PRIMARY_30)), y = s.Ay.div.withConfig({
			displayName: "MixSliders__FadersContainer",
			componentId: "sc-j2bzcd-5"
		})(["display:flex;grid-area:faders;justify-content:space-between;padding:1px;margin:-1px;overflow:hidden;&.disabled{", " pointer-events:none;}"], d), v = {
			className: i().string,
			containerHeight: i().number,
			disabled: i().bool,
			Faders: i().node.isRequired,
			fadersContainerRef: i().func.isRequired,
			max: i().number.isRequired,
			min: i().number.isRequired,
			paddingTopContainer: i().number
		}, b = (e) => {
			const { className: t, containerHeight: n = 130, disabled: r = !1, Faders: i, fadersContainerRef: s, max: a, min: c, paddingTopContainer: d = 16 } = e, v = (0, u.range)(c, a + 1), b = v.filter(((e) => ((e, t) => t % 2 == 0 ? e % (t / 2) == 0 : e % t == 0)(e, a))), x = b.map(((e) => o.createElement(m, { key: `level-${e}` }, ((e) => e >= 0 ? `${e}%` : `${e}`)(e)))).reverse(), C = v.filter(((e) => ((e, t, n) => {
				const r = Math.abs(n - t);
				if (0 === r) throw new Error("You can't have 0 ticks");
				const i = 0 !== r && r % 10 == 0;
				return !(r >= 10) || !i || i && (e - t) % 10 == 0;
			})(e, c, a))), w = C.map(((e) => o.createElement(g, {
				className: l()({ long: b.includes(e) }),
				key: `tick-for-level-${e}`
			}))).reverse();
			return o.createElement(h, {
				className: t,
				paddingTopContainer: d
			}, o.createElement(p, {
				className: l()({ disabled: r }),
				height: n
			}, x), o.createElement(f, {
				className: l()({ disabled: r }),
				height: n
			}, w), o.createElement(y, {
				className: l()({ disabled: r }),
				ref: s
			}, i));
		};
		b.propTypes = v;
		const x = b;
	},
	79962: (e, t, n) => {
		"use strict";
		e.exports = n.p + "4c6add28fe4b7cb53757.png";
	},
	80584: (e, t, n) => {
		"use strict";
		n.d(t, { I: () => w });
		var r = n(58168), i = n(77387), o = n(40941), s = n(80428), a = n(71289), l = n(43287), c = n(9690), u = n(36281), d = function(e) {
			function t(t, n) {
				var r;
				return (r = e.call(this) || this).client = t, r.options = n, r.trackedProps = [], r.selectError = null, r.bindMethods(), r.setOptions(n), r;
			}
			(0, i.A)(t, e);
			var n = t.prototype;
			return n.bindMethods = function() {
				this.remove = this.remove.bind(this), this.refetch = this.refetch.bind(this);
			}, n.onSubscribe = function() {
				1 === this.listeners.length && (this.currentQuery.addObserver(this), h(this.currentQuery, this.options) && this.executeFetch(), this.updateTimers());
			}, n.onUnsubscribe = function() {
				this.listeners.length || this.destroy();
			}, n.shouldFetchOnReconnect = function() {
				return p(this.currentQuery, this.options, this.options.refetchOnReconnect);
			}, n.shouldFetchOnWindowFocus = function() {
				return p(this.currentQuery, this.options, this.options.refetchOnWindowFocus);
			}, n.destroy = function() {
				this.listeners = [], this.clearTimers(), this.currentQuery.removeObserver(this);
			}, n.setOptions = function(e, t) {
				var n = this.options, r = this.currentQuery;
				if (this.options = this.client.defaultQueryObserverOptions(e), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled) throw new Error("Expected enabled to be a boolean");
				this.options.queryKey || (this.options.queryKey = n.queryKey), this.updateQuery();
				var i = this.hasListeners();
				i && m(this.currentQuery, r, this.options, n) && this.executeFetch(), this.updateResult(t), !i || this.currentQuery === r && this.options.enabled === n.enabled && this.options.staleTime === n.staleTime || this.updateStaleTimeout();
				var o = this.computeRefetchInterval();
				!i || this.currentQuery === r && this.options.enabled === n.enabled && o === this.currentRefetchInterval || this.updateRefetchInterval(o);
			}, n.getOptimisticResult = function(e) {
				var t = this.client.defaultQueryObserverOptions(e), n = this.client.getQueryCache().build(this.client, t);
				return this.createResult(n, t);
			}, n.getCurrentResult = function() {
				return this.currentResult;
			}, n.trackResult = function(e, t) {
				var n = this, r = {}, i = function(e) {
					n.trackedProps.includes(e) || n.trackedProps.push(e);
				};
				return Object.keys(e).forEach((function(t) {
					Object.defineProperty(r, t, {
						configurable: !1,
						enumerable: !0,
						get: function() {
							return i(t), e[t];
						}
					});
				})), (t.useErrorBoundary || t.suspense) && i("error"), r;
			}, n.getNextResult = function(e) {
				var t = this;
				return new Promise((function(n, r) {
					var i = t.subscribe((function(t) {
						t.isFetching || (i(), t.isError && (null == e ? void 0 : e.throwOnError) ? r(t.error) : n(t));
					}));
				}));
			}, n.getCurrentQuery = function() {
				return this.currentQuery;
			}, n.remove = function() {
				this.client.getQueryCache().remove(this.currentQuery);
			}, n.refetch = function(e) {
				return this.fetch((0, r.A)({}, e, { meta: { refetchPage: null == e ? void 0 : e.refetchPage } }));
			}, n.fetchOptimistic = function(e) {
				var t = this, n = this.client.defaultQueryObserverOptions(e), r = this.client.getQueryCache().build(this.client, n);
				return r.fetch().then((function() {
					return t.createResult(r, n);
				}));
			}, n.fetch = function(e) {
				var t = this;
				return this.executeFetch(e).then((function() {
					return t.updateResult(), t.currentResult;
				}));
			}, n.executeFetch = function(e) {
				this.updateQuery();
				var t = this.currentQuery.fetch(this.options, e);
				return (null == e ? void 0 : e.throwOnError) || (t = t.catch(o.lQ)), t;
			}, n.updateStaleTimeout = function() {
				var e = this;
				if (this.clearStaleTimeout(), !o.S$ && !this.currentResult.isStale && (0, o.gn)(this.options.staleTime)) {
					var t = (0, o.j3)(this.currentResult.dataUpdatedAt, this.options.staleTime) + 1;
					this.staleTimeoutId = setTimeout((function() {
						e.currentResult.isStale || e.updateResult();
					}), t);
				}
			}, n.computeRefetchInterval = function() {
				var e;
				return "function" == typeof this.options.refetchInterval ? this.options.refetchInterval(this.currentResult.data, this.currentQuery) : null != (e = this.options.refetchInterval) && e;
			}, n.updateRefetchInterval = function(e) {
				var t = this;
				this.clearRefetchInterval(), this.currentRefetchInterval = e, !o.S$ && !1 !== this.options.enabled && (0, o.gn)(this.currentRefetchInterval) && 0 !== this.currentRefetchInterval && (this.refetchIntervalId = setInterval((function() {
					(t.options.refetchIntervalInBackground || a.m.isFocused()) && t.executeFetch();
				}), this.currentRefetchInterval));
			}, n.updateTimers = function() {
				this.updateStaleTimeout(), this.updateRefetchInterval(this.computeRefetchInterval());
			}, n.clearTimers = function() {
				this.clearStaleTimeout(), this.clearRefetchInterval();
			}, n.clearStaleTimeout = function() {
				this.staleTimeoutId && (clearTimeout(this.staleTimeoutId), this.staleTimeoutId = void 0);
			}, n.clearRefetchInterval = function() {
				this.refetchIntervalId && (clearInterval(this.refetchIntervalId), this.refetchIntervalId = void 0);
			}, n.createResult = function(e, t) {
				var n, r = this.currentQuery, i = this.options, s = this.currentResult, a = this.currentResultState, l = this.currentResultOptions, u = e !== r, d = u ? e.state : this.currentQueryInitialState, p = u ? this.currentResult : this.previousQueryResult, g = e.state, y = g.dataUpdatedAt, v = g.error, b = g.errorUpdatedAt, x = g.isFetching, C = g.status, w = !1, A = !1;
				if (t.optimisticResults) {
					var E = this.hasListeners(), R = !E && h(e, t), T = E && m(e, r, t, i);
					(R || T) && (x = !0, y || (C = "loading"));
				}
				if (t.keepPreviousData && !g.dataUpdateCount && (null == p ? void 0 : p.isSuccess) && "error" !== C) n = p.data, y = p.dataUpdatedAt, C = p.status, w = !0;
				else if (t.select && void 0 !== g.data) if (s && g.data === (null == a ? void 0 : a.data) && t.select === this.selectFn) n = this.selectResult;
				else try {
					this.selectFn = t.select, n = t.select(g.data), !1 !== t.structuralSharing && (n = (0, o.BH)(null == s ? void 0 : s.data, n)), this.selectResult = n, this.selectError = null;
				} catch (e) {
					(0, c.t)().error(e), this.selectError = e;
				}
				else n = g.data;
				if (void 0 !== t.placeholderData && void 0 === n && ("loading" === C || "idle" === C)) {
					var M;
					if ((null == s ? void 0 : s.isPlaceholderData) && t.placeholderData === (null == l ? void 0 : l.placeholderData)) M = s.data;
					else if (M = "function" == typeof t.placeholderData ? t.placeholderData() : t.placeholderData, t.select && void 0 !== M) try {
						M = t.select(M), !1 !== t.structuralSharing && (M = (0, o.BH)(null == s ? void 0 : s.data, M)), this.selectError = null;
					} catch (e) {
						(0, c.t)().error(e), this.selectError = e;
					}
					void 0 !== M && (C = "success", n = M, A = !0);
				}
				return this.selectError && (v = this.selectError, n = this.selectResult, b = Date.now(), C = "error"), {
					status: C,
					isLoading: "loading" === C,
					isSuccess: "success" === C,
					isError: "error" === C,
					isIdle: "idle" === C,
					data: n,
					dataUpdatedAt: y,
					error: v,
					errorUpdatedAt: b,
					failureCount: g.fetchFailureCount,
					errorUpdateCount: g.errorUpdateCount,
					isFetched: g.dataUpdateCount > 0 || g.errorUpdateCount > 0,
					isFetchedAfterMount: g.dataUpdateCount > d.dataUpdateCount || g.errorUpdateCount > d.errorUpdateCount,
					isFetching: x,
					isRefetching: x && "loading" !== C,
					isLoadingError: "error" === C && 0 === g.dataUpdatedAt,
					isPlaceholderData: A,
					isPreviousData: w,
					isRefetchError: "error" === C && 0 !== g.dataUpdatedAt,
					isStale: f(e, t),
					refetch: this.refetch,
					remove: this.remove
				};
			}, n.shouldNotifyListeners = function(e, t) {
				if (!t) return !0;
				var n = this.options, r = n.notifyOnChangeProps, i = n.notifyOnChangePropsExclusions;
				if (!r && !i) return !0;
				if ("tracked" === r && !this.trackedProps.length) return !0;
				var o = "tracked" === r ? this.trackedProps : r;
				return Object.keys(e).some((function(n) {
					var r = n, s = e[r] !== t[r], a = null == o ? void 0 : o.some((function(e) {
						return e === n;
					})), l = null == i ? void 0 : i.some((function(e) {
						return e === n;
					}));
					return s && !l && (!o || a);
				}));
			}, n.updateResult = function(e) {
				var t = this.currentResult;
				if (this.currentResult = this.createResult(this.currentQuery, this.options), this.currentResultState = this.currentQuery.state, this.currentResultOptions = this.options, !(0, o.f8)(this.currentResult, t)) {
					var n = { cache: !0 };
					!1 !== (null == e ? void 0 : e.listeners) && this.shouldNotifyListeners(this.currentResult, t) && (n.listeners = !0), this.notify((0, r.A)({}, n, e));
				}
			}, n.updateQuery = function() {
				var e = this.client.getQueryCache().build(this.client, this.options);
				if (e !== this.currentQuery) {
					var t = this.currentQuery;
					this.currentQuery = e, this.currentQueryInitialState = e.state, this.previousQueryResult = this.currentResult, this.hasListeners() && (null == t || t.removeObserver(this), e.addObserver(this));
				}
			}, n.onQueryUpdate = function(e) {
				var t = {};
				"success" === e.type ? t.onSuccess = !0 : "error" !== e.type || (0, u.wm)(e.error) || (t.onError = !0), this.updateResult(t), this.hasListeners() && this.updateTimers();
			}, n.notify = function(e) {
				var t = this;
				s.j.batch((function() {
					e.onSuccess ? (null == t.options.onSuccess || t.options.onSuccess(t.currentResult.data), null == t.options.onSettled || t.options.onSettled(t.currentResult.data, null)) : e.onError && (null == t.options.onError || t.options.onError(t.currentResult.error), null == t.options.onSettled || t.options.onSettled(void 0, t.currentResult.error)), e.listeners && t.listeners.forEach((function(e) {
						e(t.currentResult);
					})), e.cache && t.client.getQueryCache().notify({
						query: t.currentQuery,
						type: "observerResultsUpdated"
					});
				}));
			}, t;
		}(l.Q);
		function h(e, t) {
			return function(e, t) {
				return !(!1 === t.enabled || e.state.dataUpdatedAt || "error" === e.state.status && !1 === t.retryOnMount);
			}(e, t) || e.state.dataUpdatedAt > 0 && p(e, t, t.refetchOnMount);
		}
		function p(e, t, n) {
			if (!1 !== t.enabled) {
				var r = "function" == typeof n ? n(e) : n;
				return "always" === r || !1 !== r && f(e, t);
			}
			return !1;
		}
		function m(e, t, n, r) {
			return !1 !== n.enabled && (e !== t || !1 === r.enabled) && (!n.suspense || "error" !== e.state.status) && f(e, n);
		}
		function f(e, t) {
			return e.isStaleByTime(t.staleTime);
		}
		var g = n(96540);
		var y, v = g.createContext((y = !1, {
			clearReset: function() {
				y = !1;
			},
			reset: function() {
				y = !0;
			},
			isReset: function() {
				return y;
			}
		})), b = function() {
			return g.useContext(v);
		}, x = n(64360), C = n(84439);
		function w(e, t, n) {
			return function(e, t) {
				var n = g.useRef(!1), r = g.useState(0)[1], i = (0, x.j)(), o = b(), a = i.defaultQueryObserverOptions(e);
				a.optimisticResults = !0, a.onError && (a.onError = s.j.batchCalls(a.onError)), a.onSuccess && (a.onSuccess = s.j.batchCalls(a.onSuccess)), a.onSettled && (a.onSettled = s.j.batchCalls(a.onSettled)), a.suspense && ("number" != typeof a.staleTime && (a.staleTime = 1e3), 0 === a.cacheTime && (a.cacheTime = 1)), (a.suspense || a.useErrorBoundary) && (o.isReset() || (a.retryOnMount = !1));
				var l = g.useState((function() {
					return new t(i, a);
				}))[0], c = l.getOptimisticResult(a);
				if (g.useEffect((function() {
					n.current = !0, o.clearReset();
					var e = l.subscribe(s.j.batchCalls((function() {
						n.current && r((function(e) {
							return e + 1;
						}));
					})));
					return l.updateResult(), function() {
						n.current = !1, e();
					};
				}), [o, l]), g.useEffect((function() {
					l.setOptions(a, { listeners: !1 });
				}), [a, l]), a.suspense && c.isLoading) throw l.fetchOptimistic(a).then((function(e) {
					var t = e.data;
					null == a.onSuccess || a.onSuccess(t), null == a.onSettled || a.onSettled(t, null);
				})).catch((function(e) {
					o.clearReset(), null == a.onError || a.onError(e), null == a.onSettled || a.onSettled(void 0, e);
				}));
				if (c.isError && !o.isReset() && !c.isFetching && (0, C.G)(a.suspense, a.useErrorBoundary, [c.error, l.getCurrentQuery()])) throw c.error;
				return "tracked" === a.notifyOnChangeProps && (c = l.trackResult(c, a)), c;
			}((0, o.vh)(e, t, n), d);
		}
	},
	80973: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(38267), i = n(78057);
		const o = (0, r.Ay)(i.A).withConfig({
			displayName: "BigToggleButton",
			componentId: "sc-v713j9-0"
		})([
			"",
			" width:44px;height:24px;&:before{width:20px;height:20px;border-radius:10px;}&:not(:disabled):hover:active:before{width:27px;}",
			""
		], ((e) => e.knockoutCompatibilityMode ? "&&& { " : ""), ((e) => e.knockoutCompatibilityMode ? "}" : ""));
	},
	81702: (e, t, n) => {
		"use strict";
		n.d(t, {
			c: () => r,
			A: () => p
		});
		var r, i = n(96540), o = n(26739), s = n(17862), a = n(22736), l = n(94018), c = n(26829), u = n(38391);
		function d() {
			return d = Object.assign ? Object.assign.bind() : function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, d.apply(null, arguments);
		}
		!function(e) {
			e.BRAND = "brand", e.ACCENT = "accent", e.TRANSPARENT = "transparent";
		}(r || (r = {}));
		const h = (0, o.Ay)(s.A, { shouldForwardProp: (e) => "chipStyle" !== e && "accentColor" !== e && "brandVariant" !== e })((({ chipStyle: e = r.BRAND, accentColor: t = "electricRed", brandVariant: n = u.bo.PURPLE }) => {
			const i = function(e, t, n) {
				const i = (0, u.Rw)(n);
				switch (e) {
					case r.BRAND: return {
						color: u.ct.text.onCTA,
						background: i.enabled,
						hover: i.hover,
						active: i.pressed
					};
					case r.ACCENT: {
						const e = u.ct.accent[t], n = u.ct.state.transparent.hover, r = u.ct.state.transparent.pressed;
						return {
							color: u.ct.text.onCTA,
							background: e,
							hover: `linear-gradient(0deg, ${n}, ${n}), ${e}`,
							active: `linear-gradient(0deg, ${r}, ${r}), ${e}`
						};
					}
					case r.TRANSPARENT: return {
						color: u.ct.text.primary,
						background: u.ct.state.transparent.enabled,
						hover: u.ct.state.transparent.hover,
						active: u.ct.state.transparent.pressed
					};
				}
			}(e, t, n);
			return {
				...l.Bt,
				overflow: "hidden",
				display: "inline-flex",
				height: c.A["spacing-twenty"],
				padding: `0 ${c.A["spacing-two"]}px 0 ${c.A["spacing-four"]}px`,
				justifyContent: "center",
				alignItems: "center",
				color: i.color,
				backgroundColor: i.background,
				"& .MuiChip-label": { padding: `0 ${c.A["spacing-four"]}px 0 ${c.A["spacing-two"]}px` },
				"&:not(:has(.MuiChip-deleteIcon))": {
					paddingRight: 6,
					"& .MuiChip-label": { paddingRight: 0 }
				},
				"&:not(:has(.MuiChip-icon))": {
					paddingLeft: 6,
					"& .MuiChip-label": { paddingLeft: 0 }
				},
				"&.Mui-disabled": { background: u.ct.state.transparent.disabled },
				"&.MuiChip-clickable": {
					"&:hover": { background: i.hover },
					"&:active:not(:has(.MuiChip-deleteIcon:active))": { background: i.active }
				},
				"& .MuiChip-icon": {
					height: c.A["spacing-twelve"],
					width: c.A["spacing-twelve"],
					fill: i.color,
					marginRight: 0,
					marginLeft: 0
				},
				"& .MuiChip-deleteIcon": {
					borderRadius: c.A["radius-full"],
					height: c.A["spacing-sixteen"],
					width: c.A["spacing-sixteen"],
					fill: i.color,
					marginRight: 0,
					marginLeft: 0,
					background: u.ct.state.transparent.enabled,
					"&:hover": { background: u.ct.state.transparent.hover },
					"&:active": { background: u.ct.state.transparent.pressed }
				}
			};
		})), p = function({ ...e }) {
			return i.createElement(h, d({ deleteIcon: i.createElement(a.A, { onMouseDown: (e) => e.stopPropagation() }) }, e));
		};
	},
	82382: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var r = n(38267), i = n(49175), o = n(87345);
		const s = (0, r.Ay)(i.A).withConfig({
			displayName: "LargePositiveButton",
			componentId: "sc-k1vm6u-0"
		})(["", ""], o.cU);
	},
	83131: (e, t, n) => {
		"use strict";
		function r(e) {
			return null === e ? NaN : +e;
		}
		function* i(e, t) {
			if (void 0 === t) for (let t of e) null != t && (t = +t) >= t && (yield t);
			else {
				let n = -1;
				for (let r of e) null != (r = t(r, ++n, e)) && (r = +r) >= r && (yield r);
			}
		}
		n.d(t, {
			A: () => r,
			n: () => i
		});
	},
	83592: (e, t, n) => {
		"use strict";
		n.d(t, { Ay: () => g });
		var r = n(96540), i = n(5556), o = n.n(i), s = n(38267), a = n(46942), l = n.n(a), c = n(43874), u = n(23778);
		const d = s.Ay.div.withConfig({
			displayName: "Fader__Container",
			componentId: "sc-12w68hl-0"
		})([
			"height:",
			"px;position:relative;width:",
			"px;"
		], (({ height: e }) => e), (({ width: e }) => e)), h = (0, s.Ay)(u.W8).withConfig({
			displayName: "Fader__GainRangeInput",
			componentId: "sc-12w68hl-1"
		})([
			"&&&{transform:rotate(270deg) translateX(-100%);transform-origin:top left;&.focus,&:focus{background-color:",
			";outline:1px solid ",
			";}}"
		], (({ theme: e }) => e.colors.BLACK_PRIMARY_100), (({ theme: e }) => e.colors.BRAND_ORANGE)), p = s.Ay.label.withConfig({
			displayName: "Fader__Label",
			componentId: "sc-12w68hl-2"
		})([
			"&&&{all:unset;",
			" align-items:center;color:",
			";font-size:",
			"px;display:flex;justify-content:center;left:2px;position:absolute;text-align:center;top:2px;width:calc(100% - 4px);}"
		], c.xK, (({ theme: e }) => e.colors.GREY_PRIMARY_70), ((e) => e.labelFontSize)), m = {
			labelFontSize: o().number,
			className: o().string,
			label: o().string,
			level: o().number.isRequired,
			step: o().number,
			height: o().number,
			id: o().string,
			max: o().number,
			min: o().number,
			name: o().string,
			onLevelChanged: o().func.isRequired,
			width: o().number,
			disableTab: o().bool
		};
		function f(e) {
			const { className: t, labelFontSize: n = 12, label: i, level: o, id: s, onLevelChanged: a, step: c = 5, height: u = 160, max: m = 100, min: f = 0, width: g = 40, disableTab: y = !1 } = e, [v, b] = (0, r.useState)(!1);
			return r.createElement(d, {
				className: t,
				height: u,
				onBlur: () => {
					b(!1);
				},
				onFocus: () => {
					b(!0);
				},
				onWheel: (e) => {
					e.target.focus();
					const t = e.deltaY > 0 ? ((e, t, n) => Math.max(e - n, t))(o, f, c) : ((e, t, n) => Math.min(e + n, t))(o, m, c);
					a(t);
				},
				width: g
			}, r.createElement(h, {
				className: l()({ focus: v }),
				id: `${s}-range-input`,
				max: m,
				height: g,
				min: f,
				name: `${s}-range-input`,
				onChange: (e) => {
					const t = e.target.valueAsNumber;
					a(t);
				},
				padding: 28,
				value: o,
				step: c,
				width: u,
				disableTab: y
			}), r.createElement(p, {
				htmlFor: `${s}-range-input`,
				labelFontSize: n
			}, i));
		}
		f.propTypes = m;
		const g = f;
	},
	84439: (e, t, n) => {
		"use strict";
		function r(e, t, n) {
			return "function" == typeof t ? t.apply(void 0, n) : "boolean" == typeof t ? t : !!e;
		}
		n.d(t, { G: () => r });
	},
	85022: (e, t, n) => {
		"use strict";
		n.d(t, { W: () => o });
		var r = n(96540), i = n(6196);
		function o(e) {
			return r.createElement(i.A, e, r.createElement("path", { d: "M6.66538 21.3112C6.48344 21.3112 6.28851 21.3112 6.08058 21.2722C4.97597 21.1293 4.09227 20.7654 3.4425 20.1936C2.15595 19.063 2 17.3216 2 15.9311C2 14.4496 3.35153 13.0461 5.02795 12.6302C3.97532 13.7479 3.06563 14.9954 3.46849 17.0877C3.67642 18.1533 5.10592 19.2839 6.8993 19.2839C7.51008 19.2839 8.10788 19.154 8.67968 18.8941C8.67968 18.8941 9.32945 19.141 9.55037 19.219C9.7583 19.2969 9.97922 19.3879 10.2131 19.4659C9.74531 20.0897 8.58871 21.2982 6.66538 21.2982L6.66538 21.3112Z" }), r.createElement("path", { d: "M14.0597 5.11913C13.5398 5.30107 13.2149 5.72992 13.3319 6.0678C13.4489 6.40568 13.9687 6.53564 14.4885 6.3537C15.0083 6.17176 15.3332 5.74291 15.2163 5.40503C15.0993 5.06715 14.5795 4.93719 14.0597 5.11913ZM14.4105 6.13278C14.0856 6.24974 13.7608 6.15877 13.6958 5.95084C13.6178 5.74291 13.8257 5.47001 14.1506 5.36604C14.4755 5.24908 14.8004 5.34005 14.8654 5.54798C14.9433 5.75591 14.7354 6.02881 14.4105 6.13278Z" }), r.createElement("path", { d: "M14.2287 5.62586C14.1377 5.66485 14.0727 5.74282 14.0987 5.8078C14.1247 5.87278 14.2157 5.89877 14.3196 5.85978C14.4106 5.82079 14.4756 5.74282 14.4496 5.67784C14.4236 5.61287 14.3326 5.58688 14.2287 5.62586Z" }), r.createElement("path", { d: "M16.659 3.97524C16.1911 3.42943 15.6323 2.92261 14.6967 2.92261C13.683 2.92261 12.3705 3.35146 11.7077 4.57303C10.6551 6.49636 9.58944 8.80956 9.58944 9.65426C9.58944 10.2131 10.0703 10.33 10.4601 10.33C11.0059 10.33 12.4874 9.77122 14.2548 8.70559C15.8013 7.76992 17.3867 6.6653 17.3867 5.62567C17.3867 5.14483 17.1138 4.53405 16.646 3.98824L16.659 3.97524ZM12.5004 5.13184C12.6564 5.07986 12.7993 5.11884 12.8383 5.20981C12.8773 5.31378 12.7733 5.43073 12.6304 5.48272C12.4744 5.5347 12.3315 5.49571 12.2925 5.40474C12.2535 5.30078 12.3575 5.18382 12.5004 5.13184ZM14.6187 6.71729C13.8909 6.9772 13.1632 6.83425 12.8773 6.43139L12.4874 6.56134C12.3315 6.61332 12.1885 6.57434 12.1495 6.48337C12.1106 6.3794 12.2145 6.26244 12.3575 6.21046L12.7473 6.08051C12.7213 5.65166 13.0852 5.17082 13.67 4.88492L13.579 4.62502C13.5401 4.52105 13.644 4.40409 13.787 4.35211C13.9429 4.30013 14.0859 4.33911 14.1249 4.43008L14.2158 4.68999C14.9436 4.53405 15.6063 4.74197 15.7623 5.22281C15.9442 5.76862 15.4374 6.43139 14.6057 6.71729L14.6187 6.71729Z" }), r.createElement("path", { d: "M21.8441 11.1098C21.3762 8.83562 19.9207 6.22353 19.128 4.872C18.1793 3.23457 16.8408 2 15.0214 2C13.358 2 11.6816 2.75374 10.7979 4.37817C10.2261 5.43081 9.30342 6.75634 8.75761 8.45875C8.5237 9.22548 8.26379 9.73231 7.95189 10.2131C7.54903 10.7979 7.02922 11.3048 6.26248 12.0975C6.2235 12.1365 6.19751 12.1625 6.17151 12.1885C6.09354 12.2664 6.01557 12.3574 5.9376 12.4354L5.9246 12.4354C4.67703 13.7219 3.71537 14.8005 4.11823 16.8408C4.35215 18.0234 6.56138 19.3749 8.77061 18.2833C9.0825 18.4003 9.40738 18.5302 9.73227 18.6472C10.0572 18.7772 10.395 18.8941 10.7589 19.0111C11.6686 19.31 12.6952 19.5309 13.9688 19.5309C20.1676 19.5309 22 14.9305 22 12.4354C22 12.0195 21.935 11.5647 21.8441 11.1098ZM11.1878 4.24822C11.9805 2.81872 13.514 2.24692 14.8005 2.24692C15.9311 2.24692 16.6329 2.81872 17.2307 3.54646C17.7765 4.18324 18.1273 4.93698 18.1273 5.57376C18.1273 6.91229 16.334 8.15986 14.4886 9.27747C12.6433 10.3951 10.8629 11.1358 10.0961 11.1358C9.73227 11.1358 8.7966 11.0319 8.7966 10.0572C8.7966 8.86161 10.408 5.69072 11.1878 4.24822ZM9.34241 14.0468C9.51135 14.0468 9.6543 14.1898 9.6543 14.3587C9.6543 14.5276 9.51135 14.6706 9.34241 14.6706C9.17347 14.6706 9.03052 14.5276 9.03052 14.3587C9.03052 14.1898 9.17347 14.0468 9.34241 14.0468ZM9.31642 13.566C9.31642 13.397 9.45937 13.2541 9.62831 13.2541C9.79725 13.2541 9.9402 13.397 9.9402 13.566C9.9402 13.7349 9.79725 13.8779 9.62831 13.8779C9.45937 13.8779 9.31642 13.7349 9.31642 13.566ZM10.3041 14.4627C10.1351 14.4627 9.99218 14.3197 9.99218 14.1508C9.99218 13.9818 10.1351 13.8389 10.3041 13.8389C10.473 13.8389 10.616 13.9818 10.616 14.1508C10.616 14.3197 10.473 14.4627 10.3041 14.4627Z" }));
		}
	},
	85508: (e, t, n) => {
		var r = n(86151), i = n(36800), o = n(17400);
		e.exports = function(e) {
			return function(t, n, s) {
				return s && "number" != typeof s && i(t, n, s) && (n = s = void 0), t = o(t), void 0 === n ? (n = t, t = 0) : n = o(n), s = void 0 === s ? t < n ? 1 : -1 : o(s), r(t, n, s, e);
			};
		};
	},
	86151: (e) => {
		var t = Math.ceil, n = Math.max;
		e.exports = function(e, r, i, o) {
			for (var s = -1, a = n(t((r - e) / (i || 1)), 0), l = Array(a); a--;) l[o ? a : ++s] = e, e += i;
			return l;
		};
	},
	86719: (e, t, n) => {
		"use strict";
		n.d(t, { t: () => r });
		const r = (0, n(96540).createContext)(null);
	},
	86773: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => l });
		var r = n(96540), i = n(38267);
		const o = (0, i.AH)(["background-color:initial;border:initial;border-radius:initial;color:initial;display:initial;height:initial;margin:initial;min-width:initial;opacity:initial;width:initial;"]), s = i.Ay.button.withConfig({
			displayName: "OptionsButton__Container",
			componentId: "sc-1gtp1fq-0"
		})([
			"",
			" ",
			" display:flex;align-items:center;justify-content:center;height:36px;width:36px;border-radius:50%;border:2px solid ",
			";background-color:",
			";cursor:pointer;&:hover{background-color:",
			";}&:active{padding:0;border:2px solid ",
			";background-color:",
			";}&:disabled{border:2px solid transparent;background-color:",
			";cursor:not-allowed;&:hover{border:2px solid ",
			";}}",
			""
		], ((e) => e.knockoutCompatibilityMode ? "&&& { " : ""), ((e) => e.knockoutCompatibilityMode ? o : ""), (({ theme: e }) => e.colors.SECONDARY_TROUT_80), (({ theme: e }) => e.colors.GREY_PRIMARY_10), (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.SECONDARY_TROUT_70), (({ theme: e }) => e.colors.SECONDARY_TROUT_10), (({ theme: e }) => e.colors.SECONDARY_TROUT_20), (({ theme: e }) => e.colors.SECONDARY_TROUT_90), ((e) => e.knockoutCompatibilityMode ? "}" : "")), a = i.Ay.div.withConfig({
			displayName: "OptionsButton__Dot",
			componentId: "sc-1gtp1fq-1"
		})([
			"width:4px;height:4px;background:",
			";border-radius:50%;& + &{margin-left:2px;}",
			":hover &{background:",
			";}",
			":active &{background:",
			";}",
			":disabled &{background:",
			";}"
		], (({ theme: e }) => e.colors.GREY_PRIMARY_90), s, (({ theme: e }) => e.colors.GREY_PRIMARY_100), s, (({ theme: e }) => e.colors.GREY_PRIMARY_90), s, (({ theme: e }) => e.colors.GREY_PRIMARY_60));
		function l(e) {
			return r.createElement(s, e, r.createElement(a, null), r.createElement(a, null), r.createElement(a, null));
		}
	},
	87371: (e, t, n) => {
		"use strict";
		t.A = void 0;
		var r, i = function(e) {
			if (e && e.__esModule) return e;
			if (null === e || "object" !== a(e) && "function" != typeof e) return { default: e };
			var t = s();
			if (t && t.has(e)) return t.get(e);
			var n = {}, r = Object.defineProperty && Object.getOwnPropertyDescriptor;
			for (var i in e) if (Object.prototype.hasOwnProperty.call(e, i)) {
				var o = r ? Object.getOwnPropertyDescriptor(e, i) : null;
				o && (o.get || o.set) ? Object.defineProperty(n, i, o) : n[i] = e[i];
			}
			return n.default = e, t && t.set(e, n), n;
		}(n(96540)), o = (r = n(46942)) && r.__esModule ? r : { default: r };
		function s() {
			if ("function" != typeof WeakMap) return null;
			var e = new WeakMap();
			return s = function() {
				return e;
			}, e;
		}
		function a(e) {
			return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
				return typeof e;
			} : function(e) {
				return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
			}, a(e);
		}
		function l() {
			return l = Object.assign || function(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = arguments[t];
					for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
				}
				return e;
			}, l.apply(this, arguments);
		}
		function c(e, t) {
			var n = Object.keys(e);
			if (Object.getOwnPropertySymbols) {
				var r = Object.getOwnPropertySymbols(e);
				t && (r = r.filter((function(t) {
					return Object.getOwnPropertyDescriptor(e, t).enumerable;
				}))), n.push.apply(n, r);
			}
			return n;
		}
		function u(e, t, n) {
			return t in e ? Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = n, e;
		}
		function d(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		function h(e) {
			return h = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
				return e.__proto__ || Object.getPrototypeOf(e);
			}, h(e);
		}
		function p(e) {
			if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
			return e;
		}
		function m(e, t) {
			return m = Object.setPrototypeOf || function(e, t) {
				return e.__proto__ = t, e;
			}, m(e, t);
		}
		var f = "Select...", g = function(e) {
			function t(e) {
				var n;
				return function(e, t) {
					if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
				}(this, t), (n = function(e, t) {
					return !t || "object" !== a(t) && "function" != typeof t ? p(e) : t;
				}(this, h(t).call(this, e))).state = {
					selected: n.parseValue(e.value, e.options) || {
						label: void 0 === e.placeholder ? f : e.placeholder,
						value: ""
					},
					isOpen: !1
				}, n.dropdownRef = (0, i.createRef)(), n.mounted = !0, n.handleDocumentClick = n.handleDocumentClick.bind(p(n)), n.fireChangeEvent = n.fireChangeEvent.bind(p(n)), n;
			}
			var n, r;
			return function(e, t) {
				if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
				e.prototype = Object.create(t && t.prototype, { constructor: {
					value: e,
					writable: !0,
					configurable: !0
				} }), t && m(e, t);
			}(t, e), n = t, r = [
				{
					key: "componentDidUpdate",
					value: function(e) {
						if (this.props.value !== e.value) if (this.props.value) {
							var t = this.parseValue(this.props.value, this.props.options);
							t !== this.state.selected && this.setState({ selected: t });
						} else this.setState({ selected: {
							label: void 0 === this.props.placeholder ? f : this.props.placeholder,
							value: ""
						} });
					}
				},
				{
					key: "componentDidMount",
					value: function() {
						document.addEventListener("click", this.handleDocumentClick, !1), document.addEventListener("touchend", this.handleDocumentClick, !1);
					}
				},
				{
					key: "componentWillUnmount",
					value: function() {
						this.mounted = !1, document.removeEventListener("click", this.handleDocumentClick, !1), document.removeEventListener("touchend", this.handleDocumentClick, !1);
					}
				},
				{
					key: "handleMouseDown",
					value: function(e) {
						this.props.onFocus && "function" == typeof this.props.onFocus && this.props.onFocus(this.state.isOpen), "mousedown" === e.type && 0 !== e.button || (e.stopPropagation(), e.preventDefault(), this.props.disabled || this.setState({ isOpen: !this.state.isOpen }));
					}
				},
				{
					key: "parseValue",
					value: function(e, t) {
						var n;
						if ("string" == typeof e) for (var r = 0, i = t.length; r < i; r++) if ("group" === t[r].type) {
							var o = t[r].items.filter((function(t) {
								return t.value === e;
							}));
							o.length && (n = o[0]);
						} else void 0 !== t[r].value && t[r].value === e && (n = t[r]);
						return n || e;
					}
				},
				{
					key: "setValue",
					value: function(e, t) {
						var n = {
							selected: {
								value: e,
								label: t
							},
							isOpen: !1
						};
						this.fireChangeEvent(n), this.setState(n);
					}
				},
				{
					key: "fireChangeEvent",
					value: function(e) {
						e.selected !== this.state.selected && this.props.onChange && this.props.onChange(e.selected);
					}
				},
				{
					key: "renderOption",
					value: function(e) {
						var t, n = e.value;
						void 0 === n && (n = e.label || e);
						var r = e.label || e.value || e, s = n === this.state.selected.value || n === this.state.selected, a = (u(t = {}, "".concat(this.props.baseClassName, "-option"), !0), u(t, e.className, !!e.className), u(t, "is-selected", s), t), d = (0, o.default)(a), h = Object.keys(e.data || {}).reduce((function(t, n) {
							return function(e) {
								for (var t = 1; t < arguments.length; t++) {
									var n = null != arguments[t] ? arguments[t] : {};
									t % 2 ? c(n, !0).forEach((function(t) {
										u(e, t, n[t]);
									})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(n).forEach((function(t) {
										Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
									}));
								}
								return e;
							}({}, t, u({}, "data-".concat(n), e.data[n]));
						}), {});
						return i.default.createElement("div", l({
							key: n,
							className: d,
							onMouseDown: this.setValue.bind(this, n, r),
							onClick: this.setValue.bind(this, n, r),
							role: "option",
							"aria-selected": s ? "true" : "false"
						}, h), r);
					}
				},
				{
					key: "buildMenu",
					value: function() {
						var e = this, t = this.props, n = t.options, r = t.baseClassName, o = n.map((function(t) {
							if ("group" === t.type) {
								var n = i.default.createElement("div", { className: "".concat(r, "-title") }, t.name), o = t.items.map((function(t) {
									return e.renderOption(t);
								}));
								return i.default.createElement("div", {
									className: "".concat(r, "-group"),
									key: t.name,
									role: "listbox",
									tabIndex: "-1"
								}, n, o);
							}
							return e.renderOption(t);
						}));
						return o.length ? o : i.default.createElement("div", { className: "".concat(r, "-noresults") }, "No options found");
					}
				},
				{
					key: "handleDocumentClick",
					value: function(e) {
						this.mounted && (this.dropdownRef.current.contains(e.target) || this.state.isOpen && this.setState({ isOpen: !1 }));
					}
				},
				{
					key: "isValueSelected",
					value: function() {
						return "string" == typeof this.state.selected || "" !== this.state.selected.value;
					}
				},
				{
					key: "render",
					value: function() {
						var e, t, n, r, s, a = this.props, l = a.baseClassName, c = a.controlClassName, d = a.placeholderClassName, h = a.menuClassName, p = a.arrowClassName, m = a.arrowClosed, f = a.arrowOpen, g = a.className, y = this.props.disabled ? "Dropdown-disabled" : "", v = "string" == typeof this.state.selected ? this.state.selected : this.state.selected.label, b = (0, o.default)((u(e = {}, "".concat(l, "-root"), !0), u(e, g, !!g), u(e, "is-open", this.state.isOpen), e)), x = (0, o.default)((u(t = {}, "".concat(l, "-control"), !0), u(t, c, !!c), u(t, y, !!y), t)), C = (0, o.default)((u(n = {}, "".concat(l, "-placeholder"), !0), u(n, d, !!d), u(n, "is-selected", this.isValueSelected()), n)), w = (0, o.default)((u(r = {}, "".concat(l, "-menu"), !0), u(r, h, !!h), r)), A = (0, o.default)((u(s = {}, "".concat(l, "-arrow"), !0), u(s, p, !!p), s)), E = i.default.createElement("div", { className: C }, v), R = this.state.isOpen ? i.default.createElement("div", {
							className: w,
							"aria-expanded": "true"
						}, this.buildMenu()) : null;
						return i.default.createElement("div", {
							ref: this.dropdownRef,
							className: b
						}, i.default.createElement("div", {
							className: x,
							onMouseDown: this.handleMouseDown.bind(this),
							onTouchEnd: this.handleMouseDown.bind(this),
							"aria-haspopup": "listbox"
						}, E, i.default.createElement("div", { className: "".concat(l, "-arrow-wrapper") }, f && m ? this.state.isOpen ? f : m : i.default.createElement("span", { className: A }))), R);
					}
				}
			], r && d(n.prototype, r), t;
		}(i.Component);
		g.defaultProps = { baseClassName: "Dropdown" };
		var y = g;
		t.A = y;
	},
	88077: (e, t, n) => {
		"use strict";
		n.d(t, { p: () => r });
		const r = n(38267).Ay.input.withConfig({
			displayName: "Input",
			componentId: "sc-1e9zwcg-0"
		})(["border:1px solid #666666 !important;box-sizing:border-box;border-radius:2px !important;min-width:auto !important;box-shadow:none !important;background-color:transparent !important;font-size:14px;color:#cccccc !important;padding:1em;&:hover{border-color:#cccccc;}"]);
	},
	88629: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" }), "ExpandMore");
	},
	89120: (e, t, n) => {
		"use strict";
		n.d(t, { xQ: () => o });
		var r = n(96540), i = n(86719);
		function o(e = !0) {
			const t = (0, r.useContext)(i.t);
			if (null === t) return [!0, null];
			const { isPresent: n, onExitComplete: o, register: s } = t, a = (0, r.useId)();
			(0, r.useEffect)((() => {
				e && s(a);
			}), [e]);
			const l = (0, r.useCallback)((() => e && o && o(a)), [
				a,
				o,
				e
			]);
			return !n && o ? [!1, l] : [!0];
		}
	},
	91645: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2" }), "MoreHorizOutlined");
	},
	92388: (e, t, n) => {
		"use strict";
		e.exports = n.p + "6ed8c36be52c77fdaae9.png";
	},
	92679: (e, t, n) => {
		"use strict";
		e.exports = n.p + "858a54a815227eec25f1.png";
	},
	94056: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => o });
		var r = n(16290), i = n(74848);
		const o = (0, r.A)((0, i.jsx)("path", { d: "M15 4v7H5.17l-.59.59-.58.58V4zm1-2H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1m5 4h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1" }), "QuestionAnswerOutlined");
	},
	94060: (e, t, n) => {
		"use strict";
		n.d(t, {
			E5: () => o,
			Ji: () => s,
			bs: () => i,
			zP: () => r
		});
		const r = (e, t) => e.find((({ kind: e, label: n }) => {
			let r = !1;
			if ("audioinput" === e) {
				if (Array.isArray(t)) r = t.some(((e) => -1 !== n.indexOf(e)));
				else if ("string" == typeof t) r = -1 !== n.replace(" +SSE3", "").indexOf(t);
				else if (t instanceof RegExp) {
					var i;
					r = (null === (i = n.match(t)) || void 0 === i ? void 0 : i.length) > 0;
				}
			}
			return r;
		})), i = (e) => e.find((({ deviceId: e, kind: t }) => {
			let n = !1;
			return "audioinput" === t && (n = "default" === e), n;
		})), o = async () => await navigator.mediaDevices.enumerateDevices(), s = async (e) => await navigator.mediaDevices.getUserMedia({
			audio: { deviceId: { exact: e.deviceId } },
			video: !1
		});
	},
	94660: (e, t, n) => {
		"use strict";
		n.d(t, { A: () => s });
		var r = n(52016), i = n(76502), o = n(99065);
		function s() {
			var e, t = 0, n = 1, a = 1, l = [.5], c = [0, 1];
			function u(t) {
				return null != t && t <= t ? c[(0, r.Ay)(l, t, 0, a)] : e;
			}
			function d() {
				var e = -1;
				for (l = new Array(a); ++e < a;) l[e] = ((e + 1) * n - (e - a) * t) / (a + 1);
				return u;
			}
			return u.domain = function(e) {
				return arguments.length ? ([t, n] = e, t = +t, n = +n, d()) : [t, n];
			}, u.range = function(e) {
				return arguments.length ? (a = (c = Array.from(e)).length - 1, d()) : c.slice();
			}, u.invertExtent = function(e) {
				var r = c.indexOf(e);
				return r < 0 ? [NaN, NaN] : r < 1 ? [t, l[0]] : r >= a ? [l[a - 1], n] : [l[r - 1], l[r]];
			}, u.unknown = function(t) {
				return arguments.length ? (e = t, u) : u;
			}, u.thresholds = function() {
				return l.slice();
			}, u.copy = function() {
				return s().domain([t, n]).range(c).unknown(e);
			}, o.C.apply((0, i.C)(u), arguments);
		}
	},
	99065: (e, t, n) => {
		"use strict";
		function r(e, t) {
			switch (arguments.length) {
				case 0: break;
				case 1:
					this.range(e);
					break;
				default: this.range(t).domain(e);
			}
			return this;
		}
		function i(e, t) {
			switch (arguments.length) {
				case 0: break;
				case 1:
					"function" == typeof e ? this.interpolator(e) : this.range(e);
					break;
				default: this.domain(e), "function" == typeof t ? this.interpolator(t) : this.range(t);
			}
			return this;
		}
		n.d(t, {
			C: () => r,
			K: () => i
		});
	}
}]);
//# sourceMappingURL=68.js.map
