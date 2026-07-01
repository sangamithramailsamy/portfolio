globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/Resume_Dhanya (3).pdf": {
		"type": "application/pdf",
		"etag": "\"15e03-B0fYZy6bYXm37xVYANKGp/2pZsE\"",
		"mtime": "2026-04-23T09:45:47.600Z",
		"size": 89603,
		"path": "../public/Resume_Dhanya (3).pdf"
	},
	"/assets/browser-BbsVsbRz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c4-kSsCJ+LJS0jwrb/FRaAp6b/f4RU\"",
		"mtime": "2026-07-01T19:02:02.690Z",
		"size": 5316,
		"path": "../public/assets/browser-BbsVsbRz.js"
	},
	"/assets/BlendPluginInstance-BpQ2e8dl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29d-ntFDO7smWNn1CxCzzEx8Qh+c/3A\"",
		"mtime": "2026-07-01T19:02:02.672Z",
		"size": 669,
		"path": "../public/assets/BlendPluginInstance-BpQ2e8dl.js"
	},
	"/assets/ColorUtils-DtKtrvGD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1337-F/LOYvgIW9+l4KEoha28OSvZP/o\"",
		"mtime": "2026-07-01T19:02:02.684Z",
		"size": 4919,
		"path": "../public/assets/ColorUtils-DtKtrvGD.js"
	},
	"/assets/EventType-Dvj6V5GH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8e-pmzEhDcw4TnI0wShisHM95nabV4\"",
		"mtime": "2026-07-01T19:02:02.684Z",
		"size": 8078,
		"path": "../public/assets/EventType-Dvj6V5GH.js"
	},
	"/assets/DrawLayer-CX1Y7r9Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e-O57X1xXumI9qS3l5lfqn8A+ef+I\"",
		"mtime": "2026-07-01T19:02:02.684Z",
		"size": 334,
		"path": "../public/assets/DrawLayer-CX1Y7r9Y.js"
	},
	"/assets/Container-Dqh_6uTC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9cac-KBpFP98RuhhOqmPh8FGQm2/nY0w\"",
		"mtime": "2026-07-01T19:02:02.684Z",
		"size": 40108,
		"path": "../public/assets/Container-Dqh_6uTC.js"
	},
	"/assets/ImagePreloaderInstance-DWJFmF-D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-shgLlqytPwpgawFnBnZeNBxGmqI\"",
		"mtime": "2026-07-01T19:02:02.687Z",
		"size": 135,
		"path": "../public/assets/ImagePreloaderInstance-DWJFmF-D.js"
	},
	"/assets/Interactivity-CFKfUT32.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fb-p3mIn0k1UXdtdkj9pUlZQLWcTQs\"",
		"mtime": "2026-07-01T19:02:02.687Z",
		"size": 1531,
		"path": "../public/assets/Interactivity-CFKfUT32.js"
	},
	"/assets/index-B-lg06MG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53fd5-Et7rVrWcIe27CTHVX5d92GciWZA\"",
		"mtime": "2026-07-01T19:02:02.672Z",
		"size": 344021,
		"path": "../public/assets/index-B-lg06MG.js"
	},
	"/assets/InteractivityPluginInstance-DiEBeE89.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d52-cifmiccMNZGhFhrVHlDC6KtbV8Q\"",
		"mtime": "2026-07-01T19:02:02.687Z",
		"size": 7506,
		"path": "../public/assets/InteractivityPluginInstance-DiEBeE89.js"
	},
	"/assets/LinkInstance-AAjX33eF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ac5-ev7M19C1qwba2bCtt4Q7Vfv0fJg\"",
		"mtime": "2026-07-01T19:02:02.687Z",
		"size": 2757,
		"path": "../public/assets/LinkInstance-AAjX33eF.js"
	},
	"/assets/OptionsUtils-CuGX3voA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce-oAzySZGFVhBg9MeFYExjfIQGMr8\"",
		"mtime": "2026-07-01T19:02:02.689Z",
		"size": 462,
		"path": "../public/assets/OptionsUtils-CuGX3voA.js"
	},
	"/assets/MovePluginInstance-ChcQmH7u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f23-8SDHqILoNlCJ2kPK7icX0pfb+U0\"",
		"mtime": "2026-07-01T19:02:02.687Z",
		"size": 3875,
		"path": "../public/assets/MovePluginInstance-ChcQmH7u.js"
	},
	"/assets/OverlapPluginInstance-CL4Vz5lO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b8-zHo3sVppvavH7ewyRF7HIoxzcPs\"",
		"mtime": "2026-07-01T19:02:02.689Z",
		"size": 440,
		"path": "../public/assets/OverlapPluginInstance-CL4Vz5lO.js"
	},
	"/assets/Ranges-d_pfnQON.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d08-5CJVjstGC8o/FK7sinKNqTio4eM\"",
		"mtime": "2026-07-01T19:02:02.690Z",
		"size": 3336,
		"path": "../public/assets/Ranges-d_pfnQON.js"
	},
	"/assets/Particles-nXDEF2Ih.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a49-hGKjjOOPh0Q+gnevzc4OnmOPuIk\"",
		"mtime": "2026-07-01T19:02:02.689Z",
		"size": 68169,
		"path": "../public/assets/Particles-nXDEF2Ih.js"
	},
	"/assets/RotateDirection-D98JyAXx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d-YNk4FZ1tzgTjwgl0J7rQ+SnxsIs\"",
		"mtime": "2026-07-01T19:02:02.690Z",
		"size": 125,
		"path": "../public/assets/RotateDirection-D98JyAXx.js"
	},
	"/assets/styles-uiyZEWDW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14ec2-ebI9w7d4y2Y2jisFQArlyt7ANg8\"",
		"mtime": "2026-07-01T19:02:02.692Z",
		"size": 85698,
		"path": "../public/assets/styles-uiyZEWDW.css"
	},
	"/assets/routes-C6TVIo_9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c868-Cv2zLhy7QjdLUNsNNAQuDLmjGU0\"",
		"mtime": "2026-07-01T19:02:02.690Z",
		"size": 182376,
		"path": "../public/assets/routes-C6TVIo_9.js"
	},
	"/assets/HeroScene-Bsqf_HES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e447c-inDA+0PykzQN2xtCQ+Qq5Ewg1xQ\"",
		"mtime": "2026-07-01T19:02:02.684Z",
		"size": 935036,
		"path": "../public/assets/HeroScene-Bsqf_HES.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_EmxsXu = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_EmxsXu
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
