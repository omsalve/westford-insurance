"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { company, nav } from "@/lib/content";
import { Arrow, EASE, Magnetic, SplitWords } from "./motion";
import { Logo, RING, WING, WORD, BRAND } from "./logo";

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""} ${hidden && !open ? "hidden" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="logo" aria-label="Westford home">
            <Logo className="logo-svg" title="Westford" />
            <span className="logo-sub">Insurance Brokers<br />& Risk Managers</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className={`link-u ${path === n.href ? "active" : ""}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <Magnetic>
              <Link href="/quote" className="btn btn-solid">
                Get a quote <Arrow />
              </Link>
            </Magnetic>
            <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen((o) => !o)} aria-label="Menu">
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {[...nav, { label: "Get a quote", href: "/quote" }].map((n, i) => (
              <motion.div
                key={n.href}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: EASE }}
              >
                <Link href={n.href}>{n.label}</Link>
              </motion.div>
            ))}
            <Logo className="mobile-logo" />
            <p className="muted" style={{ marginTop: 24 }}>
              {company.phone} · {company.email}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <SplitWords as="h2" className="display-l" text="Let's keep you in business." />
          <Magnetic>
            <Link href="/contact" className="btn btn-solid">
              Request a call back <Arrow />
            </Link>
          </Magnetic>
        </div>
        <div className="footer-cols">
          <div>
            <h5>About</h5>
            <p className="muted" style={{ maxWidth: "38ch" }}>{company.oneLiner}</p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-u">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Get in touch</h5>
            <ul>
              <li><a className="link-u" href={company.phoneHref}>{company.phone}</a></li>
              <li><a className="link-u" href={`mailto:${company.email}`}>{company.email}</a></li>
              <li className="muted">A-607, Mondeal Heights, S G Highway, Ahmedabad 380015</li>
              <li><a className="link-u" href={company.instagram} target="_blank" rel="noreferrer">Instagram</a> · <a className="link-u" href={company.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h5>Regulatory</h5>
            <ul className="muted">
              <li>IRDAI Licence: {company.irdaLicense}</li>
              <li>Registration No: {company.registrationNo}</li>
              <li>CIN: {company.cin}</li>
              <li>GSTN: {company.gstn}</li>
            </ul>
          </div>
        </div>
        <motion.div
          className="footer-mark"
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
          aria-hidden
        >
          <svg viewBox="94 26 216 34" aria-hidden>
            <path d={WORD} />
          </svg>
        </motion.div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {company.legal}</span>
          <span>Insurance is the subject matter of solicitation.</span>
          <Link href="/privacy" className="link-u">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

/** One-time intro curtain per browser session. */
export function Intro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("wf-intro");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    // Mark as seen only when the hide actually runs: Strict Mode re-runs effects,
    // and marking early made the second run bail out with no hide timer.
    const t = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("wf-intro", "1");
      } catch {}
    }, 2300);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <svg className="intro-logo" viewBox="17 14 293 64" aria-label="Westford" role="img">
            <motion.path
              d={RING}
              fill="currentColor"
              initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              style={{ transformOrigin: "54px 46px", transformBox: "view-box" }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
            />
            <motion.path
              d={WING}
              fill={BRAND.orange}
              fillRule="evenodd"
              initial={{ opacity: 0, x: -14, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            />
            <motion.path
              d={WORD}
              fill="currentColor"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
            />
          </svg>
          <motion.p
            className="eyebrow"
            style={{ position: "absolute", bottom: 72, left: "var(--pad)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Insurance Brokers & Risk Managers
          </motion.p>
          <div className="intro-bar">
            <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.9, ease: EASE }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
