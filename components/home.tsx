"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  claimSceneImages,
  claimScenes,
  extraServices,
  heroLines,
  insuranceTypes,
  origin,
  partners,
  process,
  products,
  spectrum,
  stats,
} from "@/lib/content";
import { Arrow, CountUp, EASE, Magnetic, Photo, Reveal, ScrubText, SectionHead, SplitWords, spotlight } from "./motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroLines.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="hero">
      <div className="hero-bg" aria-hidden>
        <motion.div
          className="hero-photo"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.15 }}
        >
          <motion.div className="photo-inner" style={{ y: imgY, scale: 1.12 }}>
            <Image src="/images/hero-tower.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" preload loading="eager" />
          </motion.div>
        </motion.div>
        <div className="aurora a" />
        <div className="aurora b" />
        <div className="grid-lines">
          {Array.from({ length: 6 }).map((_, k) => (
            <motion.span
              key={k}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.2 + k * 0.08 }}
            />
          ))}
        </div>
      </div>
      <motion.div className="wrap hero-content" style={{ y, scale, opacity: fade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: EASE }}
          style={{ marginBottom: 28 }}
        >
          IRDAI-licensed direct broker · Life & General
        </motion.p>
        <h1 className="display-xl">
          <SplitWords text="We keep you" immediate delay={0.35} />
          <br />
          <span className="italic brass">
            <SplitWords text="in business." immediate delay={0.6} />
          </span>
        </h1>
        <div className="hero-meta">
          <div>
            <div className="rotator" aria-live="polite">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  {heroLines[i]}
                </motion.span>
              </AnimatePresence>
            </div>
            <motion.p
              className="lead"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1.2 }}
              style={{ marginTop: 12 }}
            >
              A broker that adds value to clients, and does not just talk about price and claims.
            </motion.p>
          </div>
          <motion.div
            className="btn-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease: EASE }}
          >
            <Magnetic>
              <Link href="/quote" className="btn btn-solid">
                Get a quote <Arrow />
              </Link>
            </Magnetic>
            <Link href="/services" className="btn">
              Our services
            </Link>
          </motion.div>
        </div>
      </motion.div>
      <div className="wrap hero-foot">
        <div className="scroll-cue">
          <i /> Scroll
        </div>
        <span className="hero-foot-meta">Ahmedabad · Mumbai · Jaipur · Bhopal · Ranchi</span>
      </div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const all = [...items, ...items];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {all.map((t, k) => (
          <span key={k} className="marquee-item">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Origin() {
  return (
    <section className="section">
      <div className="wrap origin">
        <div className="origin-aside">
          <Reveal y={16}>
            <span className="eyebrow">Who we are</span>
          </Reveal>
          <Photo
            src="/images/origin-ahmedabad.jpg"
            alt="High-rise in Ahmedabad, Gujarat"
            sizes="(max-width: 1024px) 100vw, 30vw"
            className="origin-photo"
          >
            <figcaption className="cap">Head office · Ahmedabad</figcaption>
          </Photo>
        </div>
        <div className="origin-main">
          <ScrubText text={origin} />
          <Reveal delay={0.1} className="origin-cta">
            <Link href="/about" className="btn">
              Meet the path finders <Arrow />
            </Link>
            <span className="muted">Est. 2016 · IRDAI Reg. No. 608</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Pinned horizontal scroll through the lines Westford actually insures (old site product list). */
export function Spectrum() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Measure exactly how far the track must travel so the last card lands on the right margin.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el || !el.lastElementChild) return;
      const last = el.lastElementChild as HTMLElement;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      dist.current = Math.max(0, last.offsetLeft + last.offsetWidth + pad - window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, (v) => -v * dist.current);
  return (
    <section ref={ref} className="hscroll" style={{ height: `${spectrum.length * 50}vh` }}>
      <div className="hscroll-sticky">
        <div className="wrap hscroll-head">
          <div>
            <span className="eyebrow">What we insure</span>
            <h2 className="display-m" style={{ marginTop: 20 }}>
              From <span className="italic">two-wheelers</span> to <span className="italic brass">construction projects.</span>
            </h2>
          </div>
        </div>
        <motion.div ref={track} className="hscroll-track" style={{ x }}>
          {spectrum.map((s, k) => (
            <article key={s.name} className={`spec-card ${k === spectrum.length - 1 ? "last" : ""}`}>
              <Image src={s.img} alt={s.alt} fill sizes="(max-width: 640px) 80vw, 34vw" />
              <span className="num">
                {String(k + 1).padStart(2, "0")} / {String(spectrum.length).padStart(2, "0")}
              </span>
              <span className="name">{s.name}</span>
            </article>
          ))}
        </motion.div>
        <div className="wrap">
          <div className="progress">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsuranceTypes() {
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead
          eyebrow="Services we provide"
          title="Types of insurance"
          lead="Four lines of cover, one technical broker behind every policy."
        />
        <div className="grid-4">
          {insuranceTypes.map((t, k) => (
            <Reveal key={t.title} delay={k * 0.08} className="cell">
              <article className="spot type-card" onMouseMove={spotlight}>
                <div className="type-top">
                  <span className="idx">{String(k + 1).padStart(2, "0")}</span>
                  <span className="k">{t.kicker}</span>
                </div>
                <Photo src={t.img} alt={t.alt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="type-photo" parallax={false} />
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClaimStory() {
  return (
    <section className="section">
      <div className="wrap story">
        <div className="story-sticky">
          <span className="eyebrow">Claim consultancy</span>
          <h2 className="display-m" style={{ margin: "24px 0 32px" }}>
            Visualise a couple of scenarios.
          </h2>
          <motion.span
            className="asterisk"
            initial={{ rotate: -90, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: EASE }}
            aria-hidden
          >
            *
          </motion.span>
          <p className="muted" style={{ maxWidth: "36ch" }}>
            Policy wordings are still legal and archaic, and there is always the omnipresent asterisk.
          </p>
        </div>
        <div>
          {claimScenes.map((s, k) => (
            <Reveal key={k} className="scene">
              <span className="n">Scene {String(k + 1).padStart(2, "0")}</span>
              <Photo
                src={claimSceneImages[k].img}
                alt={claimSceneImages[k].alt}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="scene-photo"
              />
              <p>{s}</p>
            </Reveal>
          ))}
          <Reveal className="scene">
            <span className="n">In both cases</span>
            <p>
              It is not your fault. <span className="brass italic">This is where Westford comes in.</span> Engineers, CAs, lawyers and
              doctors on our rolls, handling your claim so you get what is due to you.
            </p>
            <div style={{ marginTop: 36 }}>
              <Link href="/services#claim-consultancy" className="btn">
                How we handle claims <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="stats">
          {stats.map((s, k) => (
            <Reveal key={s.label} delay={k * 0.08} className="stat">
              <div className="v">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <p className="l">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-bleed photograph with a parallax drift and an editorial line set over it. */
export function ImageBand({
  src,
  alt,
  quote,
  cite,
}: {
  src: string;
  alt: string;
  quote: string;
  cite?: string;
}) {
  return (
    <section className="band">
      <Photo src={src} alt={alt} sizes="100vw" className="band-photo" />
      <div className="wrap band-content">
        <Reveal>
          <span className="eyebrow">{cite ?? "Westford"}</span>
          <blockquote className="display-m band-quote">{quote}</blockquote>
        </Reveal>
      </div>
    </section>
  );
}

export function ClaimBand() {
  const quote = extraServices[0].body.replace(/[“”]/g, "");
  return <ImageBand src="/images/band-signature.jpg" alt="Hand signing a document with a fountain pen" quote={quote} cite="Our claim support system" />;
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow="Our process" title="How Westford works." lead="Three steps from details to a policy in your inbox." />
        <div ref={ref} className="steps">
          <div className="steps-line">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
          {process.map((p, k) => (
            <Reveal key={p.title} delay={k * 0.12} className="step">
              <div className="dot">{k + 1}</div>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Products() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="Fast and easy quotations"
          title="Start with a quote."
          size="m"
          lead="Quotes from top-rated insurers, compared for you."
        />
        <div className="products">
          {products.map((p, k) => (
            <Reveal key={p.title} delay={(k % 3) * 0.08} y={20} className="product-cell">
              <Link href={p.href} className="product">
                <span className="t">{p.title}</span>
                <span className="c">
                  {p.code} <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="partners">
      <div className="wrap partners-head">
        <span className="eyebrow">Our insurance partners</span>
        <span className="muted">25 insurers, compared on your behalf</span>
      </div>
      <Marquee items={[...partners, "+ more"]} />
    </section>
  );
}
