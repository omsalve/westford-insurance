import type { Metadata } from "next";
import { PageHero, QuoteForm } from "@/components/blocks";
import { Reveal } from "@/components/motion";
import { process } from "@/lib/content";

export const metadata: Metadata = { title: "Get a Quote" };

export default function Quote() {
  return (
    <>
      <PageHero eyebrow="Fast and easy quotations" title="Get a quote" accent="in minutes." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split-wide">
          <Reveal className="form-panel"><QuoteForm /></Reveal>
          <div>
            {process.map((p, k) => (
              <Reveal key={p.title} delay={k * 0.1} className="scene scene-compact">
                <span className="n">Step {k + 1}</span>
                <p>{p.title}</p>
                <p className="scene-sub">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
