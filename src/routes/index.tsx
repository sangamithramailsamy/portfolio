import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import {
  profile, experience, projects, skills, education, certifications, achievements,
} from "@/data/portfolio";
import { Aurora } from "@/components/portfolio/Aurora";
import { Cursor } from "@/components/portfolio/Cursor";
import {
  Typewriter, Magnetic, Section, TiltCard, Nav, Chip, IconMap,
} from "@/components/portfolio/ui";

const ParticlesField = lazy(() =>
  import("@/components/portfolio/Particles").then((m) => ({ default: m.ParticlesField }))
);
const HeroScene = lazy(() =>
  import("@/components/portfolio/HeroScene").then((m) => ({ default: m.HeroScene }))
);

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground">
      <Aurora />
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Achievements />
      <CodingProfiles />
      <Contact />
      <Footer />
    </div>
  );
}

/* -------------------------------------------------------------- HERO */
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <ParticlesField />
        </Suspense>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs uppercase tracking-widest text-primary"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Available for entry-level roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-semibold leading-[1.05] md:text-7xl"
          >
            {profile.name.split(" ").map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mr-3 inline-block"
              >
                {i === 1 ? <span className="text-gradient-copper">{w}</span> : w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-5 max-w-xl text-base text-foreground/70 md:text-lg"
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-4 font-mono text-lg md:text-xl"
          >
            <span className="text-foreground/50">&gt; </span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic href={`mailto:${profile.email}`}>
              Hire me <IconMap.ArrowRight className="h-4 w-4" />
            </Magnetic>
            <Magnetic href="/resume.pdf" download variant="outline">
              <IconMap.Download className="h-4 w-4" />
              Download Resume
            </Magnetic>
            <Magnetic href="#projects" variant="ghost">
              View Projects
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-10 flex items-center gap-5 text-foreground/60"
          >
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="transition hover:text-primary" aria-label="GitHub">
              <IconMap.Github className="h-5 w-5" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-primary" aria-label="LinkedIn">
              <IconMap.Linkedin className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} className="transition hover:text-primary" aria-label="Email">
              <IconMap.Mail className="h-5 w-5" />
            </a>
            <span className="text-xs uppercase tracking-widest text-foreground/40">
              scroll ↓
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-square w-full max-w-md justify-self-center"
        >
          <div className="absolute inset-6 rounded-full bg-primary/20 blur-3xl" />
          <div className="glass relative h-full w-full overflow-hidden rounded-[2.5rem]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center text-xs text-foreground/40">
                  loading scene…
                </div>
              }
            >
              <HeroScene />
            </Suspense>
          </div>
          <div className="glass absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs animate-float">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_theme(colors.emerald.400)]" />
            <span>ECE · 8.4 CGPA</span>
          </div>
          <div className="glass absolute -right-3 top-8 rounded-2xl px-4 py-3 text-xs animate-float [animation-delay:1.5s]">
            Python · AI · Full-Stack
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground/50"
        aria-label="Scroll"
      >
        <IconMap.ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}

/* -------------------------------------------------------------- ABOUT */
function About() {
  const paras = profile.summary.split(". ").filter(Boolean);
  return (
    <Section id="about" eyebrow="About" title="Engineer at the intersection of code, intelligence & hardware">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-foreground/75">
          {paras.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
            >
              {p.endsWith(".") ? p : p + "."}
            </motion.p>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 content-start">
          {[
            { k: "8.4", v: "CGPA" },
            { k: "5+", v: "Domains" },
            { k: "2", v: "Flagship projects" },
            { k: "∞", v: "Curiosity" },
          ].map((s, i) => (
            <motion.div
              key={s.v}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-5"
            >
              <div className="font-display text-4xl font-semibold text-gradient-copper">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-foreground/50">{s.v}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- EXPERIENCE */
function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things">
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:left-1/2" />
        {experience.map((e, i) => (
          <motion.div
            key={e.role + i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10 pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
          >
            <div className="absolute left-2.5 top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_16px_var(--copper)] md:left-1/2 md:-translate-x-1/2" />
            <div className={i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}>
              <TiltCard className="p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
                  <IconMap.Briefcase className="h-3.5 w-3.5" />
                  {e.period}
                </div>
                <h3 className="mt-2 text-xl font-semibold">{e.role}</h3>
                <div className="mt-1 text-sm text-foreground/60">
                  {e.company} · {e.location}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-foreground/75">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-primary" />
                      <span className="text-left">{b}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- PROJECTS */
function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects I'm proud of">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="group relative h-full overflow-hidden p-7">
              <div
                className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 ${
                  p.accent === "copper" ? "bg-primary/30" : "bg-teal/40"
                }`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-foreground/40">
                    0{i + 1} / 0{projects.length}
                  </span>
                  <IconMap.ExternalLink className="h-4 w-4 text-foreground/40 transition group-hover:text-primary" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold leading-tight">{p.title}</h3>
                <p className="mt-3 text-sm text-foreground/70">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                </div>

                <ul className="mt-6 grid gap-2 text-sm text-foreground/75">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- SKILLS */
function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills & Technologies">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
          >
            <TiltCard className="h-full p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                <span className="font-mono text-xs text-foreground/40">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/80 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- EDUCATION */
function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation">
      {education.map((e) => (
        <TiltCard key={e.school} className="p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
              <IconMap.GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-primary">{e.period}</div>
              <h3 className="mt-1 text-xl font-semibold">{e.school}</h3>
              <p className="mt-1 text-sm text-foreground/70">{e.degree}</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono">
                {e.detail}
              </div>
            </div>
          </div>
        </TiltCard>
      ))}
    </Section>
  );
}

/* -------------------------------------------------------------- CERTS */
function Certifications() {
  return (
    <Section id="certifications" eyebrow="Learning" title="Certifications">
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <TiltCard className="p-6">
              <div className="flex items-start justify-between">
                <IconMap.Award className="h-6 w-6 text-primary" />
                <span className="text-xs font-mono text-foreground/40">{c.period}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-foreground/60">{c.issuer}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- ACHIEVEMENTS */
function Achievements() {
  return (
    <Section id="achievements" eyebrow="Beyond code" title="Achievements">
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => (
          <motion.div
            key={a}
            initial={{ opacity: 0, y: 30, rotateX: -8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, duration: 0.7 }}
          >
            <TiltCard className="group h-full p-6">
              <IconMap.Trophy className="h-6 w-6 text-primary transition group-hover:scale-110" />
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">{a}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- CODING PROFILES */
function CodingProfiles() {
  const profiles = [
    { name: "GitHub", url: profile.socials.github, icon: IconMap.Github, tag: "@sangamithramailsamy" },
    { name: "LinkedIn", url: profile.socials.linkedin, icon: IconMap.Linkedin, tag: "Connect" },
    { name: "LeetCode", url: profile.socials.leetcode, icon: IconMap.Code2, tag: "Problem solving" },
    { name: "GrindGram", url: profile.socials.grindgram, icon: IconMap.Code2, tag: "Grind log" },
  ];
  return (
    <Section id="profiles" eyebrow="Elsewhere" title="Coding profiles">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profiles.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            data-magnetic
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            whileHover={{ y: -6 }}
            className="glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:glow-copper"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/20 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <p.icon className="h-7 w-7 text-primary" />
              <IconMap.ArrowRight className="h-4 w-4 -rotate-45 text-foreground/40 transition group-hover:rotate-0 group-hover:text-primary" />
            </div>
            <div className="relative mt-6">
              <div className="text-sm font-semibold">{p.name}</div>
              <div className="mt-1 text-xs text-foreground/50">{p.tag}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- CONTACT */
import { useForm } from "react-hook-form";

type FormValues = { name: string; email: string; message: string };

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (values: FormValues) => {
    const subject = encodeURIComponent(`Hi from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    await new Promise((r) => setTimeout(r, 400));
    reset();
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something together">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <p className="text-lg text-foreground/70">
            I'm actively looking for entry-level roles in AI, Software Development, Data Engineering and
            Embedded Systems. Drop a message — I reply within a day.
          </p>
          <div className="space-y-3">
            <a href={`mailto:${profile.email}`} className="glass flex items-center gap-3 rounded-2xl p-4 transition hover:glow-copper" data-magnetic>
              <IconMap.Mail className="h-5 w-5 text-primary" />
              <span className="text-sm">{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="glass flex items-center gap-3 rounded-2xl p-4 transition hover:glow-copper" data-magnetic>
              <IconMap.Phone className="h-5 w-5 text-primary" />
              <span className="text-sm">{profile.phone}</span>
            </a>
            <div className="glass flex items-center gap-3 rounded-2xl p-4">
              <IconMap.MapPin className="h-5 w-5 text-primary" />
              <span className="text-sm">{profile.location}</span>
            </div>
          </div>
        </div>

        <TiltCard className="p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-foreground/50">Name</label>
              <input
                {...register("name", { required: "Your name please" })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]"
                placeholder="Ada Lovelace"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-foreground/50">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]"
                placeholder="you@company.com"
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-foreground/50">Message</label>
              <textarea
                rows={5}
                {...register("message", { required: "Say something!", minLength: { value: 10, message: "A bit more please" } })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/[0.06]"
                placeholder="Tell me about the role or project…"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <Magnetic onClick={handleSubmit(onSubmit)}>
                {isSubmitting ? "Sending…" : "Send message"} <IconMap.ArrowRight className="h-4 w-4" />
              </Magnetic>
              {isSubmitSuccessful && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs text-emerald-400"
                >
                  Opening your mail client…
                </motion.span>
              )}
            </div>
          </form>
        </TiltCard>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- FOOTER */
function Footer() {
  return (
    <footer className="relative mx-auto mt-10 w-full max-w-6xl px-6 pb-10">
      <div className="glass flex flex-col items-start justify-between gap-4 rounded-3xl p-6 md:flex-row md:items-center">
        <div>
          <div className="font-display text-lg font-semibold text-gradient-copper">{profile.name}</div>
          <div className="text-xs text-foreground/50">
            © {new Date().getFullYear()} · Designed & built with care.
          </div>
        </div>
        <div className="flex items-center gap-4 text-foreground/60">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="transition hover:text-primary"><IconMap.Github className="h-5 w-5" /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-primary"><IconMap.Linkedin className="h-5 w-5" /></a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-primary"><IconMap.Mail className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
}
