"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Arrow, EASE, Reveal, SplitWords } from "./motion";
import { products, team } from "@/lib/content";

export function PageHero({ eyebrow, title, accent, lead }: { eyebrow: string; title: string; accent?: string; lead?: string }) {
  return (
    <section className="page-hero">
      <div className="hero-bg" aria-hidden style={{ position: "absolute", inset: 0 }}>
        <div className="aurora a" style={{ opacity: 0.22 }} />
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
          {eyebrow}
        </motion.span>
        <h1 className="display-xl" style={{ marginTop: 28 }}>
          <SplitWords text={title} immediate delay={0.3} />
          {accent && (
            <>
              <br />
              <span className="italic brass">
                <SplitWords text={accent} immediate delay={0.55} />
              </span>
            </>
          )}
        </h1>
        {lead && (
          <motion.p
            className="lead"
            style={{ marginTop: 40 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: EASE }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  );
}

type AccItem = { title: string; body: string; img?: string; alt?: string };

export function Accordion({ items }: { items: AccItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(0);
  const withImages = items.some((i) => i.img);
  const rows = (
    <div className="rows">
      {items.map((it, k) => {
        const isOpen = open === k;
        return (
          <Reveal key={it.title} delay={k * 0.05} y={20} className={`row ${isOpen ? "open" : ""}`}>
            <button
              className="row-head"
              onClick={() => {
                setOpen(isOpen ? null : k);
                if (!isOpen) setShown(k);
              }}
              aria-expanded={isOpen}
            >
              <span className="i">{String(k + 1).padStart(2, "0")}</span>
              <span className="t">{it.title}</span>
              <span className="plus" aria-hidden />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="row-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <p>{it.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </div>
  );
  if (!withImages) return rows;
  const cur = items[shown];
  return (
    <div className="acc-split">
      <div className="acc-media">
        <Reveal className="acc-frame">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={cur.img}
              className="acc-img"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              {cur.img && <Image src={cur.img} alt={cur.alt ?? ""} fill sizes="(max-width: 1024px) 100vw, 38vw" />}
            </motion.div>
          </AnimatePresence>
          <span className="cap">
            {String(shown + 1).padStart(2, "0")} · {cur.title}
          </span>
        </Reveal>
      </div>
      {rows}
    </div>
  );
}

export function Team() {
  return (
    <div className="team">
      {team.map((m, k) => (
        <Reveal key={m.name} delay={(k % 4) * 0.08} y={30}>
          <article className="member" tabIndex={0} style={{ height: "100%" }}>
            {/* TODO: replace the monogram with the team member's headshot. */}
            <div className="portrait" aria-hidden>
              <span className="mono">
                {m.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="portrait-tag">Portrait to come</span>
            </div>
            <div>
              <h4>{m.name}</h4>
              <p className="r">{m.role}</p>
            </div>
            <div className="bio">
              <strong>{m.name}</strong>
              {m.bio}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function Sent({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
      <p className="display-s">{text}</p>
      <p className="muted" style={{ marginTop: 12 }}>A member of our team will be in touch at a time convenient for you.</p>
    </motion.div>
  );
}

// TODO: wire both forms to the client's lead endpoint / CRM (the old site posts to Enirmaan's lead pages).
export function CallbackForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <Sent text="Thank you. Sit back and relax." />;
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field"><label htmlFor="n">Name</label><input id="n" required /></div>
      <div className="field"><label htmlFor="p">Phone</label><input id="p" type="tel" required /></div>
      <div className="field full"><label htmlFor="e">Email</label><input id="e" type="email" /></div>
      <div className="field full"><label htmlFor="m">How can we help?</label><textarea id="m" /></div>
      <div className="field full">
        <button className="btn btn-solid" type="submit" style={{ width: "fit-content" }}>
          Request a call back <Arrow />
        </button>
      </div>
    </form>
  );
}

const typeMap: Record<string, string> = { car: "Car Insurance", bike: "Bike Insurance", health: "Health Insurance", gcv: "Goods Carrier", pcv: "Passenger Carrier", term: "Term Life" };

function QuoteInner() {
  const params = useSearchParams();
  const [type, setType] = useState(typeMap[params.get("type") ?? ""] ?? "Car Insurance");
  const [sent, setSent] = useState(false);
  if (sent) return <Sent text={`Your ${type.toLowerCase()} quote request is in.`} />;
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field full">
        <label>What would you like to insure?</label>
        <div className="chips" role="radiogroup">
          {products.map((p) => (
            <button
              type="button"
              key={p.title}
              role="radio"
              aria-checked={type === p.title}
              className={`chip ${type === p.title ? "on" : ""}`}
              onClick={() => setType(p.title)}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>
      <div className="field"><label htmlFor="qn">Full name</label><input id="qn" required /></div>
      <div className="field"><label htmlFor="qp">Mobile</label><input id="qp" type="tel" required /></div>
      <div className="field"><label htmlFor="qe">Email</label><input id="qe" type="email" /></div>
      <div className="field"><label htmlFor="qc">City</label><input id="qc" /></div>
      <div className="field full">
        <button className="btn btn-solid" type="submit" style={{ width: "fit-content" }}>
          Get my quotes <Arrow />
        </button>
      </div>
    </form>
  );
}

export function QuoteForm() {
  return (
    <Suspense>
      <QuoteInner />
    </Suspense>
  );
}
