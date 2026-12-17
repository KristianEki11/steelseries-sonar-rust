!function() {
	try {
		var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
		e.SENTRY_RELEASE = { id: "125.0.0" };
		var t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "bc3ec5f6-5eac-4e5b-ba08-38124e0eec6d", e._sentryDebugIdIdentifier = "sentry-dbid-bc3ec5f6-5eac-4e5b-ba08-38124e0eec6d");
	} catch (e) {}
}(), (globalThis.webpackChunksteelseriesengine3_client = globalThis.webpackChunksteelseriesengine3_client || []).push([[561], {
	6498: (e, t, a) => {
		var r = a(42e3)((function(e, t, a) {
			e[a ? 0 : 1].push(t);
		}), (function() {
			return [[], []];
		}));
		e.exports = r;
	},
	42266: (e, t, a) => {
		"use strict";
		a(96540);
	},
	72008: (e, t, a) => {
		"use strict";
		a.d(t, {
			Ay: () => P,
			OQ: () => S
		});
		var r = a(96540), o = a(54533), i = a(21362), l = a(411), n = a(53948), s = a(33092), p = a(54236), d = a(26739), c = a(39241), m = a(13202), b = a(23), u = a(67776), h = a(39407), v = a(1321), g = a(1729), y = a(50970), k = a(74848);
		function f(e) {
			return e;
		}
		const A = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "Root",
			overridesResolver: (e, t) => {
				const { ownerState: a } = e;
				return [
					t.root,
					t[`color${(0, h.A)(a.color)}`],
					"medium" !== a.size && t[`size${(0, h.A)(a.size)}`],
					a.marked && t.marked,
					"vertical" === a.orientation && t.vertical,
					"inverted" === a.track && t.trackInverted,
					!1 === a.track && t.trackFalse
				];
			}
		})((0, c.A)((({ theme: e }) => ({
			borderRadius: 12,
			boxSizing: "content-box",
			display: "inline-block",
			position: "relative",
			cursor: "pointer",
			touchAction: "none",
			WebkitTapHighlightColor: "transparent",
			"@media print": { colorAdjust: "exact" },
			[`&.${y.A.disabled}`]: {
				pointerEvents: "none",
				cursor: "default",
				color: (e.vars || e).palette.grey[400]
			},
			[`&.${y.A.dragging}`]: { [`& .${y.A.thumb}, & .${y.A.track}`]: { transition: "none" } },
			variants: [
				...Object.entries(e.palette).filter((0, v.A)()).map((([t]) => ({
					props: { color: t },
					style: { color: (e.vars || e).palette[t].main }
				}))),
				{
					props: { orientation: "horizontal" },
					style: {
						height: 4,
						width: "100%",
						padding: "13px 0",
						"@media (pointer: coarse)": { padding: "20px 0" }
					}
				},
				{
					props: {
						orientation: "horizontal",
						size: "small"
					},
					style: { height: 2 }
				},
				{
					props: {
						orientation: "horizontal",
						marked: !0
					},
					style: { marginBottom: 20 }
				},
				{
					props: { orientation: "vertical" },
					style: {
						height: "100%",
						width: 4,
						padding: "0 13px",
						"@media (pointer: coarse)": { padding: "0 20px" }
					}
				},
				{
					props: {
						orientation: "vertical",
						size: "small"
					},
					style: { width: 2 }
				},
				{
					props: {
						orientation: "vertical",
						marked: !0
					},
					style: { marginRight: 44 }
				}
			]
		})))), x = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "Rail"
		})({
			display: "block",
			position: "absolute",
			borderRadius: "inherit",
			backgroundColor: "currentColor",
			opacity: .38,
			variants: [
				{
					props: { orientation: "horizontal" },
					style: {
						width: "100%",
						height: "inherit",
						top: "50%",
						transform: "translateY(-50%)"
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						height: "100%",
						width: "inherit",
						left: "50%",
						transform: "translateX(-50%)"
					}
				},
				{
					props: { track: "inverted" },
					style: { opacity: 1 }
				}
			]
		}), w = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "Track"
		})((0, c.A)((({ theme: e }) => ({
			display: "block",
			position: "absolute",
			borderRadius: "inherit",
			border: "1px solid currentColor",
			backgroundColor: "currentColor",
			transition: e.transitions.create([
				"left",
				"width",
				"bottom",
				"height"
			], { duration: e.transitions.duration.shortest }),
			variants: [
				{
					props: { size: "small" },
					style: { border: "none" }
				},
				{
					props: { orientation: "horizontal" },
					style: {
						height: "inherit",
						top: "50%",
						transform: "translateY(-50%)"
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						width: "inherit",
						left: "50%",
						transform: "translateX(-50%)"
					}
				},
				{
					props: { track: !1 },
					style: { display: "none" }
				},
				...Object.entries(e.palette).filter((0, v.A)()).map((([t]) => ({
					props: {
						color: t,
						track: "inverted"
					},
					style: { ...e.vars ? {
						backgroundColor: e.vars.palette.Slider[`${t}Track`],
						borderColor: e.vars.palette.Slider[`${t}Track`]
					} : {
						backgroundColor: e.lighten(e.palette[t].main, .62),
						borderColor: e.lighten(e.palette[t].main, .62),
						...e.applyStyles("dark", { backgroundColor: e.darken(e.palette[t].main, .5) }),
						...e.applyStyles("dark", { borderColor: e.darken(e.palette[t].main, .5) })
					} }
				})))
			]
		})))), S = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "Thumb",
			overridesResolver: (e, t) => {
				const { ownerState: a } = e;
				return [
					t.thumb,
					t[`thumbColor${(0, h.A)(a.color)}`],
					"medium" !== a.size && t[`thumbSize${(0, h.A)(a.size)}`]
				];
			}
		})((0, c.A)((({ theme: e }) => ({
			position: "absolute",
			width: 20,
			height: 20,
			boxSizing: "border-box",
			borderRadius: "50%",
			outline: 0,
			backgroundColor: "currentColor",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			transition: e.transitions.create([
				"box-shadow",
				"left",
				"bottom"
			], { duration: e.transitions.duration.shortest }),
			"&::before": {
				position: "absolute",
				content: "\"\"",
				borderRadius: "inherit",
				width: "100%",
				height: "100%",
				boxShadow: (e.vars || e).shadows[2]
			},
			"&::after": {
				position: "absolute",
				content: "\"\"",
				borderRadius: "50%",
				width: 42,
				height: 42,
				top: "50%",
				left: "50%",
				transform: "translate(-50%, -50%)"
			},
			[`&.${y.A.disabled}`]: { "&:hover": { boxShadow: "none" } },
			variants: [
				{
					props: { size: "small" },
					style: {
						width: 12,
						height: 12,
						"&::before": { boxShadow: "none" }
					}
				},
				{
					props: { orientation: "horizontal" },
					style: {
						top: "50%",
						transform: "translate(-50%, -50%)"
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						left: "50%",
						transform: "translate(-50%, 50%)"
					}
				},
				...Object.entries(e.palette).filter((0, v.A)()).map((([t]) => ({
					props: { color: t },
					style: {
						[`&:hover, &.${y.A.focusVisible}`]: {
							boxShadow: `0px 0px 0px 8px ${e.alpha((e.vars || e).palette[t].main, .16)}`,
							"@media (hover: none)": { boxShadow: "none" }
						},
						[`&.${y.A.active}`]: { boxShadow: `0px 0px 0px 14px ${e.alpha((e.vars || e).palette[t].main, .16)}` }
					}
				})))
			]
		})))), L = (0, d.Ay)(g.A, {
			name: "MuiSlider",
			slot: "ValueLabel"
		})((0, c.A)((({ theme: e }) => ({
			zIndex: 1,
			whiteSpace: "nowrap",
			...e.typography.body2,
			fontWeight: 500,
			transition: e.transitions.create(["transform"], { duration: e.transitions.duration.shortest }),
			position: "absolute",
			backgroundColor: (e.vars || e).palette.grey[600],
			borderRadius: 2,
			color: (e.vars || e).palette.common.white,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			padding: "0.25rem 0.75rem",
			variants: [
				{
					props: { orientation: "horizontal" },
					style: {
						transform: "translateY(-100%) scale(0)",
						top: "-10px",
						transformOrigin: "bottom center",
						"&::before": {
							position: "absolute",
							content: "\"\"",
							width: 8,
							height: 8,
							transform: "translate(-50%, 50%) rotate(45deg)",
							backgroundColor: "inherit",
							bottom: 0,
							left: "50%"
						},
						[`&.${y.A.valueLabelOpen}`]: { transform: "translateY(-100%) scale(1)" }
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						transform: "translateY(-50%) scale(0)",
						right: "30px",
						top: "50%",
						transformOrigin: "right center",
						"&::before": {
							position: "absolute",
							content: "\"\"",
							width: 8,
							height: 8,
							transform: "translate(-50%, -50%) rotate(45deg)",
							backgroundColor: "inherit",
							right: -8,
							top: "50%"
						},
						[`&.${y.A.valueLabelOpen}`]: { transform: "translateY(-50%) scale(1)" }
					}
				},
				{
					props: { size: "small" },
					style: {
						fontSize: e.typography.pxToRem(12),
						padding: "0.25rem 0.5rem"
					}
				},
				{
					props: {
						orientation: "vertical",
						size: "small"
					},
					style: { right: "20px" }
				}
			]
		})))), z = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "Mark",
			shouldForwardProp: (e) => (0, b.A)(e) && "markActive" !== e,
			overridesResolver: (e, t) => {
				const { markActive: a } = e;
				return [t.mark, a && t.markActive];
			}
		})((0, c.A)((({ theme: e }) => ({
			position: "absolute",
			width: 2,
			height: 2,
			borderRadius: 1,
			backgroundColor: "currentColor",
			variants: [
				{
					props: { orientation: "horizontal" },
					style: {
						top: "50%",
						transform: "translate(-1px, -50%)"
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						left: "50%",
						transform: "translate(-50%, 1px)"
					}
				},
				{
					props: { markActive: !0 },
					style: {
						backgroundColor: (e.vars || e).palette.background.paper,
						opacity: .8
					}
				}
			]
		})))), C = (0, d.Ay)("span", {
			name: "MuiSlider",
			slot: "MarkLabel",
			shouldForwardProp: (e) => (0, b.A)(e) && "markLabelActive" !== e
		})((0, c.A)((({ theme: e }) => ({
			...e.typography.body2,
			color: (e.vars || e).palette.text.secondary,
			position: "absolute",
			whiteSpace: "nowrap",
			variants: [
				{
					props: { orientation: "horizontal" },
					style: {
						top: 30,
						transform: "translateX(-50%)",
						"@media (pointer: coarse)": { top: 40 }
					}
				},
				{
					props: { orientation: "vertical" },
					style: {
						left: 36,
						transform: "translateY(50%)",
						"@media (pointer: coarse)": { left: 44 }
					}
				},
				{
					props: { markLabelActive: !0 },
					style: { color: (e.vars || e).palette.text.primary }
				}
			]
		})))), T = ({ children: e }) => e, P = r.forwardRef((function(e, t) {
			const a = (0, m.b)({
				props: e,
				name: "MuiSlider"
			}), d = (0, l.I)(), { "aria-label": c, "aria-valuetext": b, "aria-labelledby": v, component: g = "span", components: P = {}, componentsProps: R = {}, color: $ = "primary", classes: I, className: j, disableSwap: N = !1, disabled: M = !1, getAriaLabel: F, getAriaValueText: O, marks: Y = !1, max: D = 100, min: V = 0, name: _, onChange: E, onChangeCommitted: W, orientation: X = "horizontal", shiftStep: H = 10, size: B = "medium", step: Q = 1, scale: q = f, slotProps: G, slots: J, tabIndex: K, track: U = "normal", value: Z, valueLabelDisplay: ee = "off", valueLabelFormat: te = f, ...ae } = a, re = {
				...a,
				isRtl: d,
				max: D,
				min: V,
				classes: I,
				disabled: M,
				disableSwap: N,
				orientation: X,
				marks: Y,
				color: $,
				size: B,
				step: Q,
				shiftStep: H,
				scale: q,
				track: U,
				valueLabelDisplay: ee,
				valueLabelFormat: te
			}, { axisProps: oe, getRootProps: ie, getHiddenInputProps: le, getThumbProps: ne, open: se, active: pe, axis: de, focusedThumbIndex: ce, range: me, dragging: be, marks: ue, values: he, trackOffset: ve, trackLeap: ge, getThumbStyle: ye } = (0, p.PF)({
				...re,
				rootRef: t
			});
			re.marked = ue.length > 0 && ue.some(((e) => e.label)), re.dragging = be, re.focusedThumbIndex = ce;
			const ke = ((e) => {
				const { disabled: t, dragging: a, marked: r, orientation: o, track: l, classes: n, color: s, size: p } = e, d = {
					root: [
						"root",
						t && "disabled",
						a && "dragging",
						r && "marked",
						"vertical" === o && "vertical",
						"inverted" === l && "trackInverted",
						!1 === l && "trackFalse",
						s && `color${(0, h.A)(s)}`,
						p && `size${(0, h.A)(p)}`
					],
					rail: ["rail"],
					track: ["track"],
					mark: ["mark"],
					markActive: ["markActive"],
					markLabel: ["markLabel"],
					markLabelActive: ["markLabelActive"],
					valueLabel: ["valueLabel"],
					thumb: [
						"thumb",
						t && "disabled",
						p && `thumbSize${(0, h.A)(p)}`,
						s && `thumbColor${(0, h.A)(s)}`
					],
					active: ["active"],
					disabled: ["disabled"],
					focusVisible: ["focusVisible"]
				};
				return (0, i.A)(d, y.W, n);
			})(re), fe = J?.root ?? P.Root ?? A, Ae = J?.rail ?? P.Rail ?? x, xe = J?.track ?? P.Track ?? w, we = J?.thumb ?? P.Thumb ?? S, Se = J?.valueLabel ?? P.ValueLabel ?? L, Le = J?.mark ?? P.Mark ?? z, ze = J?.markLabel ?? P.MarkLabel ?? C, Ce = J?.input ?? P.Input ?? "input", Te = G?.root ?? R.root, Pe = G?.rail ?? R.rail, Re = G?.track ?? R.track, $e = G?.thumb ?? R.thumb, Ie = G?.valueLabel ?? R.valueLabel, je = G?.mark ?? R.mark, Ne = G?.markLabel ?? R.markLabel, Me = G?.input ?? R.input, Fe = (0, n.A)({
				elementType: fe,
				getSlotProps: ie,
				externalSlotProps: Te,
				externalForwardedProps: ae,
				additionalProps: { ...(0, u.A)(fe) && { as: g } },
				ownerState: {
					...re,
					...Te?.ownerState
				},
				className: [ke.root, j]
			}), Oe = (0, n.A)({
				elementType: Ae,
				externalSlotProps: Pe,
				ownerState: re,
				className: ke.rail
			}), Ye = (0, n.A)({
				elementType: xe,
				externalSlotProps: Re,
				additionalProps: { style: {
					...oe[de].offset(ve),
					...oe[de].leap(ge)
				} },
				ownerState: {
					...re,
					...Re?.ownerState
				},
				className: ke.track
			}), De = (0, n.A)({
				elementType: we,
				getSlotProps: ne,
				externalSlotProps: $e,
				ownerState: {
					...re,
					...$e?.ownerState
				},
				className: ke.thumb
			}), Ve = (0, n.A)({
				elementType: Se,
				externalSlotProps: Ie,
				ownerState: {
					...re,
					...Ie?.ownerState
				},
				className: ke.valueLabel
			}), _e = (0, n.A)({
				elementType: Le,
				externalSlotProps: je,
				ownerState: re,
				className: ke.mark
			}), Ee = (0, n.A)({
				elementType: ze,
				externalSlotProps: Ne,
				ownerState: re,
				className: ke.markLabel
			}), We = (0, n.A)({
				elementType: Ce,
				getSlotProps: le,
				externalSlotProps: Me,
				ownerState: re
			});
			return (0, k.jsxs)(fe, {
				...Fe,
				children: [
					(0, k.jsx)(Ae, { ...Oe }),
					(0, k.jsx)(xe, { ...Ye }),
					ue.filter(((e) => e.value >= V && e.value <= D)).map(((e, t) => {
						const a = (0, p.w5)(e.value, V, D), i = oe[de].offset(a);
						let l;
						return l = !1 === U ? he.includes(e.value) : "normal" === U && (me ? e.value >= he[0] && e.value <= he[he.length - 1] : e.value <= he[0]) || "inverted" === U && (me ? e.value <= he[0] || e.value >= he[he.length - 1] : e.value >= he[0]), (0, k.jsxs)(r.Fragment, { children: [(0, k.jsx)(Le, {
							"data-index": t,
							..._e,
							...!(0, s.A)(Le) && { markActive: l },
							style: {
								...i,
								..._e.style
							},
							className: (0, o.A)(_e.className, l && ke.markActive)
						}), null != e.label ? (0, k.jsx)(ze, {
							"aria-hidden": !0,
							"data-index": t,
							...Ee,
							...!(0, s.A)(ze) && { markLabelActive: l },
							style: {
								...i,
								...Ee.style
							},
							className: (0, o.A)(ke.markLabel, Ee.className, l && ke.markLabelActive),
							children: e.label
						}) : null] }, t);
					})),
					he.map(((e, t) => {
						const a = (0, p.w5)(e, V, D), r = oe[de].offset(a), i = "off" === ee ? T : Se;
						return (0, k.jsx)(i, {
							...!(0, s.A)(i) && {
								valueLabelFormat: te,
								valueLabelDisplay: ee,
								value: "function" == typeof te ? te(q(e), t) : te,
								index: t,
								open: se === t || pe === t || "on" === ee,
								disabled: M
							},
							...Ve,
							children: (0, k.jsx)(we, {
								"data-index": t,
								...De,
								className: (0, o.A)(ke.thumb, De.className, pe === t && ke.active, ce === t && ke.focusVisible),
								style: {
									...r,
									...ye(t),
									...De.style
								},
								children: (0, k.jsx)(Ce, {
									"data-index": t,
									"aria-label": F ? F(t) : c,
									"aria-valuenow": q(e),
									"aria-labelledby": v,
									"aria-valuetext": O ? O(q(e), t) : b,
									value: he[t],
									...We
								})
							})
						}, t);
					}))
				]
			});
		}));
	},
	82026: (e, t, a) => {
		"use strict";
		a(35939);
	}
}]);
//# sourceMappingURL=561.js.map
