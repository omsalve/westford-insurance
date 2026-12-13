import type { Metadata } from "next";
import Link from "next/link";
import { Accordion, PageHero, Team } from "@/components/blocks";
import { Arrow, Reveal, ScrubText, SectionHead, SplitWords } from "@/components/motion";
import { company, focusAreas, origin, pillars } from "@/lib/content";
import { ImageBand, Partners } from "@/components/home";

export const metadata: Metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Westford" title="A broker that adds" accent="value, not noise." lead={company.oneLiner} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap story-intro">
          <Reveal y={16}>
            <span className="eyebrow">Our story</span>
          </Reveal>
          <ScrubText text={origin} />
        </div>
      </section>
      <ImageBand
        src="/images/about-band.jpg"
        alt="City towers lit up at night"
        quote="Technical competence. Expertise in claim handling. A focus on risk management."
        cite="Our domain"
      />
      <section className="section light">
        <div className="wrap">
          <SectionHead eyebrow="What drives us" title="Mission, vision, domain." size="m" />
          <div className="grid-3">
            {pillars.map((p, k) => (
              <Reveal key={p.title} delay={k * 0.1} className="cell">
                <article className="spot" style={{ minHeight: 340 }}>
                  <span className="idx">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section light" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead
            eyebrow="Our speciality"
            title="Our areas of focus."
            lead="Insurance companies have armies of lawyers to help them deny, delay and undervalue claims. We are on your side of the table."
          />
          <Accordion items={focusAreas} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Our team"
            title="Meet our path finders."
            lead="Hover a card to read more. Engineers, CAs, doctors and decades of insurance experience."
          />
          <Team />
        </div>
      </section>
      <Partners />
      <section className="section">
        <div className="wrap cta-center">
          <SplitWords as="h2" className="display-m" text="Our friendly team is here to help." />
          <Reveal>
            <p className="lead">Request a call back and a member of our team will be in touch at a time convenient for you.</p>
            <Link href="/contact" className="btn btn-solid">
              Contact us <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
