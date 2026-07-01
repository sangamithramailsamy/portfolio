import { a as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { i as motion, n as useSpring, r as useMotionValue, t as useReducedMotion } from "../_libs/framer-motion.mjs";
import { a as Mail, c as Github, d as CodeXml, f as ChevronDown, h as ArrowRight, i as MapPin, l as ExternalLink, m as Award, n as Sparkles, o as Linkedin, p as Briefcase, r as Phone, s as GraduationCap, t as Trophy, u as Download } from "../_libs/lucide-react.mjs";
import { t as useForm } from "../_libs/react-hook-form.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-U0z5KTU3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var profile = {
	name: "Sangamithra Mayilsamy",
	subtitle: "BE Electronics & Communication Engineering · Entry-Level IT Professional",
	roles: [
		"Python Developer",
		"AI Engineer",
		"Full Stack Developer",
		"Embedded Systems Engineer",
		"AI/ML Enthusiast"
	],
	email: "sangamithramailsamy@gmail.com",
	phone: "+91 6381147062",
	location: "Tamil Nadu, India",
	summary: "Electronics and Communication Engineering graduate with hands-on experience in Python, full-stack development, AI/ML, and embedded systems. Built scalable web applications, FPGA-based real-time systems, and Agentic RAG solutions using Flask, LangGraph, Pinecone, Streamlit, and modern development tools. Seeking entry-level opportunities in AI, Software Development, Data Engineering and Embedded Systems to build impactful, innovative products.",
	socials: {
		github: "https://github.com/sangamithramailsamy",
		linkedin: "https://www.linkedin.com/",
		leetcode: "https://leetcode.com/u/qBmxH1QJvk/",
		grindgram: "https://grindgram.in/profile/sangamithramailsamy"
	}
};
var experience = [{
	role: "Python Full Stack Intern",
	company: "Nano Nino",
	period: "June 2025 – July 2025",
	location: "Coimbatore, Tamil Nadu",
	bullets: [
		"Built a dynamic portfolio web application using Python Flask with RESTful routing and Jinja templating.",
		"Designed responsive front-end interfaces using HTML, CSS and Bootstrap.",
		"Improved mobile compatibility to over 95%.",
		"Used Git and GitHub for version control and deployment."
	]
}];
var projects = [{
	title: "AI-Powered Compliance Analysis System",
	tags: [
		"Python",
		"LangGraph",
		"Pinecone",
		"LLMs",
		"NLP"
	],
	description: "An Agentic RAG platform with a multi-agent workflow — Planner, Retriever, Compliance Agent and Critic — grounded in a Pinecone vector database with a Streamlit UI, full source citation and self-correction loops.",
	features: [
		"Agentic RAG architecture",
		"Multi-agent workflow (Planner · Retriever · Compliance · Critic)",
		"Pinecone vector database",
		"Streamlit UI with source citation",
		"Self-correction loops"
	],
	accent: "copper"
}, {
	title: "Firmware for Airborne Threat Warning System",
	tags: [
		"VHDL",
		"Intel Quartus Prime",
		"FPGA"
	],
	description: "Real-time FPGA firmware fusing multi-sensor input (Camera Link, SFPDP, DDR) with sub-microsecond synchronization — driving zero-frame-loss performance for airborne threat detection.",
	features: [
		"Latency reduced from 45 ms → 12 ms",
		"Multi-sensor data fusion (Camera Link, SFPDP, DDR)",
		"96.5% detection accuracy",
		"2.4 Gbps throughput · zero frame loss",
		"< 1 µs synchronization"
	],
	accent: "teal"
}];
var skills = [
	{
		group: "Programming",
		items: [
			"Python",
			"JavaScript",
			"SQL"
		]
	},
	{
		group: "Web",
		items: [
			"HTML",
			"CSS",
			"Bootstrap",
			"Flask",
			"REST APIs"
		]
	},
	{
		group: "AI / ML",
		items: [
			"LangChain",
			"LangGraph",
			"Pinecone",
			"RAG",
			"LLM",
			"NLP"
		]
	},
	{
		group: "Tools",
		items: [
			"Git",
			"GitHub",
			"Streamlit",
			"VS Code"
		]
	},
	{
		group: "Concepts",
		items: [
			"OOP",
			"Data Structures",
			"API Integration"
		]
	}
];
var education = [{
	school: "Paavai Engineering College — Anna University",
	degree: "B.E. Electronics and Communication Engineering",
	period: "Nov 2022 – May 2026",
	detail: "CGPA 8.4 / 10"
}];
var certifications = [{
	name: "Python Full Stack",
	issuer: "PYspiders",
	period: "Jan 2026 – Present"
}, {
	name: "Internet of Things",
	issuer: "NPTEL",
	period: "Elite"
}];
var achievements = [
	"Silver Medal — Hockey India Junior Women South Zone Championship 2023",
	"Team Captain — South Zone University Competitions (2 consecutive years)",
	"Represented India — All India University Cross Country (10 km)"
];
function Aurora() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 aurora-bg animate-aurora" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-[0.04]",
				style: {
					backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
					backgroundSize: "36px 36px"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" })
		]
	});
}
function Cursor() {
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, {
		stiffness: 300,
		damping: 30,
		mass: .4
	});
	const sy = useSpring(y, {
		stiffness: 300,
		damping: 30,
		mass: .4
	});
	const ringRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const move = (e) => {
			x.set(e.clientX);
			y.set(e.clientY);
		};
		const over = (e) => {
			const interactive = e.target.closest("a,button,[data-magnetic]");
			ringRef.current?.classList.toggle("scale-150", !!interactive);
			ringRef.current?.classList.toggle("bg-primary/20", !!interactive);
		};
		window.addEventListener("mousemove", move);
		window.addEventListener("mouseover", over);
		return () => {
			window.removeEventListener("mousemove", move);
			window.removeEventListener("mouseover", over);
		};
	}, [x, y]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		style: {
			x: sx,
			y: sy
		},
		className: "pointer-events-none fixed left-0 top-0 z-[100] hidden md:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: ringRef,
			className: "-translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-primary/60 transition-all duration-200 ease-out"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		style: {
			x,
			y
		},
		className: "pointer-events-none fixed left-0 top-0 z-[100] hidden md:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-primary" })
	})] });
}
function Typewriter({ words }) {
	const [i, setI] = (0, import_react.useState)(0);
	const [text, setText] = (0, import_react.useState)("");
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const word = words[i % words.length];
		const t = setTimeout(() => {
			if (!deleting) {
				const next = word.slice(0, text.length + 1);
				setText(next);
				if (next === word) setTimeout(() => setDeleting(true), 1200);
			} else {
				const next = word.slice(0, text.length - 1);
				setText(next);
				if (next === "") {
					setDeleting(false);
					setI((n) => n + 1);
				}
			}
		}, deleting ? 40 : 90);
		return () => clearTimeout(t);
	}, [
		text,
		deleting,
		i,
		words
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "caret text-gradient-copper",
		children: text
	});
}
function Magnetic({ children, href, onClick, variant = "primary", download }) {
	const [pos, setPos] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const reduced = useReducedMotion();
	const base = "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all magnetic";
	const styles = variant === "primary" ? "bg-primary text-primary-foreground glow-copper hover:brightness-110" : variant === "outline" ? "border border-primary/50 text-foreground hover:bg-primary/10" : "text-foreground/80 hover:text-foreground";
	const handleMove = (e) => {
		if (reduced) return;
		const r = e.currentTarget.getBoundingClientRect();
		setPos({
			x: (e.clientX - r.left - r.width / 2) * .25,
			y: (e.clientY - r.top - r.height / 2) * .25
		});
	};
	const reset = () => setPos({
		x: 0,
		y: 0
	});
	const style = { transform: `translate(${pos.x}px, ${pos.y}px)` };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(href ? "a" : "button", {
		href,
		onClick,
		download,
		"data-magnetic": true,
		onMouseMove: handleMove,
		onMouseLeave: reset,
		style,
		className: `${base} ${styles}`,
		target: href?.startsWith("http") ? "_blank" : void 0,
		rel: href?.startsWith("http") ? "noreferrer" : void 0,
		children
	});
}
function Section({ id, eyebrow, title, children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: `relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32 ${className}`,
		children: [(eyebrow || title) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 24
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				margin: "-80px"
			},
			transition: {
				duration: .7,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "mb-14",
			children: [eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs uppercase tracking-widest text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), eyebrow]
			}), title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-4xl font-semibold md:text-5xl",
				children: title.split(" ").map((w, i) => i === title.split(" ").length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-gradient-copper",
					children: [" ", w]
				}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" ", w] }, i))
			})]
		}), children]
	});
}
function TiltCard({ children, className = "" }) {
	const [t, setT] = (0, import_react.useState)({
		rx: 0,
		ry: 0
	});
	const reduced = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onMouseMove: (e) => {
			if (reduced) return;
			const r = e.currentTarget.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width - .5;
			const py = (e.clientY - r.top) / r.height - .5;
			setT({
				rx: py * -8,
				ry: px * 10
			});
		},
		onMouseLeave: () => setT({
			rx: 0,
			ry: 0
		}),
		style: {
			transform: `perspective(1000px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
			transition: "transform .35s cubic-bezier(.22,1,.36,1)"
		},
		className: `glass rounded-3xl ${className}`,
		children
	});
}
function Nav() {
	const items = [
		{
			id: "about",
			label: "About"
		},
		{
			id: "experience",
			label: "Experience"
		},
		{
			id: "projects",
			label: "Projects"
		},
		{
			id: "skills",
			label: "Skills"
		},
		{
			id: "education",
			label: "Education"
		},
		{
			id: "contact",
			label: "Contact"
		}
	];
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const on = () => setScrolled(window.scrollY > 40);
		on();
		window.addEventListener("scroll", on);
		return () => window.removeEventListener("scroll", on);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2 font-display text-sm font-semibold tracking-wide",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--copper)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-copper",
						children: "SM."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: `glass rounded-full px-2 py-2 transition-all ${scrolled ? "scale-100" : "scale-100"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "hidden items-center gap-1 md:flex",
						children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `#${it.id}`,
							className: "rounded-full px-3 py-1.5 text-xs font-medium text-foreground/70 transition hover:bg-primary/10 hover:text-foreground",
							children: it.label
						}) }, it.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-3 py-1.5 text-xs font-medium text-foreground/70 md:hidden",
						children: "Menu"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `mailto:${profile.email}`,
					className: "hidden rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-foreground/90 transition hover:bg-primary/10 sm:inline-flex",
					children: "Say hello"
				})
			]
		})
	});
}
var Chip = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: "inline-flex items-center rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-medium text-primary/90",
	children
});
var IconMap = {
	Mail,
	Phone,
	MapPin,
	Github,
	Linkedin,
	Code2: CodeXml,
	Trophy,
	GraduationCap,
	Award,
	Briefcase,
	ArrowRight,
	Download,
	ExternalLink,
	ChevronDown
};
var ParticlesField = (0, import_react.lazy)(() => import("./Particles-C_JeIN_l.mjs").then((m) => ({ default: m.ParticlesField })));
var HeroScene = (0, import_react.lazy)(() => import("./HeroScene-dsrkot3L.mjs").then((m) => ({ default: m.HeroScene })));
function PortfolioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		className: "relative min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Aurora, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Education, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Certifications, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Achievements, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodingProfiles, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative flex min-h-screen items-center overflow-hidden pt-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: null,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticlesField, {})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .6 },
						className: "mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs uppercase tracking-widest text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-primary" }), "Available for entry-level roles"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h1, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .9,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "text-5xl font-semibold leading-[1.05] md:text-7xl",
						children: profile.name.split(" ").map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							initial: {
								opacity: 0,
								y: 40
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .15 + i * .1,
								duration: .8,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "mr-3 inline-block",
							children: i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-copper",
								children: w
							}) : w
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .5,
							duration: .8
						},
						className: "mt-5 max-w-xl text-base text-foreground/70 md:text-lg",
						children: profile.subtitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							delay: .7,
							duration: .8
						},
						className: "mt-4 font-mono text-lg md:text-xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground/50",
							children: "> "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typewriter, { words: profile.roles })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .9,
							duration: .7
						},
						className: "mt-9 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Magnetic, {
								href: `mailto:${profile.email}`,
								children: ["Hire me ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.ArrowRight, { className: "h-4 w-4" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Magnetic, {
								href: "/resume.pdf",
								download: true,
								variant: "outline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Download, { className: "h-4 w-4" }), "Download Resume"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
								href: "#projects",
								variant: "ghost",
								children: "View Projects"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							delay: 1.2,
							duration: 1
						},
						className: "mt-10 flex items-center gap-5 text-foreground/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: profile.socials.github,
								target: "_blank",
								rel: "noreferrer",
								className: "transition hover:text-primary",
								"aria-label": "GitHub",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Github, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: profile.socials.linkedin,
								target: "_blank",
								rel: "noreferrer",
								className: "transition hover:text-primary",
								"aria-label": "LinkedIn",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Linkedin, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${profile.email}`,
								className: "transition hover:text-primary",
								"aria-label": "Email",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Mail, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-widest text-foreground/40",
								children: "scroll ↓"
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .9
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: 1.2,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "relative aspect-square w-full max-w-md justify-self-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-6 rounded-full bg-primary/20 blur-3xl" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass relative h-full w-full overflow-hidden rounded-[2.5rem]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-full items-center justify-center text-xs text-foreground/40",
									children: "loading scene…"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroScene, {})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs animate-float",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_theme(colors.emerald.400)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ECE · 8.4 CGPA" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass absolute -right-3 top-8 rounded-2xl px-4 py-3 text-xs animate-float [animation-delay:1.5s]",
							children: "Python · AI · Full-Stack"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
				href: "#about",
				animate: { y: [
					0,
					8,
					0
				] },
				transition: {
					repeat: Infinity,
					duration: 2.2
				},
				className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground/50",
				"aria-label": "Scroll",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.ChevronDown, { className: "h-6 w-6" })
			})
		]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "about",
		eyebrow: "About",
		title: "Engineer at the intersection of code, intelligence & hardware",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 md:grid-cols-[1.5fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5 text-lg leading-relaxed text-foreground/75",
				children: profile.summary.split(". ").filter(Boolean).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: {
						opacity: 0,
						y: 24
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						delay: i * .12,
						duration: .7
					},
					children: p.endsWith(".") ? p : p + "."
				}, i))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-4 content-start",
				children: [
					{
						k: "8.4",
						v: "CGPA"
					},
					{
						k: "5+",
						v: "Domains"
					},
					{
						k: "2",
						v: "Flagship projects"
					},
					{
						k: "∞",
						v: "Curiosity"
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: {
						delay: i * .1,
						duration: .6
					},
					className: "glass rounded-2xl p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-4xl font-semibold text-gradient-copper",
						children: s.k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-xs uppercase tracking-widest text-foreground/50",
						children: s.v
					})]
				}, s.v))
			})]
		})
	});
}
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "experience",
		eyebrow: "Experience",
		title: "Where I've built things",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:left-1/2" }), experience.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 30
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-60px"
				},
				transition: {
					duration: .7,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "relative mb-10 pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-2.5 top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_16px_var(--copper)] md:left-1/2 md:-translate-x-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TiltCard, {
						className: "p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs uppercase tracking-widest text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Briefcase, { className: "h-3.5 w-3.5" }), e.period]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-semibold",
								children: e.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 text-sm text-foreground/60",
								children: [
									e.company,
									" · ",
									e.location
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-2 text-sm text-foreground/75",
								children: e.bullets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1 w-1 flex-none rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-left",
										children: b
									})]
								}, b))
							})
						]
					})
				})]
			}, e.role + i))]
		})
	});
}
function Projects() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "projects",
		eyebrow: "Selected work",
		title: "Projects I'm proud of",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-8 md:grid-cols-2",
			children: projects.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 40
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-60px"
				},
				transition: {
					delay: i * .15,
					duration: .8,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TiltCard, {
					className: "group relative h-full overflow-hidden p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 ${p.accent === "copper" ? "bg-primary/30" : "bg-teal/40"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs uppercase tracking-widest text-foreground/40",
									children: [
										"0",
										i + 1,
										" / 0",
										projects.length
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.ExternalLink, { className: "h-4 w-4 text-foreground/40 transition group-hover:text-primary" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 text-2xl font-semibold leading-tight",
								children: p.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-foreground/70",
								children: p.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 flex flex-wrap gap-2",
								children: p.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: t }, t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 grid gap-2 text-sm text-foreground/75",
								children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1 w-1 flex-none rounded-full bg-primary" }), f]
								}, f))
							})
						]
					})]
				})
			}, p.title))
		})
	});
}
function Skills() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "skills",
		eyebrow: "Toolkit",
		title: "Skills & Technologies",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
			children: skills.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 30
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-60px"
				},
				transition: {
					delay: i * .08,
					duration: .6
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TiltCard, {
					className: "h-full p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold",
							children: g.group
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-foreground/40",
							children: String(g.items.length).padStart(2, "0")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: g.items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/80 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary",
							children: s
						}, s))
					})]
				})
			}, g.group))
		})
	});
}
function Education() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "education",
		eyebrow: "Education",
		title: "Academic foundation",
		children: education.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TiltCard, {
			className: "p-7",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl bg-primary/10 p-3 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.GraduationCap, { className: "h-6 w-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs uppercase tracking-widest text-primary",
							children: e.period
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 text-xl font-semibold",
							children: e.school
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-foreground/70",
							children: e.degree
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono",
							children: e.detail
						})
					]
				})]
			})
		}, e.school))
	});
}
function Certifications() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "certifications",
		eyebrow: "Learning",
		title: "Certifications",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 md:grid-cols-2",
			children: certifications.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 20
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					delay: i * .1,
					duration: .6
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TiltCard, {
					className: "p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Award, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-mono text-foreground/40",
								children: c.period
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-lg font-semibold",
							children: c.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-foreground/60",
							children: c.issuer
						})
					]
				})
			}, c.name))
		})
	});
}
function Achievements() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "achievements",
		eyebrow: "Beyond code",
		title: "Achievements",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 md:grid-cols-3",
			children: achievements.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 30,
					rotateX: -8
				},
				whileInView: {
					opacity: 1,
					y: 0,
					rotateX: 0
				},
				viewport: {
					once: true,
					margin: "-60px"
				},
				transition: {
					delay: i * .12,
					duration: .7
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TiltCard, {
					className: "group h-full p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Trophy, { className: "h-6 w-6 text-primary transition group-hover:scale-110" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-foreground/85",
						children: a
					})]
				})
			}, a))
		})
	});
}
function CodingProfiles() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "profiles",
		eyebrow: "Elsewhere",
		title: "Coding profiles",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				{
					name: "GitHub",
					url: profile.socials.github,
					icon: IconMap.Github,
					tag: "@sangamithramailsamy"
				},
				{
					name: "LinkedIn",
					url: profile.socials.linkedin,
					icon: IconMap.Linkedin,
					tag: "Connect"
				},
				{
					name: "LeetCode",
					url: profile.socials.leetcode,
					icon: IconMap.Code2,
					tag: "Problem solving"
				},
				{
					name: "GrindGram",
					url: profile.socials.grindgram,
					icon: IconMap.Code2,
					tag: "Grind log"
				}
			].map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
				href: p.url,
				target: "_blank",
				rel: "noreferrer",
				"data-magnetic": true,
				initial: {
					opacity: 0,
					y: 24
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					delay: i * .08,
					duration: .6
				},
				whileHover: { y: -6 },
				className: "glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:glow-copper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/20 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "h-7 w-7 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.ArrowRight, { className: "h-4 w-4 -rotate-45 text-foreground/40 transition group-hover:rotate-0 group-hover:text-primary" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs text-foreground/50",
							children: p.tag
						})]
					})
				]
			}, p.name))
		})
	});
}
function Contact() {
	const { register, handleSubmit, reset, formState: { errors, isSubmitSuccessful, isSubmitting } } = useForm();
	const onSubmit = async (values) => {
		const subject = encodeURIComponent(`Hi from ${values.name}`);
		const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
		window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
		await new Promise((r) => setTimeout(r, 400));
		reset();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		id: "contact",
		eyebrow: "Contact",
		title: "Let's build something together",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 lg:grid-cols-[1fr_1.2fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg text-foreground/70",
					children: "I'm actively looking for entry-level roles in AI, Software Development, Data Engineering and Embedded Systems. Drop a message — I reply within a day."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${profile.email}`,
							className: "glass flex items-center gap-3 rounded-2xl p-4 transition hover:glow-copper",
							"data-magnetic": true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Mail, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: profile.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${profile.phone.replace(/\s/g, "")}`,
							className: "glass flex items-center gap-3 rounded-2xl p-4 transition hover:glow-copper",
							"data-magnetic": true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Phone, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: profile.phone
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass flex items-center gap-3 rounded-2xl p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.MapPin, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: profile.location
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TiltCard, {
				className: "p-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit(onSubmit),
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-xs uppercase tracking-widest text-foreground/50",
								children: "Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								...register("name", { required: "Your name please" }),
								className: "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]",
								placeholder: "Ada Lovelace"
							}),
							errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-destructive",
								children: errors.name.message
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-xs uppercase tracking-widest text-foreground/50",
								children: "Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								...register("email", {
									required: "Email is required",
									pattern: {
										value: /^\S+@\S+\.\S+$/,
										message: "Invalid email"
									}
								}),
								className: "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]",
								placeholder: "you@company.com"
							}),
							errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-destructive",
								children: errors.email.message
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-xs uppercase tracking-widest text-foreground/50",
								children: "Message"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 5,
								...register("message", {
									required: "Say something!",
									minLength: {
										value: 10,
										message: "A bit more please"
									}
								}),
								className: "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]",
								placeholder: "Tell me about the role or project…"
							}),
							errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-destructive",
								children: errors.message.message
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Magnetic, {
								onClick: handleSubmit(onSubmit),
								children: [
									isSubmitting ? "Sending…" : "Send message",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.ArrowRight, { className: "h-4 w-4" })
								]
							}), isSubmitSuccessful && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: {
									opacity: 0,
									x: -10
								},
								animate: {
									opacity: 1,
									x: 0
								},
								className: "text-xs text-emerald-400",
								children: "Opening your mail client…"
							})]
						})
					]
				})
			})]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative mx-auto mt-10 w-full max-w-6xl px-6 pb-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass flex flex-col items-start justify-between gap-4 rounded-3xl p-6 md:flex-row md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-lg font-semibold text-gradient-copper",
				children: profile.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs text-foreground/50",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" · Designed & built with care."
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 text-foreground/60",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: profile.socials.github,
						target: "_blank",
						rel: "noreferrer",
						className: "transition hover:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Github, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: profile.socials.linkedin,
						target: "_blank",
						rel: "noreferrer",
						className: "transition hover:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Linkedin, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${profile.email}`,
						className: "transition hover:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconMap.Mail, { className: "h-5 w-5" })
					})
				]
			})]
		})
	});
}
//#endregion
export { PortfolioPage as component };
