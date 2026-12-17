!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "2b0e8f31-2c94-474b-af7b-29c08f7691c0", e._sentryDebugIdIdentifier = "sentry-dbid-2b0e8f31-2c94-474b-af7b-29c08f7691c0");
	} catch (e) {}
}(), (() => {
	"use strict";
	var e, t, n, o = {
		99: (e, t, n) => {
			n.d(t, { A: () => r });
			var o = n(96540);
			function a() {
				return a = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var o in n) ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
					}
					return e;
				}, a.apply(null, arguments);
			}
			function r(e) {
				return o.createElement("svg", a({}, e, {
					width: "7",
					height: "7",
					viewBox: "0 0 7 7",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}), o.createElement("path", {
					d: "M2.57971 3.50143C2.4932 3.41488 2.42894 3.35058 2.36468 3.28628C1.64975 2.57097 0.934201 1.85627 0.219891 1.14033C-0.00132319 0.918998 -0.0550819 0.676644 0.056143 0.428107C0.180344 0.150512 0.446048 -0.0331089 0.736468 0.00955046C0.876117 0.030571 1.02812 0.114035 1.1307 0.214192C1.85366 0.921471 2.56488 1.64112 3.27981 2.35643C3.34469 2.42135 3.40895 2.48565 3.50226 2.579C3.57826 2.50296 3.64129 2.4399 3.70432 2.37683C4.41925 1.66152 5.13356 0.945583 5.8491 0.230884C6.14509 -0.0646397 6.50657 -0.0770047 6.78586 0.196881C7.07567 0.480658 7.07134 0.852227 6.77165 1.1527C6.0629 1.86307 5.35292 2.57282 4.64355 3.28257C4.57929 3.34687 4.51502 3.41117 4.42481 3.50143C4.50328 3.57995 4.56631 3.64301 4.62934 3.70608C5.33871 4.41583 6.04869 5.1262 6.75806 5.83595C7.06578 6.14384 7.08061 6.50428 6.79884 6.78929C6.5078 7.08296 6.14632 7.06936 5.82748 6.75034C5.12305 6.04616 4.41925 5.34135 3.71482 4.63716C3.65118 4.57348 3.58691 4.50918 3.50226 4.42448C3.42008 4.50671 3.35643 4.57039 3.29279 4.63407C2.57786 5.34939 1.86293 6.06532 1.14738 6.78002C0.856962 7.06998 0.496717 7.07184 0.20815 6.79362C-0.0142994 6.57909 -0.0940106 6.15064 0.221126 5.85079C0.947178 5.15835 1.64542 4.43623 2.35541 3.72648C2.41967 3.66156 2.48517 3.59603 2.57971 3.50143Z",
					fill: "currentColor"
				}));
			}
		},
		28764: (e, t, n) => {
			n.d(t, {
				$n: () => a.$n,
				Ak: () => a.Ak,
				lG: () => o.l
			}), n(65067), n(81702);
			var o = n(36219), a = (n(29398), n(78389));
			n(43180), n(1621), n(3871), n(46545), n(73118), n(43469), n(46220), n(84014), n(93728), n(33326), n(5273), n(50356), n(94120), n(71160), n(14197), n(76126), n(41559), n(62988), n(6904), n(58634), n(26495), n(49514), n(4008);
		},
		36185: (e, t, n) => {
			var o = n(96540), a = n(5338), r = n(48344), i = n(20038), l = n(52799), c = n(87200);
			const s = (0, i.Z0)({
				name: "selectedTab",
				initialState: {},
				reducers: { pinnableTabNameReceived: (e, t) => {
					e.pinnableTabName = t.payload;
				} }
			}), { pinnableTabNameReceived: d } = s.actions, p = s.reducer;
			var u = n(45792);
			const g = (0, i.Nc)();
			g.startListening({
				actionCreator: u.ru,
				effect: async (e) => {
					window.api.overlay?.sendSetPinnableTabToMain(e.payload);
				}
			}), (0, i.Nc)().startListening({
				actionCreator: u.M7,
				effect: async (e) => {
					window.api.overlay?.sendGGNavigateToMain(e.payload);
				}
			});
			const h = (0, i.Nc)();
			h.startListening({
				actionCreator: u.sx,
				effect: async (e) => {
					window.api.overlay?.sendTrackEventToMain(e.payload);
				}
			});
			var m = n(39453);
			const f = (0, i.U1)({
				reducer: {
					settings: l.A,
					position: c.A,
					selectedTab: p,
					ggSubApps: m.A
				},
				middleware: (e) => e().prepend(g.middleware).prepend(h.middleware)
			});
			var C = n(71468), y = n(38267), b = n(82932);
			const v = (e) => e.settings.pinnableTabs, x = (e) => e.position.y, w = (e) => e.selectedTab.pinnableTabName;
			var k = n(58471);
			const A = (e) => e.ggSubApps.subApps;
			var E = n(66255), O = n(78823);
			n(29410), n(75574), n(97174), n(85022), n(60809), n(68273), n(9080), n(87750), n(45368), n(98199), n(42266), n(81979);
			var N = n(6196);
			function _(e) {
				return o.createElement(N.A, e, o.createElement("path", {
					fillRule: "evenodd",
					clipRule: "evenodd",
					d: "M21.9102 20.4902L20.5 21.9004L12.9697 14.3779V21L11.9697 22L10.9697 21V14H5V12C6.52852 12 7.78407 10.8636 7.97363 9.3877L2.08984 3.50977L3.5 2.10059L21.9102 20.4902ZM9.58496 10.9971C9.43046 11.351 9.23598 11.6878 9 12H10.5889L9.58496 10.9971Z",
					fill: "currentColor"
				}), o.createElement("path", {
					d: "M17 2C17.55 2 18 2.45 18 3C18 3.55 17.55 4 17 4H16V9C16 10.66 17.34 12 19 12V14H18.2285L14.0713 9.84668C14.0242 9.57113 14 9.28819 14 9V4H10V5.7793L6.41016 2.19434C6.57585 2.07251 6.77977 2 7 2H17Z",
					fill: "currentColor"
				}));
			}
			n(36500), n(95584), n(33380);
			var T = n(95408), I = n(28764);
			function B({ isOpen: e, onConfirm: t, onCancel: n, text: a }) {
				return o.createElement(I.lG, {
					title: b.PE.getText("gg.appRightClick.dialog.title"),
					isOpen: e,
					onPrimaryButtonClick: t,
					onSecondaryButtonClick: n,
					primaryButtonLabel: b.PE.getText("common.confirm"),
					secondaryButtonLabel: b.PE.getText("common.cancel"),
					secondaryButtonStyle: I.Ak.OUTLINE,
					primaryButtonStyle: I.Ak.CONTAINED,
					onClose: n
				}, a);
			}
			var R = n(78687);
			const L = () => {
				requestAnimationFrame((() => {
					window.api.overlay.hide(T.$.RightClick);
				}));
			}, S = y.Ay.div.withConfig({
				displayName: "AppRightClickMenuItem__Container",
				componentId: "sc-1mewvdo"
			})`
  display: flex;
  align-items: center;
  gap: ${({ theme: e }) => e["spacing-twelve"]}px;
  height: ${({ theme: e }) => e["spacing-thirtyTwo"]}px;
  padding: ${({ theme: e }) => e["spacing-four"]}px ${({ theme: e }) => e["spacing-twelve"]}px;
  cursor: pointer;

  ${({ theme: e }) => e.typography.body1}
  color: ${({ theme: e }) => e.forgeColors.text.primary};

  &:hover {
    background-color: ${({ theme: e }) => e.forgeColors.state.transparent.hover};
  }

  &:active {
    background-color: ${({ theme: e }) => e.forgeColors.state.transparent.pressed};
  }
  box-sizing: border-box;
`, M = [{
				pinableTabName: R.i.Sonar,
				localizationKey: "gg.appRightClick.dialog.unpinSonar"
			}, {
				pinableTabName: R.i.Moments,
				localizationKey: "gg.appRightClick.dialog.unpinMoments"
			}];
			function $({ className: e }) {
				const t = (0, C.d4)(v), n = (0, C.d4)(w), a = (0, C.d4)(A), r = (0, C.wA)(), [i, l] = (0, o.useState)(!1), c = !(!n || !t?.find(((e) => e.name === n))?.isPinned), s = (0, o.useCallback)((() => {
					l(!1), n && (r((0, u.ru)({
						name: n,
						isPinned: !c
					})), r((0, u.sx)((0, O.elementClicked)("left_nav_context_menu", "button", {
						action: c ? "unpin" : "pin",
						app_name: n,
						source: "left_nav_context_menu"
					}))), L());
				}), [
					r,
					n,
					c
				]);
				if (!n || !a) return null;
				const d = k.F[n], p = M.find(((e) => e.pinableTabName === n)), g = c && p && void 0 !== d && a[d]?.isEnabled, h = void 0 !== p?.localizationKey ? b.PE.getText(p?.localizationKey) : "";
				return o.createElement(o.Fragment, null, o.createElement(S, {
					className: e,
					onClick: () => {
						g ? l(!0) : s();
					}
				}, c ? o.createElement(o.Fragment, null, o.createElement(_, null), o.createElement("div", null, b.PE.getText("gg.apps.unpin"))) : o.createElement(o.Fragment, null, o.createElement(E.A, null), o.createElement("div", null, b.PE.getText("gg.apps.pin")))), o.createElement(B, {
					isOpen: i,
					text: h,
					onConfirm: s,
					onCancel: () => {
						l(!1), L();
					}
				}));
			}
			const P = y.Ay.div.withConfig({
				displayName: "AppRightClickMenu__Container",
				componentId: "sc-1kfrjoz"
			})`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  overflow: hidden;
  font-family: ${({ theme: e }) => e.font};
  min-width: 200px;
  height: ${({ theme: e }) => e["spacing-fourtyEight"]}px;

  border: 2px solid ${({ theme: e }) => e.forgeColors.stroke.border};
  border-radius: ${({ theme: e }) => e["radius-eight"]}px;
  background-color: ${({ theme: e }) => e.forgeColors.background.elevation2};
  box-shadow: 0 2px 2px ${({ theme: e }) => e.forgeColors.stroke.divider};
  box-sizing: border-box;
`;
			function j({ className: e }) {
				return o.createElement(P, { className: e }, o.createElement($, null));
			}
			const D = new URLSearchParams(window.location.search), z = Number(D.get("x") ?? 0), F = y.Ay.div.withConfig({
				displayName: "RightClickOverlay__Wrapper",
				componentId: "sc-1i8zup0"
			})`
  position: absolute;
  left: ${({ x: e }) => e}px;
  top: ${({ theme: e, y: t }) => t - e["spacing-twentyFour"]}px;
  user-select: none;
  width: fit-content;
  height: fit-content;
`, W = y.Ay.div.withConfig({
				displayName: "RightClickOverlay__Backdrop",
				componentId: "sc-1f8p8k2"
			})`
  position: fixed;
  inset: 0;
  background: transparent;
`;
			var V = n(74173);
			window.api.overlay.onPinnableTabsUpdated(((e) => {
				f.dispatch((0, l.t)(e));
			})), window.api.overlay.onLocalizationUpdated(((e) => {
				(0, b.rs)(e);
			})), window.api.overlay.onYPositionUpdated(((e) => {
				f.dispatch((0, c.I)(e));
			})), window.api.overlay.onPinnableTabNameUpdated(((e) => {
				f.dispatch(d(e));
			})), window.api.overlay.onGgSubAppsUpdated(((e) => {
				f.dispatch((0, m.e)(e));
			}));
			const H = document.getElementById("ContentViewOverlay"), U = (0, a.createRoot)(H);
			window.api.overlay.overlayReady(T.$.RightClick), U.render(o.createElement(C.Kq, { store: f }, o.createElement(r.A, null, o.createElement((function() {
				const e = (0, C.d4)(x);
				return o.createElement(W, { onMouseDown: () => {
					window.api.overlay.hide(T.$.RightClick);
				} }, o.createElement(F, {
					onMouseDown: (e) => {
						e.stopPropagation();
					},
					x: z,
					y: e
				}, o.createElement(j, null)));
			}), null)))), (0, V.j)(H);
		},
		36219: (e, t, n) => {
			n.d(t, { l: () => O });
			var o = n(96540), a = n(20312), r = n.n(a), i = n(71736), l = n(38391), c = n(43874), s = n(38267);
			const d = s.Ay.div.withConfig({
				displayName: "BaseDialogBox__Container",
				componentId: "sc-1lpv5n2-0"
			})(["display:flex;flex-direction:column;margin:16px 20px;"]), p = s.Ay.div.withConfig({
				displayName: "BaseDialogBox__Content",
				componentId: "sc-1lpv5n2-1"
			})([
				"",
				" color:",
				";padding:16px 0;"
			], c.q2, (({ theme: e }) => e.forgeColors.text.primary));
			function u(e) {
				const t = "0px 0px 10px rgba(0, 0, 0, 0.5), 0px 4px 4px rgba(0, 0, 0, 0.25)", n = (0, o.useContext)(s.Dx), { width: a = 560, zIndex: c = 4, overlayColor: u = "#000", overlayOpacity: g = .5, boxShadow: h = t, shouldCloseOnOverlayClick: m, shouldCloseOnEsc: f = !0, overlayLeft: C = 0, overlayTop: y = 0 } = e, b = function({ width: e, zIndex: t, overlayColor: n, overlayOpacity: o, boxShadow: a, overlayLeft: r, overlayTop: l, titlebarHeight: c, backgroundColor: s }) {
					return {
						overlay: {
							position: "fixed",
							zIndex: t,
							top: `${c + l}px`,
							left: `${r}px`,
							right: 0,
							bottom: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							backgroundColor: (0, i.M)(n, o)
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
							backgroundColor: s,
							boxShadow: a,
							borderRadius: "3px"
						}
					};
				}({
					width: a,
					zIndex: c,
					overlayColor: u,
					overlayOpacity: g,
					boxShadow: h,
					overlayLeft: C,
					overlayTop: y,
					titlebarHeight: n.titlebarHeight,
					backgroundColor: l.ct.background.elevation1
				});
				return o.createElement(r(), {
					isOpen: e.isOpen,
					onRequestClose: e.onClose,
					onAfterOpen: e.onOpen,
					style: b,
					contentLabel: e.title,
					parentSelector: e.parentSelector,
					shouldCloseOnOverlayClick: m,
					shouldCloseOnEsc: f,
					shouldReturnFocusAfterClose: e.shouldReturnFocusAfterClose
				}, o.createElement(d, { className: e.className }, e.header, o.createElement(p, null, e.children), e.footer));
			}
			var g = n(92165);
			const h = s.Ay.div.withConfig({
				displayName: "HeaderWithIconAndCloseButton__Container",
				componentId: "sc-2h522k-0"
			})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;border-bottom:1px solid ", ";padding-bottom:16px;gap:12px;"], (({ theme: e }) => e.forgeColors.stroke.divider)), m = s.Ay.h3.withConfig({
				displayName: "HeaderWithIconAndCloseButton__Title",
				componentId: "sc-2h522k-1"
			})([
				"",
				" color:",
				";flex-grow:1;margin:0px;"
			], c.GP, (({ theme: e }) => e.forgeColors.text.primary)), f = (0, s.Ay)(g.s_).withConfig({
				displayName: "HeaderWithIconAndCloseButton__Close",
				componentId: "sc-2h522k-2"
			})(["margin:0px;padding:8px;"]), C = s.Ay.span.withConfig({
				displayName: "HeaderWithIconAndCloseButton__IconWrapper",
				componentId: "sc-2h522k-3"
			})(["display:inline-flex;color:", ";svg{width:24px;height:24px;}"], (({ theme: e }) => e.forgeColors.text.primary));
			function y({ className: e, title: t, onClose: n, icon: a, withCloseButton: r = !0 }) {
				return o.createElement(h, { className: e }, a && o.createElement(C, null, a), o.createElement(m, { className: "ModalTitle" }, t), r && o.createElement(f, {
					"data-test-id": "testCloseButton",
					onClick: n,
					className: "ModalCloseButton"
				}));
			}
			const b = s.Ay.div.withConfig({
				displayName: "TwoButtonFooterWithContent__Container",
				componentId: "sc-28ab73-0"
			})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;padding-top:16px;gap:12px;"]), v = s.Ay.div.withConfig({
				displayName: "TwoButtonFooterWithContent__Content",
				componentId: "sc-28ab73-1"
			})(["flex-grow:1;"]);
			function x(e) {
				return o.createElement(b, { className: e.className }, o.createElement(v, null, e.footerContent), e.secondaryButton, e.primaryButton);
			}
			var w = n(43180), k = n(78389);
			const A = s.Ay.div.withConfig({
				displayName: "Dialog__FooterContent",
				componentId: "sc-d0m4vw-0"
			})(["display:flex;justify-content:left;flex-direction:row;align-items:center;flex-grow:1;gap:8px;"]);
			var E;
			function O({ withCloseButton: e = !0, ...t }) {
				const { brandVariant: n = l.bo.PURPLE } = t, [a, r] = (0, o.useState)(!1), i = t.variant === E.CONFIGURATION_WINDOW ? -32 : 0, c = t.primaryButtonStyle ? o.createElement(k.$n, {
					brandVariant: n,
					variant: t.primaryButtonStyle,
					size: k.Mp.SMALL,
					onClick: function() {
						t.onPrimaryButtonClick && t.onPrimaryButtonClick(a), t.checkboxCallback && t.checkboxCallback(a);
					},
					disabled: t.primaryButtonDisabled
				}, t.primaryButtonLabel) : void 0, s = t.secondaryButtonStyle ? o.createElement(k.$n, {
					brandVariant: n,
					variant: t.secondaryButtonStyle,
					size: k.Mp.SMALL,
					onClick: function() {
						t.onSecondaryButtonClick && t.onSecondaryButtonClick(a);
					}
				}, t.secondaryButtonLabel) : void 0, d = o.createElement(A, null, o.createElement(w.S, {
					brandVariant: n,
					checked: a,
					onChange: () => {
						var e;
						r(!a), null === (e = t.onCheckboxChange) || void 0 === e || e.call(t, !a);
					},
					label: t.checkboxLabel
				})), p = c || s || t.checkboxLabel ? o.createElement(x, {
					footerContent: t.checkboxLabel ? d : void 0,
					primaryButton: c,
					secondaryButton: s
				}) : void 0;
				return o.createElement(u, {
					className: t.className,
					isOpen: t.isOpen,
					onOpen: t.onOpen,
					onClose: t.onClose,
					title: t.title,
					parentSelector: t.parentSelector,
					shouldCloseOnOverlayClick: t.shouldCloseOnOverlayClick,
					shouldCloseOnEsc: t.shouldCloseOnEsc,
					shouldReturnFocusAfterClose: t.shouldReturnFocusAfterClose,
					header: o.createElement(y, {
						title: t.title,
						onClose: t.onClose,
						icon: t.icon,
						withCloseButton: e
					}),
					footer: p,
					zIndex: t.zIndex,
					width: t.width,
					overlayTop: i
				}, t.children);
			}
			!function(e) {
				e.CONFIGURATION_WINDOW = "CONFIGURATION_WINDOW";
			}(E || (E = {}));
		},
		37053: (e, t, n) => {
			n.d(t, { A: () => r });
			var o = n(96540);
			function a() {
				return a = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var o in n) ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
					}
					return e;
				}, a.apply(null, arguments);
			}
			function r(e) {
				return o.createElement("svg", a({}, e, {
					width: "7",
					height: "12",
					viewBox: "0 0 7 12",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}), o.createElement("path", {
					d: "M1.19823 5.50458L5.38907 1.2047C5.65671 0.931767 6.08918 0.931767 6.35518 1.2047C6.62119 1.47763 6.62119 1.92134 6.35518 2.19427L2.6474 5.99853L6.35355 9.80447C6.61956 10.0774 6.61956 10.5211 6.35355 10.794C6.08754 11.0687 5.65508 11.0687 5.38907 10.794L1.19823 6.49416C1.06441 6.35686 0.999133 6.17937 0.999133 6.00021C0.999133 5.82105 1.06441 5.64021 1.19823 5.50458Z",
					fill: "currentColor",
					stroke: "currentColor",
					strokeWidth: "0.6"
				}));
			}
		},
		40610: (e, t, n) => {
			n(96540);
		},
		74585: (e, t, n) => {
			n.d(t, {
				Iq: () => c.A,
				JG: () => l.A,
				X: () => i.A,
				Zc: () => a.A,
				aY: () => o.A,
				mg: () => r.A
			}), n(72067), n(46212), n(42025), n(4259), n(70051), n(68607), n(18813), n(64575), n(13775), n(25305), n(76931), n(81532);
			var o = n(22946), a = n(40421), r = (n(92548), n(9191), n(25094), n(8825), n(93625), n(92045), n(89420), n(99550)), i = (n(15315), n(56676), n(86472), n(57293), n(60248), n(87700), n(61453), n(16161), n(63876), n(36273), n(99)), l = (n(34981), n(78456), n(8842), n(70138), n(69161), n(37053)), c = (n(15610), n(20897), n(6440), n(87249), n(74113), n(22831), n(2926), n(41032), n(70437), n(18032), n(36823), n(95465), n(71463), n(13321), n(59969), n(50841), n(45580), n(28947), n(96470), n(85426), n(34087), n(24171), n(81824), n(34245), n(13008), n(25887), n(98118), n(94022), n(37310), n(40981), n(73027), n(92011), n(61646), n(18143), n(50453), n(15394), n(1626), n(59015), n(64349), n(60658), n(13896), n(53882), n(1492), n(24942), n(17445), n(59014), n(9248), n(29051), n(83764), n(43400), n(7285), n(94503), n(71025), n(71683), n(31159), n(85479), n(34108), n(23325), n(23732), n(79233), n(14484), n(79647), n(70874), n(48225), n(91127), n(75166), n(86765), n(63472), n(96354), n(36907), n(53734), n(72894), n(31363), n(56964), n(71836));
			n(61601), n(67104), n(22548), n(78291), n(64311), n(54013), n(49279), n(52466), n(81650), n(91189), n(24913), n(34812), n(89489), n(48387), n(94867), n(22014), n(58428), n(34644), n(48902), n(85968), n(7339), n(71258), n(71100), n(57436), n(56685), n(84366), n(11215), n(32316), n(23110), n(38195), n(5719), n(61617), n(34851), n(186), n(62396), n(28489), n(55293), n(40610), n(18473), n(74824), n(30877);
		},
		78389: (e, t, n) => {
			n.d(t, {
				$n: () => o.Ay,
				Ak: () => o.Ak,
				Mp: () => o.Mp
			});
			var o = n(54683);
		},
		81702: (e, t, n) => {
			n(96540);
			var o, a = n(26739), r = n(17862), i = n(94018), l = n(26829), c = n(38391);
			!function(e) {
				e.BRAND = "brand", e.ACCENT = "accent", e.TRANSPARENT = "transparent";
			}(o || (o = {})), (0, a.Ay)(r.A, { shouldForwardProp: (e) => "chipStyle" !== e && "accentColor" !== e && "brandVariant" !== e })((({ chipStyle: e = o.BRAND, accentColor: t = "electricRed", brandVariant: n = c.bo.PURPLE }) => {
				const a = function(e, t, n) {
					const a = (0, c.Rw)(n);
					switch (e) {
						case o.BRAND: return {
							color: c.ct.text.onCTA,
							background: a.enabled,
							hover: a.hover,
							active: a.pressed
						};
						case o.ACCENT: {
							const e = c.ct.accent[t], n = c.ct.state.transparent.hover, o = c.ct.state.transparent.pressed;
							return {
								color: c.ct.text.onCTA,
								background: e,
								hover: `linear-gradient(0deg, ${n}, ${n}), ${e}`,
								active: `linear-gradient(0deg, ${o}, ${o}), ${e}`
							};
						}
						case o.TRANSPARENT: return {
							color: c.ct.text.primary,
							background: c.ct.state.transparent.enabled,
							hover: c.ct.state.transparent.hover,
							active: c.ct.state.transparent.pressed
						};
					}
				}(e, t, n);
				return {
					...i.Bt,
					overflow: "hidden",
					display: "inline-flex",
					height: l.A["spacing-twenty"],
					padding: `0 ${l.A["spacing-two"]}px 0 ${l.A["spacing-four"]}px`,
					justifyContent: "center",
					alignItems: "center",
					color: a.color,
					backgroundColor: a.background,
					"& .MuiChip-label": { padding: `0 ${l.A["spacing-four"]}px 0 ${l.A["spacing-two"]}px` },
					"&:not(:has(.MuiChip-deleteIcon))": {
						paddingRight: 6,
						"& .MuiChip-label": { paddingRight: 0 }
					},
					"&:not(:has(.MuiChip-icon))": {
						paddingLeft: 6,
						"& .MuiChip-label": { paddingLeft: 0 }
					},
					"&.Mui-disabled": { background: c.ct.state.transparent.disabled },
					"&.MuiChip-clickable": {
						"&:hover": { background: a.hover },
						"&:active:not(:has(.MuiChip-deleteIcon:active))": { background: a.active }
					},
					"& .MuiChip-icon": {
						height: l.A["spacing-twelve"],
						width: l.A["spacing-twelve"],
						fill: a.color,
						marginRight: 0,
						marginLeft: 0
					},
					"& .MuiChip-deleteIcon": {
						borderRadius: l.A["radius-full"],
						height: l.A["spacing-sixteen"],
						width: l.A["spacing-sixteen"],
						fill: a.color,
						marginRight: 0,
						marginLeft: 0,
						background: c.ct.state.transparent.enabled,
						"&:hover": { background: c.ct.state.transparent.hover },
						"&:active": { background: c.ct.state.transparent.pressed }
					}
				};
			}));
		},
		92045: (e, t, n) => {
			n(96540);
		}
	}, a = {};
	function r(e) {
		var t = a[e];
		if (void 0 !== t) return t.exports;
		var n = a[e] = {
			id: e,
			loaded: !1,
			exports: {}
		};
		return o[e].call(n.exports, n, n.exports, r), n.loaded = !0, n.exports;
	}
	r.m = o, e = [], r.O = (t, n, o, a) => {
		if (!n) {
			var i = 1 / 0;
			for (d = 0; d < e.length; d++) {
				for (var [n, o, a] = e[d], l = !0, c = 0; c < n.length; c++) (!1 & a || i >= a) && Object.keys(r.O).every(((e) => r.O[e](n[c]))) ? n.splice(c--, 1) : (l = !1, a < i && (i = a));
				if (l) {
					e.splice(d--, 1);
					var s = o();
					void 0 !== s && (t = s);
				}
			}
			return t;
		}
		a = a || 0;
		for (var d = e.length; d > 0 && e[d - 1][2] > a; d--) e[d] = e[d - 1];
		e[d] = [
			n,
			o,
			a
		];
	}, r.n = (e) => {
		var t = e && e.__esModule ? () => e.default : () => e;
		return r.d(t, { a: t }), t;
	}, n = Object.getPrototypeOf ? (e) => Object.getPrototypeOf(e) : (e) => e.__proto__, r.t = function(e, o) {
		if (1 & o && (e = this(e)), 8 & o) return e;
		if ("object" == typeof e && e) {
			if (4 & o && e.__esModule) return e;
			if (16 & o && "function" == typeof e.then) return e;
		}
		var a = Object.create(null);
		r.r(a);
		var i = {};
		t = t || [
			null,
			n({}),
			n([]),
			n(n)
		];
		for (var l = 2 & o && e; "object" == typeof l && !~t.indexOf(l); l = n(l)) Object.getOwnPropertyNames(l).forEach(((t) => i[t] = () => e[t]));
		return i.default = () => e, r.d(a, i), a;
	}, r.d = (e, t) => {
		for (var n in t) r.o(t, n) && !r.o(e, n) && Object.defineProperty(e, n, {
			enumerable: !0,
			get: t[n]
		});
	}, r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), r.r = (e) => {
		"undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
	}, r.nmd = (e) => (e.paths = [], e.children || (e.children = []), e), r.p = "", (() => {
		var e = { 87: 0 };
		r.O.j = (t) => 0 === e[t];
		var t = (t, n) => {
			var o, a, [i, l, c] = n, s = 0;
			if (i.some(((t) => 0 !== e[t]))) {
				for (o in l) r.o(l, o) && (r.m[o] = l[o]);
				if (c) var d = c(r);
			}
			for (t && t(n); s < i.length; s++) a = i[s], r.o(e, a) && e[a] && e[a][0](), e[a] = 0;
			return r.O(d);
		}, n = globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || [];
		n.forEach(t.bind(null, 0)), n.push = t.bind(null, n.push.bind(n));
	})(), r.nc = void 0;
	var i = r.O(void 0, [
		556,
		122,
		706,
		561,
		498,
		871,
		836
	], (() => r(36185)));
	i = r.O(i);
})();
//# sourceMappingURL=rightClickOverlay.js.map
