import { a as __toESM } from "../_runtime.mjs";
import { a as useFrame, c as require_react, i as Canvas, n as Float, r as MeshDistortMaterial, s as require_jsx_runtime, t as Environment } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HeroScene-dsrkot3L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Knot() {
	const ref = (0, import_react.useRef)(null);
	useFrame((_, dt) => {
		if (!ref.current) return;
		ref.current.rotation.x += dt * .15;
		ref.current.rotation.y += dt * .2;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Float, {
		speed: 1.4,
		rotationIntensity: .6,
		floatIntensity: 1.2,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			ref,
			scale: 1.6,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusKnotGeometry", { args: [
				1,
				.32,
				220,
				32
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeshDistortMaterial, {
				color: "#B58863",
				emissive: "#3D4D55",
				emissiveIntensity: .35,
				roughness: .15,
				metalness: .85,
				distort: .35,
				speed: 1.4
			})]
		})
	});
}
function HeroScene() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		dpr: [1, 1.75],
		camera: {
			position: [
				0,
				0,
				5
			],
			fov: 45
		},
		gl: {
			antialias: true,
			alpha: true
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .4 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					3,
					3,
					3
				],
				intensity: 1.2,
				color: "#D3C3B9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					-3,
					-2,
					-2
				],
				intensity: .6,
				color: "#10232A"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knot, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Environment, { preset: "city" })]
			})
		]
	});
}
//#endregion
export { HeroScene };
