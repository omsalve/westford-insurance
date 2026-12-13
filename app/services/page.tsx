import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { Photo, Reveal, SectionHead, SplitWords } from "@/components/motion";
import { claimScenes, extraServices, services } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Cutting-edge service,"
        accent="state-of-the-art care."
        lead="We at Westford strive to offer quality services of various kinds to our customers. Some of the most prominent are detailed below."
      />
      {services.map((s, k) => (
        <section key={s.id} id={s.id} className={`section ${k % 2 ? "light" : ""}`}>
          <div className={`wrap split svc ${k % 2 ? "svc-flip" : ""}`}>
            <div className="svc-aside">
              <Reveal y={16}>
                <span className="eyebrow">
                  {String(k + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                </span>
              </Reveal>
              <SplitWords as="h2" className="display-m" text={s.title} />
              <Photo src={s.img} alt={s.alt} sizes="(max-width: 1024px) 100vw, 40vw" className="svc-photo" />
            </div>
            <div className="svc-main">
              <Reveal>
                <p className="display-s">{s.lead}</p>
              </Reveal>
              {s.id === "claim-consultancy" && (
                <div style={{ marginTop: 40 }}>
                  {claimScenes.map((c, i) => (
                    <Reveal key={i} className="scene scene-compact" delay={0.05}>
                      <span className="n">Scene {String(i + 1).padStart(2, "0")}</span>
                      <p>{c}</p>
                    </Reveal>
                  ))}
                </div>
              )}
              <Reveal delay={0.1}>
                <p className="lead" style={{ marginTop: 28, maxWidth: "60ch" }}>
                  {s.body}
                </p>
              </Reveal>
              {s.points.length > 0 && (
                <Reveal delay={0.15}>
                  <div className="chips" style={{ marginTop: 32 }}>
                    {s.points.map((p) => (
                      <span key={p} className="chip">
                        {p}
                      </span>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      ))}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="And beyond the policy" title="More than a policy." size="m" />
          <div className="grid-3 dark">
            {extraServices.map((e, k) => (
              <Reveal key={e.title} delay={k * 0.1} className="cell">
                <article className="spot" style={{ minHeight: 340 }}>
                  <span className="idx">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
