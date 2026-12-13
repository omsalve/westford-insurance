"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import Lenis from "lenis";
import Image from "next/image";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Lenis smooth scrolling for the whole site. */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [reduce]);
  return null;
}

/** Words rise out of a mask, staggered. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  as: Tag = "span",
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const show = immediate || inView;
  const words = text.split(" ");
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="mask" aria-hidden>
          <motion.span
            initial={{ y: "110%", rotate: 3 }}
            animate={show ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade-up reveal on scroll. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A horizontal rule that draws itself in. */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      style={{ height: 1, background: "currentColor", opacity: 0.15, transformOrigin: "left" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: EASE, delay }}
    />
  );
}

function ScrubWord({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className="w" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

/** Text that lights up word by word as you scroll through it. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`scrub ${className ?? ""}`}>
      {words.map((w, i) => {
        const start = i / words.length;
        return <ScrubWord key={i} word={w} progress={scrollYProgress} range={[start, start + 1 / words.length]} />;
      })}
    </p>
  );
}

/** Number that counts up when it scrolls into view. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/** Tracks the cursor so CSS can paint a soft spotlight (uses --mx / --my). */
export function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Element that pulls gently toward the cursor. */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      ref={ref}
      style={{ display: "inline-block" }}
      animate={{ x: p.x, y: p.y }}
      transition={{ type: "spring", stiffness: 180, damping: 18, mass: 0.4 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setP({ x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength });
      }}
      onMouseLeave={() => setP({ x: 0, y: 0 })}
    >
      {children}
    </motion.div>
  );
}

export const Arrow = () => (
  <svg className="arrow" width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
    <path d="M1 6h14M10 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

/** Photograph that unmasks on scroll and drifts with a slow parallax. Size it with CSS (aspect-ratio or absolute fill). */
export function Photo({
  src,
  alt,
  sizes = "100vw",
  className,
  style,
  parallax = true,
  reveal = true,
  preload = false,
  children,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  parallax?: boolean;
  reveal?: boolean;
  preload?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const move = parallax && !reduce;
  return (
    <motion.figure
      ref={ref}
      className={`photo ${className ?? ""}`}
      style={style}
      initial={reveal && !reduce ? { clipPath: "inset(14% 8% 14% 8%)" } : false}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.5, ease: EASE }}
    >
      <motion.div className="photo-inner" style={move ? { y, scale: 1.14 } : undefined}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} loading={preload ? "eager" : undefined} />
      </motion.div>
      {children}
    </motion.figure>
  );
}

/** Standard section header: eyebrow + heading on the left, optional lead aligned to the baseline on the right. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  size = "l",
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  size?: "l" | "m";
  className?: string;
}) {
  return (
    <div className={`head ${className ?? ""}`}>
      <div className="head-main">
        <Reveal y={16}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <SplitWords as="h2" className={size === "l" ? "display-l" : "display-m"} text={title} />
      </div>
      {lead && (
        <Reveal delay={0.15} className="head-lead">
          <p className="lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
