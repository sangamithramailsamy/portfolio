import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Code2,
  Trophy,
  GraduationCap,
  Award,
  Briefcase,
  Sparkles,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { profile } from "@/data/portfolio";

/* ---------- Typewriter ---------- */
export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const speed = deleting ? 40 : 90;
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
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);
  return <span className="caret text-gradient-copper">{text}</span>;
}

/* ---------- Magnetic Button ---------- */
export function Magnetic({
  children,
  href,
  onClick,
  variant = "primary",
  download,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
  download?: boolean;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all magnetic";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground glow-copper hover:brightness-110"
      : variant === "outline"
      ? "border border-primary/50 text-foreground hover:bg-primary/10"
      : "text-foreground/80 hover:text-foreground";
  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25 });
  };
  const reset = () => setPos({ x: 0, y: 0 });
  const style = { transform: `translate(${pos.x}px, ${pos.y}px)` };
  const Cmp: any = href ? "a" : "button";
  return (
    <Cmp
      href={href}
      onClick={onClick}
      download={download}
      data-magnetic
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={`${base} ${styles}`}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </Cmp>
  );
}

/* ---------- Section wrapper ---------- */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32 ${className}`}>
      {(eyebrow || title) && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          {eyebrow && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3 w-3" />
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="text-4xl font-semibold md:text-5xl">
              {title.split(" ").map((w, i) =>
                i === title.split(" ").length - 1 ? (
                  <span key={i} className="text-gradient-copper"> {w}</span>
                ) : (
                  <span key={i}> {w}</span>
                )
              )}
            </h2>
          )}
        </motion.div>
      )}
      {children}
    </section>
  );
}

/* ---------- 3D Tilt Card ---------- */
export function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [t, setT] = useState({ rx: 0, ry: 0 });
  const reduced = useReducedMotion();
  return (
    <div
      onMouseMove={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setT({ rx: py * -8, ry: px * 10 });
      }}
      onMouseLeave={() => setT({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
        transition: "transform .35s cubic-bezier(.22,1,.36,1)",
      }}
      className={`glass rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const items = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide">
          <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--copper)]" />
          <span className="text-gradient-copper">SM.</span>
        </a>
        <nav className={`glass rounded-full px-2 py-2 transition-all ${scrolled ? "scale-100" : "scale-100"}`}>
          <ul className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-foreground/70 transition hover:bg-primary/10 hover:text-foreground"
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="px-3 py-1.5 text-xs font-medium text-foreground/70 md:hidden">Menu</span>
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="hidden rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-foreground/90 transition hover:bg-primary/10 sm:inline-flex"
        >
          Say hello
        </a>
      </div>
    </header>
  );
}

/* ---------- Small building blocks ---------- */
export const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-medium text-primary/90">
    {children}
  </span>
);

export const IconMap = {
  Mail, Phone, MapPin, Github, Linkedin, Code2, Trophy, GraduationCap, Award, Briefcase,
  ArrowRight, Download, ExternalLink, ChevronDown,
};
