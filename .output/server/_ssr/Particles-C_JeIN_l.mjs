import { s as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { n as d, t as r } from "../_libs/tsparticles__react.mjs";
import { t as loadSlim } from "../_libs/@tsparticles/slim+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Particles-C_JeIN_l.js
var import_jsx_runtime = require_jsx_runtime();
async function init(engine) {
	await loadSlim(engine);
}
function ParticlesField() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(d, {
		init,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(r, {
			id: "tsparticles",
			className: "absolute inset-0",
			options: {
				fullScreen: { enable: false },
				background: { color: { value: "transparent" } },
				fpsLimit: 60,
				particles: {
					number: {
						value: 55,
						density: { enable: true }
					},
					color: { value: [
						"#B58863",
						"#D3C3B9",
						"#A79E9C"
					] },
					links: {
						enable: true,
						distance: 130,
						color: "#B58863",
						opacity: .18,
						width: 1
					},
					move: {
						enable: true,
						speed: .6,
						outModes: { default: "bounce" }
					},
					size: { value: {
						min: 1,
						max: 2.5
					} },
					opacity: { value: {
						min: .2,
						max: .7
					} }
				},
				interactivity: {
					events: { onHover: {
						enable: true,
						mode: "grab"
					} },
					modes: { grab: {
						distance: 160,
						links: { opacity: .5 }
					} }
				},
				detectRetina: true
			}
		})
	});
}
//#endregion
export { ParticlesField };
