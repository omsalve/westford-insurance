import type { Metadata } from "next";
import { CallbackForm, PageHero } from "@/components/blocks";
import { Photo, Reveal, SectionHead } from "@/components/motion";
import { company, offices } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Need help with" accent="something?" lead="Request a call back, then sit back and relax." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="contact-aside">
            <Reveal>
              <span className="eyebrow">Talk to us</span>
              <p className="display-s contact-line" style={{ marginTop: 24 }}>
                <a className="link-u" href={company.phoneHref}>{company.phone}</a>
              </p>
              <p className="display-s contact-line">
                <a className="link-u" href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </Reveal>
            <Photo src="/images/contact-office.jpg" alt="Desk lamp glowing in a quiet office" sizes="(max-width: 1024px) 100vw, 40vw" className="contact-photo">
              <figcaption className="cap">We call back at a time that suits you</figcaption>
            </Photo>
          </div>
          <Reveal delay={0.1} className="form-panel">
            <CallbackForm />
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="Our offices" title="Six offices, one team." size="m" />
          <div className="offices">
            {offices.map((o, k) => (
              <Reveal key={o.label + o.city} delay={(k % 3) * 0.08} y={24} className="cell">
                <div className="office">
                  <div className="c">{o.city}</div>
                  <div className="lb">{o.label}</div>
                  {o.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          {/* TODO: embed the client's Google My Maps "Westford Offices" map here */}
        </div>
      </section>
    </>
  );
}
