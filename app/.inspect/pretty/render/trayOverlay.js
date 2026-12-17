!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "892a505b-52b5-4da5-9906-9ef8378d8e4b", e._sentryDebugIdIdentifier = "sentry-dbid-892a505b-52b5-4da5-9906-9ef8378d8e4b");
	} catch (e) {}
}(), (() => {
	"use strict";
	var e, t, n, a = {
		99: (e, t, n) => {
			n.d(t, { A: () => i });
			var a = n(96540);
			function r() {
				return r = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
					}
					return e;
				}, r.apply(null, arguments);
			}
			function i(e) {
				return a.createElement("svg", r({}, e, {
					width: "7",
					height: "7",
					viewBox: "0 0 7 7",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}), a.createElement("path", {
					d: "M2.57971 3.50143C2.4932 3.41488 2.42894 3.35058 2.36468 3.28628C1.64975 2.57097 0.934201 1.85627 0.219891 1.14033C-0.00132319 0.918998 -0.0550819 0.676644 0.056143 0.428107C0.180344 0.150512 0.446048 -0.0331089 0.736468 0.00955046C0.876117 0.030571 1.02812 0.114035 1.1307 0.214192C1.85366 0.921471 2.56488 1.64112 3.27981 2.35643C3.34469 2.42135 3.40895 2.48565 3.50226 2.579C3.57826 2.50296 3.64129 2.4399 3.70432 2.37683C4.41925 1.66152 5.13356 0.945583 5.8491 0.230884C6.14509 -0.0646397 6.50657 -0.0770047 6.78586 0.196881C7.07567 0.480658 7.07134 0.852227 6.77165 1.1527C6.0629 1.86307 5.35292 2.57282 4.64355 3.28257C4.57929 3.34687 4.51502 3.41117 4.42481 3.50143C4.50328 3.57995 4.56631 3.64301 4.62934 3.70608C5.33871 4.41583 6.04869 5.1262 6.75806 5.83595C7.06578 6.14384 7.08061 6.50428 6.79884 6.78929C6.5078 7.08296 6.14632 7.06936 5.82748 6.75034C5.12305 6.04616 4.41925 5.34135 3.71482 4.63716C3.65118 4.57348 3.58691 4.50918 3.50226 4.42448C3.42008 4.50671 3.35643 4.57039 3.29279 4.63407C2.57786 5.34939 1.86293 6.06532 1.14738 6.78002C0.856962 7.06998 0.496717 7.07184 0.20815 6.79362C-0.0142994 6.57909 -0.0940106 6.15064 0.221126 5.85079C0.947178 5.15835 1.64542 4.43623 2.35541 3.72648C2.41967 3.66156 2.48517 3.59603 2.57971 3.50143Z",
					fill: "currentColor"
				}));
			}
		},
		22736: (e, t, n) => {
			n.d(t, { A: () => i });
			var a = n(16290), r = n(74848);
			const i = (0, a.A)((0, r.jsx)("path", { d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" }), "CloseOutlined");
		},
		28764: (e, t, n) => {
			n.d(t, {
				$n: () => r.$n,
				Ak: () => r.Ak,
				Mp: () => r.Mp,
				cG: () => a.c
			}), n(65067), n(81702), n(36219);
			var a = n(29398), r = n(78389);
			n(43180), n(1621), n(3871), n(46545), n(73118), n(43469), n(46220), n(84014), n(93728), n(33326), n(5273), n(50356), n(94120), n(71160), n(14197), n(76126), n(41559), n(62988), n(6904), n(58634), n(26495), n(49514), n(4008);
		},
		36219: (e, t, n) => {
			n(96540), n(20312), n(71736), n(38391);
			var a = n(43874), r = n(38267);
			r.Ay.div.withConfig({
				displayName: "BaseDialogBox__Container",
				componentId: "sc-1lpv5n2-0"
			})(["display:flex;flex-direction:column;margin:16px 20px;"]), r.Ay.div.withConfig({
				displayName: "BaseDialogBox__Content",
				componentId: "sc-1lpv5n2-1"
			})([
				"",
				" color:",
				";padding:16px 0;"
			], a.q2, (({ theme: e }) => e.forgeColors.text.primary));
			var i, o = n(92165);
			r.Ay.div.withConfig({
				displayName: "HeaderWithIconAndCloseButton__Container",
				componentId: "sc-2h522k-0"
			})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;border-bottom:1px solid ", ";padding-bottom:16px;gap:12px;"], (({ theme: e }) => e.forgeColors.stroke.divider)), r.Ay.h3.withConfig({
				displayName: "HeaderWithIconAndCloseButton__Title",
				componentId: "sc-2h522k-1"
			})([
				"",
				" color:",
				";flex-grow:1;margin:0px;"
			], a.GP, (({ theme: e }) => e.forgeColors.text.primary)), (0, r.Ay)(o.s_).withConfig({
				displayName: "HeaderWithIconAndCloseButton__Close",
				componentId: "sc-2h522k-2"
			})(["margin:0px;padding:8px;"]), r.Ay.span.withConfig({
				displayName: "HeaderWithIconAndCloseButton__IconWrapper",
				componentId: "sc-2h522k-3"
			})(["display:inline-flex;color:", ";svg{width:24px;height:24px;}"], (({ theme: e }) => e.forgeColors.text.primary)), r.Ay.div.withConfig({
				displayName: "TwoButtonFooterWithContent__Container",
				componentId: "sc-28ab73-0"
			})(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;padding-top:16px;gap:12px;"]), r.Ay.div.withConfig({
				displayName: "TwoButtonFooterWithContent__Content",
				componentId: "sc-28ab73-1"
			})(["flex-grow:1;"]), n(43180), n(78389), r.Ay.div.withConfig({
				displayName: "Dialog__FooterContent",
				componentId: "sc-d0m4vw-0"
			})(["display:flex;justify-content:left;flex-direction:row;align-items:center;flex-grow:1;gap:8px;"]), function(e) {
				e.CONFIGURATION_WINDOW = "CONFIGURATION_WINDOW";
			}(i || (i = {}));
		},
		37053: (e, t, n) => {
			n.d(t, { A: () => i });
			var a = n(96540);
			function r() {
				return r = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
					}
					return e;
				}, r.apply(null, arguments);
			}
			function i(e) {
				return a.createElement("svg", r({}, e, {
					width: "7",
					height: "12",
					viewBox: "0 0 7 12",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}), a.createElement("path", {
					d: "M1.19823 5.50458L5.38907 1.2047C5.65671 0.931767 6.08918 0.931767 6.35518 1.2047C6.62119 1.47763 6.62119 1.92134 6.35518 2.19427L2.6474 5.99853L6.35355 9.80447C6.61956 10.0774 6.61956 10.5211 6.35355 10.794C6.08754 11.0687 5.65508 11.0687 5.38907 10.794L1.19823 6.49416C1.06441 6.35686 0.999133 6.17937 0.999133 6.00021C0.999133 5.82105 1.06441 5.64021 1.19823 5.50458Z",
					fill: "currentColor",
					stroke: "currentColor",
					strokeWidth: "0.6"
				}));
			}
		},
		40610: (e, t, n) => {
			n.d(t, { A: () => i });
			var a = n(96540);
			function r() {
				return r = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
					}
					return e;
				}, r.apply(null, arguments);
			}
			function i(e) {
				return a.createElement("svg", r({
					width: "22",
					height: "16",
					viewBox: "0 0 22 16",
					fill: "none"
				}, e, { xmlns: "http://www.w3.org/2000/svg" }), a.createElement("path", {
					d: "M13 4.775C13 4.625 13.0543 4.47067 13.163 4.312C13.271 4.154 13.3917 4.05 13.525 4C14.0083 3.83333 14.4917 3.70833 14.975 3.625C15.4583 3.54167 15.9667 3.5 16.5 3.5C16.8333 3.5 17.1627 3.52067 17.488 3.562C17.8127 3.604 18.1333 3.65833 18.45 3.725C18.6 3.75833 18.729 3.84167 18.837 3.975C18.9457 4.10833 19 4.25833 19 4.425C19 4.70833 18.9083 4.91667 18.725 5.05C18.5417 5.18333 18.3083 5.21667 18.025 5.15C17.7917 5.1 17.546 5.06233 17.288 5.037C17.0293 5.01233 16.7667 5 16.5 5C16.0667 5 15.6417 5.04167 15.225 5.125C14.8083 5.20833 14.4083 5.31667 14.025 5.45C13.725 5.56667 13.4793 5.55833 13.288 5.425C13.096 5.29167 13 5.075 13 4.775ZM13 10.275C13 10.125 13.0543 9.97067 13.163 9.812C13.271 9.654 13.3917 9.55 13.525 9.5C14.0083 9.33333 14.4917 9.20833 14.975 9.125C15.4583 9.04167 15.9667 9 16.5 9C16.8333 9 17.1627 9.02067 17.488 9.062C17.8127 9.104 18.1333 9.15833 18.45 9.225C18.6 9.25833 18.729 9.34167 18.837 9.475C18.9457 9.60833 19 9.75833 19 9.925C19 10.2083 18.9083 10.4167 18.725 10.55C18.5417 10.6833 18.3083 10.7167 18.025 10.65C17.7917 10.6 17.546 10.5623 17.288 10.537C17.0293 10.5123 16.7667 10.5 16.5 10.5C16.0667 10.5 15.6417 10.5377 15.225 10.613C14.8083 10.6877 14.4083 10.7917 14.025 10.925C13.725 11.0417 13.4793 11.0373 13.288 10.912C13.096 10.7873 13 10.575 13 10.275ZM13 7.525C13 7.375 13.0543 7.22067 13.163 7.062C13.271 6.904 13.3917 6.8 13.525 6.75C14.0083 6.58333 14.4917 6.45833 14.975 6.375C15.4583 6.29167 15.9667 6.25 16.5 6.25C16.8333 6.25 17.1627 6.27067 17.488 6.312C17.8127 6.354 18.1333 6.40833 18.45 6.475C18.6 6.50833 18.729 6.59167 18.837 6.725C18.9457 6.85833 19 7.00833 19 7.175C19 7.45833 18.9083 7.66667 18.725 7.8C18.5417 7.93333 18.3083 7.96667 18.025 7.9C17.7917 7.85 17.546 7.81233 17.288 7.787C17.0293 7.76233 16.7667 7.75 16.5 7.75C16.0667 7.75 15.6417 7.79167 15.225 7.875C14.8083 7.95833 14.4083 8.06667 14.025 8.2C13.725 8.31667 13.4793 8.30833 13.288 8.175C13.096 8.04167 13 7.825 13 7.525ZM5.5 12C6.28333 12 7.046 12.0873 7.788 12.262C8.52933 12.4373 9.26667 12.7 10 13.05V3.2C9.31667 2.8 8.59167 2.5 7.825 2.3C7.05833 2.1 6.28333 2 5.5 2C4.9 2 4.30433 2.05833 3.713 2.175C3.121 2.29167 2.55 2.46667 2 2.7V12.6C2.58333 12.4 3.16267 12.25 3.738 12.15C4.31267 12.05 4.9 12 5.5 12ZM12 13.05C12.7333 12.7 13.471 12.4373 14.213 12.262C14.9543 12.0873 15.7167 12 16.5 12C17.1 12 17.6877 12.05 18.263 12.15C18.8377 12.25 19.4167 12.4 20 12.6V2.7C19.45 2.46667 18.8793 2.29167 18.288 2.175C17.696 2.05833 17.1 2 16.5 2C15.7167 2 14.9417 2.1 14.175 2.3C13.4083 2.5 12.6833 2.8 12 3.2V13.05ZM11 15.475C10.7667 15.475 10.546 15.446 10.338 15.388C10.1293 15.3293 9.93333 15.25 9.75 15.15C9.1 14.7667 8.41667 14.4793 7.7 14.288C6.98333 14.096 6.25 14 5.5 14C4.8 14 4.11267 14.0917 3.438 14.275C2.76267 14.4583 2.11667 14.7167 1.5 15.05C1.15 15.2333 0.812667 15.225 0.488 15.025C0.162667 14.825 0 14.5333 0 14.15V2.1C0 1.91667 0.046 1.74167 0.138 1.575C0.229333 1.40833 0.366667 1.28333 0.55 1.2C1.31667 0.8 2.11667 0.5 2.95 0.3C3.78333 0.1 4.63333 0 5.5 0C6.46667 0 7.41267 0.125 8.338 0.375C9.26267 0.625 10.15 1 11 1.5C11.85 1 12.7377 0.625 13.663 0.375C14.5877 0.125 15.5333 0 16.5 0C17.3667 0 18.2167 0.1 19.05 0.3C19.8833 0.5 20.6833 0.8 21.45 1.2C21.6333 1.28333 21.771 1.40833 21.863 1.575C21.9543 1.74167 22 1.91667 22 2.1V14.15C22 14.5333 21.8377 14.825 21.513 15.025C21.1877 15.225 20.85 15.2333 20.5 15.05C19.8833 14.7167 19.2373 14.4583 18.562 14.275C17.8873 14.0917 17.2 14 16.5 14C15.75 14 15.0167 14.096 14.3 14.288C13.5833 14.4793 12.9 14.7667 12.25 15.15C12.0667 15.25 11.871 15.3293 11.663 15.388C11.4543 15.446 11.2333 15.475 11 15.475Z",
					fill: "currentColor"
				}));
			}
		},
		74585: (e, t, n) => {
			n.d(t, {
				Iq: () => p.A,
				JG: () => c.A,
				Kn: () => s.A,
				X: () => l.A,
				Zc: () => r.A,
				aY: () => a.A,
				ex: () => i.A,
				mg: () => o.A
			}), n(72067), n(46212), n(42025), n(4259), n(70051), n(68607), n(18813), n(64575), n(13775), n(25305), n(76931), n(81532);
			var a = n(22946), r = n(40421), i = (n(92548), n(9191), n(25094), n(8825), n(93625), n(92045)), o = (n(89420), n(99550)), l = (n(15315), n(56676), n(86472), n(57293), n(60248), n(87700), n(61453), n(16161), n(63876), n(36273), n(99)), c = (n(34981), n(78456), n(8842), n(70138), n(69161), n(37053)), p = (n(15610), n(20897), n(6440), n(87249), n(74113), n(22831), n(2926), n(41032), n(70437), n(18032), n(36823), n(95465), n(71463), n(13321), n(59969), n(50841), n(45580), n(28947), n(96470), n(85426), n(34087), n(24171), n(81824), n(34245), n(13008), n(25887), n(98118), n(94022), n(37310), n(40981), n(73027), n(92011), n(61646), n(18143), n(50453), n(15394), n(1626), n(59015), n(64349), n(60658), n(13896), n(53882), n(1492), n(24942), n(17445), n(59014), n(9248), n(29051), n(83764), n(43400), n(7285), n(94503), n(71025), n(71683), n(31159), n(85479), n(34108), n(23325), n(23732), n(79233), n(14484), n(79647), n(70874), n(48225), n(91127), n(75166), n(86765), n(63472), n(96354), n(36907), n(53734), n(72894), n(31363), n(56964), n(71836)), s = (n(61601), n(67104), n(22548), n(78291), n(64311), n(54013), n(49279), n(52466), n(81650), n(91189), n(24913), n(34812), n(89489), n(48387), n(94867), n(22014), n(58428), n(34644), n(48902), n(85968), n(7339), n(71258), n(71100), n(57436), n(56685), n(84366), n(11215), n(32316), n(23110), n(38195), n(5719), n(61617), n(34851), n(186), n(62396), n(28489), n(55293), n(40610));
			n(18473), n(74824), n(30877);
		},
		78389: (e, t, n) => {
			n.d(t, {
				$n: () => a.Ay,
				Ak: () => a.Ak,
				Mp: () => a.Mp
			});
			var a = n(54683);
		},
		81141: (e, t, n) => {
			var a = n(96540), r = n(5338), i = n(48344), o = n(38267), l = n(66255), c = n(28764), p = n(81702), s = n(71468), d = n(45792), C = n(82932), g = n(78823), m = n(95408);
			const u = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__Container",
				componentId: "sc-tomhjy"
			})`
  display: flex;
  height: ${({ theme: e }) => e["spacing-eighty"]}px;
  gap: ${({ theme: e }) => e["spacing-twelve"]}px;
  cursor: ${({ isSelectable: e }) => e ? "pointer" : "default"};

  &:hover {
    background-color: ${({ isSelectable: e, theme: t }) => e ? t.forgeColors.state.transparent.hover : "inherit"};
  }

  &:active {
    background-color: ${({ isSelectable: e, theme: t }) => e ? t.forgeColors.state.transparent.pressed : "inherit"};
  }
`, f = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__ContentText",
				componentId: "sc-1vdk2bz"
			})`
  flex-grow: 1;

  display: flex;
  flex-direction: column;
  gap: ${({ theme: e }) => e["spacing-eight"]}px;

  padding-top: ${({ theme: e }) => e["spacing-eight"]}px;
  padding-bottom: ${({ theme: e }) => e["spacing-eight"]}px;
  color: ${({ theme: e }) => e.forgeColors.text.primary};
`, h = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__ContentImg",
				componentId: "sc-7dp2zv"
			})`
  display: flex;
  aspect-ratio: 2 / 1;
  padding: ${({ theme: e }) => e["spacing-four"]}px;
`, y = o.Ay.img.withConfig({
				displayName: "AppTrayMenuItem__StyledImg",
				componentId: "sc-1a6peek"
			})`
  border-radius: ${({ theme: e }) => e["radius-four"]}px;
`, b = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__ContentAction",
				componentId: "sc-1y2yrc4"
			})`
  margin-right: 10px;

  display: flex;
  justify-content: center;
  align-items: center;
`, w = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__TextHead",
				componentId: "sc-5zl0w7"
			})`
  display: flex;
  align-items: center;
  gap: ${({ theme: e }) => e["spacing-eight"]}px;
`, v = o.Ay.div.withConfig({
				displayName: "AppTrayMenuItem__LogoContainer",
				componentId: "sc-1o6hfue"
			})`
  flex-basis: ${({ theme: e }) => e["spacing-twentyFour"]}px;
`, A = o.Ay.span.withConfig({
				displayName: "AppTrayMenuItem__Title",
				componentId: "sc-g3qz8w"
			})`
  ${({ theme: e }) => e.typography.subtitle3}
`, x = o.Ay.span.withConfig({
				displayName: "AppTrayMenuItem__Description",
				componentId: "sc-4g6b5f"
			})`
  ${({ theme: e }) => e.typography.body2}
`, E = o.Ay.img.withConfig({
				displayName: "AppTrayMenuItem__QRImage",
				componentId: "sc-14tjcmz"
			})`
  width: 58px;
  height: 58px;
`;
			function T(e) {
				const t = (0, s.wA)();
				return a.createElement(u, {
					isSelectable: !!e.route,
					onClick: () => {
						e.route && (t((0, d.M7)(e.route)), t((0, d.sx)((0, g.elementClicked)("tray_context_menu", "button", {
							action: "temporary_open",
							app_name: e.pinnableTabName,
							source: "tray_context_menu"
						}))), window.api.overlay.hide(m.$.Tray));
					}
				}, a.createElement(h, null, a.createElement(y, {
					src: e.imageUrl,
					alt: e.titleKey + " thumbnail"
				})), a.createElement(f, null, a.createElement(w, null, a.createElement(v, null, e.logo), a.createElement(A, null, e.titleKey), e.isOff && a.createElement(p.A, {
					label: "Off",
					chipStyle: p.c.TRANSPARENT
				})), a.createElement(x, null, C.PE.getText(e.descriptionKey))), a.createElement(b, null, e.qrCode ? a.createElement(E, {
					src: e.qrCode,
					alt: e.titleKey + " QR"
				}) : e.pinnableTabName && a.createElement(c.$n, {
					variant: c.Ak.OUTLINE,
					size: c.Mp.MEDIUM,
					startIcon: a.createElement(l.A, null),
					onClick: (n) => {
						n.stopPropagation(), e.pinnableTabName && (t((0, d.ru)({
							name: e.pinnableTabName,
							isPinned: !0
						})), t((0, d.sx)((0, g.elementClicked)("tray_icon", "button", {
							action: "pin",
							app_name: e.pinnableTabName,
							source: "tray_icon"
						}))));
					}
				})));
			}
			const M = n.p + "88abd2bc0083a478b429.webp", N = n.p + "41031d912e7fb65e2afa.webp", _ = n.p + "609a0000175a31d2a2de.webp", I = n.p + "d2f49d49ece6c2e04299.webp", V = n.p + "168726169edfcbe59a26.webp", O = n.p + "d64f9ecbb2d130623565.webp", H = n.p + "b7d2bcdcc86065cd7c4e.webp", k = n.p + "c48271f4c6626ee26dcb.webp";
			n(29410), n(75574), n(97174), n(85022), n(60809), n(68273), n(9080);
			var $ = n(6196);
			n(87750), n(45368), n(98199), n(42266), n(81979), n(36500), n(95584), n(33380);
			const Z = (e) => e.pinnableTab.pinnableTabs, L = (e) => e.ggSubApps.subApps, P = (e) => e.position.y, j = (e) => e.route.pathName;
			var R = n(78687), S = n(74585), U = n(58471);
			const B = o.Ay.div.withConfig({
				displayName: "AppTrayMenu__Container",
				componentId: "sc-lhf556"
			})`
  width: fit-content;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  overflow: hidden;
  width: 650px;
  font-family: ${({ theme: e }) => e.font};
  border: 2px solid ${({ theme: e }) => e.forgeColors.stroke.border};
  border-radius: ${({ theme: e }) => e["radius-eight"]}px;
  background-color: ${({ theme: e }) => e.forgeColors.background.elevation2};
  box-shadow: 0 2px 2px ${({ theme: e }) => e.forgeColors.stroke.divider};
`, D = [
				{
					id: "engine",
					title: "Engine",
					description: "gg.appsTray.engine.description",
					imageUrl: k,
					logo: a.createElement(S.ex, { width: "22px" }),
					pinnableTabName: R.i.Engine,
					route: "/gg/engine"
				},
				{
					id: "sonar",
					title: "Sonar",
					description: "gg.appsTray.sonar.description",
					imageUrl: O,
					logo: a.createElement((function(e) {
						return a.createElement($.A, e, a.createElement("path", {
							d: "M3.07088 11.9996H1C1.00105 10.189 1.44877 8.40661 2.30349 6.81046C3.1582 5.2143 4.3935 3.85367 5.89988 2.84916C7.40627 1.84465 9.13721 1.22729 10.9393 1.05181C12.7413 0.876336 14.5589 1.14816 16.2308 1.84318L15.4336 3.75948C14.0768 3.19588 12.602 2.97554 11.1397 3.11797C9.67746 3.26041 8.27288 3.76122 7.05037 4.57605C5.82786 5.39089 4.82514 6.49461 4.13101 7.78948C3.43688 9.08434 3.07275 10.5304 3.07088 11.9996Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M11.9992 23.0004C10.5476 23.0026 9.11018 22.716 7.77052 22.1572L8.5677 20.2409C9.92461 20.8023 11.3989 21.0209 12.8603 20.8774C14.3217 20.7339 15.7253 20.2327 16.9471 19.4181C18.1689 18.6036 19.1713 17.5006 19.8658 16.2068C20.5603 14.9129 20.9255 13.468 20.9291 11.9995H23C22.9966 14.9161 21.8365 17.7123 19.7742 19.7746C17.7119 21.8369 14.9157 22.997 11.9992 23.0004Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M11.9992 13.8188C13.0039 13.8188 13.8184 13.0044 13.8184 11.9996C13.8184 10.9949 13.0039 10.1804 11.9992 10.1804C10.9945 10.1804 10.18 10.9949 10.18 11.9996C10.18 13.0044 10.9945 13.8188 11.9992 13.8188Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M11.9994 18.3808V16.3368C13.1503 16.3368 14.2541 15.88 15.0686 15.0668C15.883 14.2536 16.3413 13.1504 16.343 11.9995H18.3871C18.3854 13.6926 17.7117 15.3156 16.5139 16.5122C15.3162 17.7087 13.6924 18.3808 11.9994 18.3808Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M7.66363 11.9995H5.61958C5.62161 10.3081 6.29444 8.68648 7.49048 7.49044C8.68652 6.29439 10.3081 5.62156 11.9996 5.61953V7.66359C10.8502 7.66562 9.74855 8.12309 8.93584 8.9358C8.12313 9.74851 7.66566 10.8502 7.66363 11.9995Z",
							fill: "currentColor"
						}));
					}), null),
					pinnableTabName: R.i.Sonar,
					route: "/gg/sonar"
				},
				{
					id: "moments",
					title: "Moments",
					description: "gg.appsTray.moments.description",
					imageUrl: I,
					logo: a.createElement((function(e) {
						return a.createElement($.A, e, a.createElement("path", {
							d: "M9.51447 3.5575L15.9432 7.26912V14.718L9.51447 18.4297L3.08577 14.718V7.26912L9.51447 3.5575ZM9.51447 0L0 5.49679V16.5032L9.51447 22L19.0289 16.5032V5.49679L9.51447 0Z",
							fill: "currentColor"
						}));
					}), null),
					pinnableTabName: R.i.Moments,
					route: "/gg/moments"
				},
				{
					id: "aim-tools",
					title: "Aim Tools",
					description: "gg.appsTray.aimTools.description",
					imageUrl: M,
					logo: a.createElement((function(e) {
						return a.createElement($.A, e, a.createElement("rect", {
							x: "11",
							y: "1",
							width: "2",
							height: "7"
						}), a.createElement("rect", {
							x: "11",
							y: "11",
							width: "2",
							height: "2"
						}), a.createElement("rect", {
							x: "8",
							y: "11",
							width: "2",
							height: "7",
							transform: "rotate(90 8 11)"
						}), a.createElement("path", { d: "M5.9209 14C6.55397 15.9254 8.07462 17.446 10 18.0791V19.7471C7.18888 19.0235 4.97549 16.8112 4.25195 14H5.9209Z" }), a.createElement("path", { d: "M14 4.25195C16.8112 4.97551 19.0245 7.18877 19.748 10H18.0791C17.446 8.07452 15.9255 6.55294 14 5.91992V4.25195Z" }), a.createElement("path", { d: "M10 5.91992C8.07448 6.55294 6.554 8.07452 5.9209 10H4.25195C4.97551 7.18877 7.18877 4.97551 10 4.25195V5.91992Z" }), a.createElement("path", { d: "M19 14.0002L20.3505 17.6497L24 19.0002L20.3505 20.3506L19 24.0002L17.6495 20.3506L14 19.0002L17.6495 17.6497L19 14.0002Z" }), a.createElement("path", { d: "M13 17.2686C12.3888 17.6214 12.0001 18.2775 12 19C12 19.7223 12.3891 20.3775 13 20.7305V23H11V16H13V17.2686Z" }), a.createElement("path", { d: "M23 13H20.7314C20.3785 12.3889 19.7225 12 19 12C18.2775 12 17.6214 12.3888 17.2686 13H16V11H23V13Z" }));
					}), null),
					pinnableTabName: R.i.Aimtools,
					route: "/gg/aimTools"
				},
				{
					id: "giveaways",
					title: "Giveaways",
					description: "gg.appsTray.giveaways.description",
					imageUrl: _,
					logo: a.createElement((function(e) {
						return a.createElement($.A, e, a.createElement("path", {
							d: "M2 21V10H0V4H5.2C5.11667 3.85 5.0625 3.69167 5.0375 3.525C5.0125 3.35833 5 3.18333 5 3C5 2.16667 5.29167 1.45833 5.875 0.875C6.45833 0.291667 7.16667 0 8 0C8.38333 0 8.74167 0.0708333 9.075 0.2125C9.40833 0.354167 9.71667 0.55 10 0.8C10.2833 0.533333 10.5917 0.333333 10.925 0.2C11.2583 0.0666667 11.6167 0 12 0C12.8333 0 13.5417 0.291667 14.125 0.875C14.7083 1.45833 15 2.16667 15 3C15 3.18333 14.9833 3.35417 14.95 3.5125C14.9167 3.67083 14.8667 3.83333 14.8 4H20V10H18V21H2ZM12 2C11.7167 2 11.4792 2.09583 11.2875 2.2875C11.0958 2.47917 11 2.71667 11 3C11 3.28333 11.0958 3.52083 11.2875 3.7125C11.4792 3.90417 11.7167 4 12 4C12.2833 4 12.5208 3.90417 12.7125 3.7125C12.9042 3.52083 13 3.28333 13 3C13 2.71667 12.9042 2.47917 12.7125 2.2875C12.5208 2.09583 12.2833 2 12 2ZM7 3C7 3.28333 7.09583 3.52083 7.2875 3.7125C7.47917 3.90417 7.71667 4 8 4C8.28333 4 8.52083 3.90417 8.7125 3.7125C8.90417 3.52083 9 3.28333 9 3C9 2.71667 8.90417 2.47917 8.7125 2.2875C8.52083 2.09583 8.28333 2 8 2C7.71667 2 7.47917 2.09583 7.2875 2.2875C7.09583 2.47917 7 2.71667 7 3ZM2 6V8H9V6H2ZM9 19V10H4V19H9ZM11 19H16V10H11V19ZM18 8V6H11V8H18Z",
							fill: "currentColor"
						}));
					}), null),
					pinnableTabName: R.i.Giveaways,
					route: "/gg/giveaways"
				},
				{
					id: "news",
					title: "News",
					description: "gg.appsTray.news.description",
					imageUrl: H,
					logo: a.createElement(S.Kn, null),
					pinnableTabName: R.i.News,
					route: "/gg/news"
				},
				{
					id: "arctis-companion-app",
					title: "Arctis Companion App",
					description: "gg.appsTray.companionApp.description",
					imageUrl: N,
					logo: a.createElement((function(e) {
						return a.createElement($.A, e, a.createElement("path", {
							d: "M0 11.8598C0 11.7901 0 11.7207 0 11.651C0.0234479 11.6376 0.0195399 11.6128 0.0220268 11.5916C0.0369482 11.4503 0.0714095 11.3142 0.126832 11.1847C0.300915 10.7785 0.592948 10.5043 0.990141 10.3493C1.16422 10.2814 1.34541 10.2517 1.53122 10.2517C2.16609 10.2521 2.80096 10.2517 3.43583 10.2517C3.48273 10.2517 3.52998 10.2521 3.57687 10.2513C3.59002 10.2513 3.60352 10.2484 3.61773 10.2465C3.63194 10.1764 3.64473 10.1081 3.65929 10.0406C3.84546 9.17738 4.15987 8.3683 4.60218 7.61375C5.0985 6.76757 5.72058 6.03713 6.46487 5.42133C7.55413 4.52062 8.78408 3.94005 10.1487 3.66925C10.175 3.66405 10.2013 3.65737 10.23 3.6507C10.2304 3.62287 10.2311 3.59876 10.2311 3.57428C10.2311 2.89689 10.2307 2.21987 10.2318 1.54249C10.2318 1.46903 10.2354 1.39484 10.2442 1.32213C10.2723 1.09769 10.3455 0.889211 10.4684 0.702614C10.7338 0.299742 11.104 0.0764194 11.5659 0.0129839C11.5868 0.0100161 11.6074 0.00445162 11.6284 0C11.7069 0 11.7851 0 11.8636 0C11.8746 0.00370968 11.8852 0.00890323 11.8963 0.0107581C11.9254 0.0155807 11.9545 0.0185484 11.9837 0.023C12.2082 0.0571291 12.4153 0.139113 12.6036 0.270807C12.9049 0.481146 13.1099 0.766049 13.2083 1.13219C13.2449 1.26908 13.2573 1.40931 13.2573 1.55102C13.2573 2.21987 13.2573 2.88873 13.2573 3.55795C13.2573 3.57836 13.2566 3.59876 13.2577 3.61916C13.2584 3.63066 13.2619 3.64216 13.2644 3.65404C13.2744 3.65626 13.2818 3.65849 13.2893 3.65997C13.5898 3.71784 13.8868 3.79018 14.1796 3.88107C15.4159 4.26576 16.5137 4.90679 17.4655 5.81715C18.2059 6.52533 18.7999 7.34925 19.2408 8.29225C19.509 8.86577 19.7083 9.46488 19.8373 10.0888C19.8774 10.2829 19.9112 10.4776 19.9368 10.6742C19.9531 10.7996 19.9659 10.9258 19.9766 11.0523C19.9844 11.1439 19.9861 11.2359 19.9915 11.3279C19.9929 11.3498 19.9968 11.3717 20 11.3935C20 11.635 20 11.8765 20 12.118C19.9972 12.1422 19.9922 12.1663 19.9918 12.1904C19.9897 12.3417 19.9787 12.4927 19.962 12.643C19.9389 12.8481 19.9098 13.0521 19.8725 13.2551C19.8067 13.6127 19.7179 13.964 19.6049 14.3086C19.2557 15.3737 18.7146 16.3211 17.9906 17.1536C17.1873 18.0773 16.2338 18.7825 15.1378 19.2781C14.4112 19.6068 13.6552 19.823 12.8701 19.9291C12.664 19.957 12.4576 19.9789 12.2505 19.99C12.2313 19.9911 12.2121 19.9967 12.1933 20C11.8916 20 11.5897 20 11.288 20C11.271 19.9967 11.2539 19.9907 11.2369 19.99C11.0589 19.9803 10.8816 19.9622 10.7043 19.9406C10.4727 19.9125 10.2428 19.8735 10.0144 19.8245C9.52056 19.7188 9.03846 19.57 8.57057 19.3738C7.30012 18.8407 6.21299 18.0383 5.32552 16.948C4.49347 15.926 3.93143 14.7608 3.65397 13.4491C3.64189 13.3916 3.62981 13.3341 3.61773 13.2758C3.59286 13.2669 3.56906 13.2703 3.54596 13.2703C2.87379 13.2699 2.20197 13.2703 1.5298 13.2699C1.3582 13.2699 1.19051 13.2424 1.02744 13.1857C0.463629 12.9906 0.0770939 12.4831 0.0216716 11.9222C0.0191847 11.8995 0.0166978 11.8773 0 11.8598ZM11.7399 16.9918C11.9705 16.9892 12.199 16.9759 12.427 16.9458C12.6235 16.9199 12.8178 16.8842 13.0104 16.8356C14.0041 16.5849 14.8635 16.0841 15.5794 15.3206C16.1084 14.7564 16.496 14.0998 16.7375 13.3508C16.8715 12.9357 16.9511 12.509 16.9759 12.0724C16.994 11.7575 16.9855 11.4429 16.9468 11.129C16.9148 10.8708 16.8658 10.6171 16.7962 10.3674C16.5613 9.52757 16.1446 8.79899 15.5573 8.17688C14.9679 7.55254 14.2716 7.10515 13.4765 6.82507C13.1379 6.70599 12.7912 6.62401 12.4363 6.57726C12.2689 6.55538 12.1013 6.54091 11.9329 6.5346C11.7133 6.52607 11.4941 6.53312 11.2752 6.55315C11.0781 6.57133 10.8823 6.59952 10.688 6.63921C10.1281 6.75347 9.59837 6.95454 9.1017 7.24723C8.27427 7.73431 7.61524 8.40205 7.14166 9.26381C6.74341 9.98869 6.53344 10.7711 6.50573 11.6061C6.49756 11.8476 6.50964 12.0887 6.53522 12.3288C6.55689 12.5302 6.58957 12.7294 6.63505 12.9264C6.82192 13.7321 7.1779 14.4485 7.69518 15.0761C8.20535 15.6953 8.82103 16.1683 9.53477 16.5018C10.0552 16.7451 10.5999 16.8965 11.1672 16.9581C11.3573 16.9788 11.5492 16.9889 11.7399 16.9918Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M5.437 4.20973C5.4338 4.54917 5.30271 4.8886 5.04584 5.17313C4.81989 5.42354 4.54207 5.58231 4.21842 5.64167C3.69936 5.73701 3.23893 5.60197 2.85133 5.22507C2.63461 5.01436 2.49464 4.75357 2.43815 4.44975C2.35537 4.00458 2.45058 3.59986 2.72095 3.24521C2.96004 2.93137 3.27446 2.74329 3.65247 2.67541C4.03794 2.60641 4.40174 2.67355 4.7364 2.88649C5.05153 3.08681 5.26789 3.37097 5.37838 3.74046C5.41852 3.87623 5.43629 4.01534 5.437 4.20973Z",
							fill: "currentColor"
						}), a.createElement("path", {
							d: "M14.9734 11.7988C14.968 12.5069 14.7438 13.1658 14.3001 13.7397C13.839 14.3358 13.245 14.7183 12.5344 14.9056C12.2012 14.9932 11.8619 15.0251 11.5201 15.0002C10.6529 14.9371 9.91144 14.5847 9.31138 13.924C8.93977 13.5149 8.69143 13.033 8.56531 12.4839C8.50421 12.218 8.47969 11.9475 8.48822 11.6745C8.50882 11.0119 8.7124 10.4158 9.0936 9.8879C9.53982 9.27024 10.1274 8.867 10.8391 8.65777C11.0263 8.60287 11.2171 8.56763 11.4103 8.54908C11.5979 8.5309 11.7855 8.52905 11.9738 8.54351C12.4882 8.58284 12.9696 8.73456 13.4148 9.00685C13.9612 9.34147 14.3818 9.80147 14.665 10.395C14.7986 10.6751 14.8888 10.97 14.9353 11.2794C14.9638 11.4697 14.9694 11.5699 14.9734 11.7988ZM11.7635 10.8001C11.4689 10.8027 11.2412 10.8921 11.0504 11.0769C10.8813 11.2404 10.7811 11.443 10.7609 11.683C10.7364 11.9701 10.8227 12.2213 11.0156 12.4268C11.2338 12.6598 11.5031 12.7607 11.8143 12.7351C12.0626 12.7147 12.2751 12.6101 12.4474 12.4227C12.7565 12.087 12.7867 11.5843 12.5277 11.2189C12.3301 10.9403 12.0583 10.8086 11.7635 10.8001Z",
							fill: "currentColor"
						}));
					}), null),
					qrCode: V
				}
			];
			function W({ className: e }) {
				const t = (0, s.d4)(Z), n = (0, s.d4)(L), r = D.filter(((e) => !e.pinnableTabName || !1 === t?.find(((t) => t.name === e.pinnableTabName))?.isPinned)).map(((e) => {
					if (!e.pinnableTabName) return e;
					const t = U.F[e.pinnableTabName];
					if (void 0 === t) return e;
					const a = !1 === n?.[t]?.isEnabled;
					return {
						...e,
						isOff: a
					};
				}));
				return a.createElement(B, { className: e }, r.map(((e, t) => a.createElement(a.Fragment, { key: e.id }, 0 !== t && a.createElement(c.cG, null), a.createElement(T, {
					descriptionKey: e.description,
					imageUrl: e.imageUrl,
					titleKey: e.title,
					logo: e.logo,
					qrCode: e.qrCode,
					isOff: e.isOff,
					pinnableTabName: e.pinnableTabName,
					route: e.route
				})))));
			}
			const G = new URLSearchParams(window.location.search), q = Number(G.get("x") ?? 0), F = o.Ay.div.withConfig({
				displayName: "TrayOverlay__Wrapper",
				componentId: "sc-13ga2x5"
			})`
  position: absolute;
  left: ${({ x: e }) => e}px;
  top: clamp(0px, ${({ theme: e, y: t, offsetNb: n }) => t + n * e["spacing-eighty"]}px, 100%);
  user-select: none;
  width: fit-content;
  height: fit-content;
`, K = o.Ay.div.withConfig({
				displayName: "TrayOverlay__Backdrop",
				componentId: "sc-1o8mt2f"
			})`
  position: fixed;
  inset: 0;
  background: transparent;
`, z = (e, t) => {
				const n = D.find((({ route: e }) => e && t.startsWith(e)));
				return e.find(((e) => e.name === n?.pinnableTabName));
			}, Y = (e) => e.filter(((e) => e.isPinned)).length;
			var Q = n(20038), J = n(52799), X = n(39453), ee = n(87200);
			const te = (0, Q.Z0)({
				name: "route",
				initialState: { pathName: "" },
				reducers: { setRoute: (e, t) => {
					e.pathName = t.payload;
				} }
			}), { setRoute: ne } = te.actions, ae = te.reducer, re = (0, Q.Nc)();
			re.startListening({
				actionCreator: d.ru,
				effect: async (e) => {
					window.api.overlay?.sendSetPinnableTabToMain(e.payload);
				}
			});
			const ie = (0, Q.Nc)();
			ie.startListening({
				actionCreator: d.M7,
				effect: async (e) => {
					window.api.overlay?.sendGGNavigateToMain(e.payload);
				}
			});
			const oe = (0, Q.Nc)();
			oe.startListening({
				actionCreator: d.sx,
				effect: async (e) => {
					window.api.overlay?.sendTrackEventToMain(e.payload);
				}
			});
			const le = (0, Q.U1)({
				reducer: {
					pinnableTab: J.A,
					ggSubApps: X.A,
					position: ee.A,
					route: ae
				},
				middleware: (e) => e().prepend(re.middleware).prepend(ie.middleware).prepend(oe.middleware)
			});
			var ce = n(74173);
			window.api.overlay.onPinnableTabsUpdated(((e) => {
				le.dispatch((0, J.t)(e));
			})), window.api.overlay.onLocalizationUpdated(((e) => {
				(0, C.rs)(e);
			})), window.api.overlay.onGgSubAppsUpdated(((e) => {
				le.dispatch((0, X.e)(e));
			})), window.api.overlay.onYPositionUpdated(((e) => {
				le.dispatch((0, ee.I)(e));
			})), window.api.overlay.onRouteUpdated(((e) => {
				le.dispatch(ne(e));
			}));
			const pe = document.getElementById("ContentViewOverlay"), se = (0, r.createRoot)(pe);
			window.api.overlay.overlayReady(m.$.Tray), se.render(a.createElement(s.Kq, { store: le }, a.createElement(i.A, null, a.createElement((function() {
				const e = (0, s.d4)(P), t = (0, s.d4)(Z), [n, r] = (0, a.useState)([]), i = (0, s.d4)(j), [o, l] = (0, a.useState)(""), c = (0, a.useRef)(i);
				(0, a.useEffect)((() => {
					c.current = i;
				}), [i]);
				const p = (0, a.useRef)(t);
				(0, a.useEffect)((() => {
					p.current = t;
				}), [t]), (0, a.useEffect)((() => {
					0 === n.length && r(t);
				}), [t, n]), (0, a.useEffect)((() => {
					void 0 !== e && (r(p.current), l(c.current));
				}), [e]);
				const d = z(n, i), C = z(t, i), g = z(n, o), u = z(n, i), f = Y(t) - Y(n), h = (y = !!d?.isPinned, b = !!C?.isPinned, !y && b ? -1 : y && !b ? 1 : 0);
				var y, b;
				const w = o !== i, v = -1 + f + h + (w && !1 === g?.isPinned ? -1 : 0) + (w && !1 === u?.isPinned ? 1 : 0);
				return a.createElement(K, { onMouseDown: () => {
					window.api.overlay.hide(m.$.Tray);
				} }, a.createElement(F, {
					onMouseDown: (e) => {
						e.stopPropagation();
					},
					x: q,
					y: e,
					offsetNb: v
				}, a.createElement(W, null)));
			}), null)))), (0, ce.j)(pe);
		},
		81702: (e, t, n) => {
			n.d(t, {
				c: () => a,
				A: () => g
			});
			var a, r = n(96540), i = n(26739), o = n(17862), l = n(22736), c = n(94018), p = n(26829), s = n(38391);
			function d() {
				return d = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
					}
					return e;
				}, d.apply(null, arguments);
			}
			!function(e) {
				e.BRAND = "brand", e.ACCENT = "accent", e.TRANSPARENT = "transparent";
			}(a || (a = {}));
			const C = (0, i.Ay)(o.A, { shouldForwardProp: (e) => "chipStyle" !== e && "accentColor" !== e && "brandVariant" !== e })((({ chipStyle: e = a.BRAND, accentColor: t = "electricRed", brandVariant: n = s.bo.PURPLE }) => {
				const r = function(e, t, n) {
					const r = (0, s.Rw)(n);
					switch (e) {
						case a.BRAND: return {
							color: s.ct.text.onCTA,
							background: r.enabled,
							hover: r.hover,
							active: r.pressed
						};
						case a.ACCENT: {
							const e = s.ct.accent[t], n = s.ct.state.transparent.hover, a = s.ct.state.transparent.pressed;
							return {
								color: s.ct.text.onCTA,
								background: e,
								hover: `linear-gradient(0deg, ${n}, ${n}), ${e}`,
								active: `linear-gradient(0deg, ${a}, ${a}), ${e}`
							};
						}
						case a.TRANSPARENT: return {
							color: s.ct.text.primary,
							background: s.ct.state.transparent.enabled,
							hover: s.ct.state.transparent.hover,
							active: s.ct.state.transparent.pressed
						};
					}
				}(e, t, n);
				return {
					...c.Bt,
					overflow: "hidden",
					display: "inline-flex",
					height: p.A["spacing-twenty"],
					padding: `0 ${p.A["spacing-two"]}px 0 ${p.A["spacing-four"]}px`,
					justifyContent: "center",
					alignItems: "center",
					color: r.color,
					backgroundColor: r.background,
					"& .MuiChip-label": { padding: `0 ${p.A["spacing-four"]}px 0 ${p.A["spacing-two"]}px` },
					"&:not(:has(.MuiChip-deleteIcon))": {
						paddingRight: 6,
						"& .MuiChip-label": { paddingRight: 0 }
					},
					"&:not(:has(.MuiChip-icon))": {
						paddingLeft: 6,
						"& .MuiChip-label": { paddingLeft: 0 }
					},
					"&.Mui-disabled": { background: s.ct.state.transparent.disabled },
					"&.MuiChip-clickable": {
						"&:hover": { background: r.hover },
						"&:active:not(:has(.MuiChip-deleteIcon:active))": { background: r.active }
					},
					"& .MuiChip-icon": {
						height: p.A["spacing-twelve"],
						width: p.A["spacing-twelve"],
						fill: r.color,
						marginRight: 0,
						marginLeft: 0
					},
					"& .MuiChip-deleteIcon": {
						borderRadius: p.A["radius-full"],
						height: p.A["spacing-sixteen"],
						width: p.A["spacing-sixteen"],
						fill: r.color,
						marginRight: 0,
						marginLeft: 0,
						background: s.ct.state.transparent.enabled,
						"&:hover": { background: s.ct.state.transparent.hover },
						"&:active": { background: s.ct.state.transparent.pressed }
					}
				};
			})), g = function({ ...e }) {
				return r.createElement(C, d({ deleteIcon: r.createElement(l.A, { onMouseDown: (e) => e.stopPropagation() }) }, e));
			};
		},
		92045: (e, t, n) => {
			n.d(t, { A: () => i });
			var a = n(96540);
			function r() {
				return r = Object.assign ? Object.assign.bind() : function(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
					}
					return e;
				}, r.apply(null, arguments);
			}
			function i(e) {
				return a.createElement("svg", r({}, e, {
					xmlns: "http://www.w3.org/2000/svg",
					fill: "none",
					viewBox: "0 0 172 172"
				}), a.createElement("g", null, a.createElement("g", null, a.createElement("path", {
					fill: "currentColor",
					d: "M172,64V52H144A25.61,25.61,0,0,0,119,28V0H107V28H92V0H80V28H64V0H52V28.05A25.65,25.65,0,0,0,28.05,52H0V64H28V80H0V92H28v15H0v12H28a25.6,25.6,0,0,0,25,25v28H65V144H80v28H92V144h16v28h12V144A25.61,25.61,0,0,0,144,119h28V107H144V92h28V80H144V64Zm-44,54.41a9.6,9.6,0,0,1-9.59,9.59H53.59A9.6,9.6,0,0,1,44,118.41V53.59A9.6,9.6,0,0,1,53.59,44h64.82A9.6,9.6,0,0,1,128,53.59Z"
				}), a.createElement("rect", {
					fill: "currentColor",
					x: "59",
					y: "59",
					width: "54",
					height: "54"
				}))));
			}
		}
	}, r = {};
	function i(e) {
		var t = r[e];
		if (void 0 !== t) return t.exports;
		var n = r[e] = {
			id: e,
			loaded: !1,
			exports: {}
		};
		return a[e].call(n.exports, n, n.exports, i), n.loaded = !0, n.exports;
	}
	i.m = a, e = [], i.O = (t, n, a, r) => {
		if (!n) {
			var o = 1 / 0;
			for (s = 0; s < e.length; s++) {
				for (var [n, a, r] = e[s], l = !0, c = 0; c < n.length; c++) (!1 & r || o >= r) && Object.keys(i.O).every(((e) => i.O[e](n[c]))) ? n.splice(c--, 1) : (l = !1, r < o && (o = r));
				if (l) {
					e.splice(s--, 1);
					var p = a();
					void 0 !== p && (t = p);
				}
			}
			return t;
		}
		r = r || 0;
		for (var s = e.length; s > 0 && e[s - 1][2] > r; s--) e[s] = e[s - 1];
		e[s] = [
			n,
			a,
			r
		];
	}, i.n = (e) => {
		var t = e && e.__esModule ? () => e.default : () => e;
		return i.d(t, { a: t }), t;
	}, n = Object.getPrototypeOf ? (e) => Object.getPrototypeOf(e) : (e) => e.__proto__, i.t = function(e, a) {
		if (1 & a && (e = this(e)), 8 & a) return e;
		if ("object" == typeof e && e) {
			if (4 & a && e.__esModule) return e;
			if (16 & a && "function" == typeof e.then) return e;
		}
		var r = Object.create(null);
		i.r(r);
		var o = {};
		t = t || [
			null,
			n({}),
			n([]),
			n(n)
		];
		for (var l = 2 & a && e; "object" == typeof l && !~t.indexOf(l); l = n(l)) Object.getOwnPropertyNames(l).forEach(((t) => o[t] = () => e[t]));
		return o.default = () => e, i.d(r, o), r;
	}, i.d = (e, t) => {
		for (var n in t) i.o(t, n) && !i.o(e, n) && Object.defineProperty(e, n, {
			enumerable: !0,
			get: t[n]
		});
	}, i.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), i.r = (e) => {
		"undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
	}, i.nmd = (e) => (e.paths = [], e.children || (e.children = []), e), i.p = "", (() => {
		var e = { 161: 0 };
		i.O.j = (t) => 0 === e[t];
		var t = (t, n) => {
			var a, r, [o, l, c] = n, p = 0;
			if (o.some(((t) => 0 !== e[t]))) {
				for (a in l) i.o(l, a) && (i.m[a] = l[a]);
				if (c) var s = c(i);
			}
			for (t && t(n); p < o.length; p++) r = o[p], i.o(e, r) && e[r] && e[r][0](), e[r] = 0;
			return i.O(s);
		}, n = globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || [];
		n.forEach(t.bind(null, 0)), n.push = t.bind(null, n.push.bind(n));
	})(), i.nc = void 0;
	var o = i.O(void 0, [
		556,
		122,
		706,
		561,
		498,
		871,
		836
	], (() => i(81141)));
	o = i.O(o);
})();
//# sourceMappingURL=trayOverlay.js.map
