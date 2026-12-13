import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { Reveal } from "@/components/motion";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "IRDAI Licence" };

export default function Licence() {
  const rows = [
    ["Issued by", "IRDAI"],
    ["Registration No.", company.registrationNo],
    ["Licence No.", company.irdaLicense],
    ["Category", company.licenseCategory],
    ["CIN", company.cin],
    ["GSTN", company.gstn],
    ...(company.licenseValidity ? [["Valid till", company.licenseValidity]] : []),
  ];
  return (
    <>
      <PageHero eyebrow="Regulatory" title="Licensed." accent="Accountable." lead="Westford is licensed by the Insurance Regulatory and Development Authority of India as a Direct Broker for Life & General insurance." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="cert">
              <svg className="seal" viewBox="0 0 120 120" aria-hidden>
                <defs><path id="c" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
                <circle cx="60" cy="60" r="58" fill="none" stroke="var(--brass)" strokeWidth="1" />
                <text fill="var(--brass)" fontSize="9.5" letterSpacing="3.2"><textPath href="#c">IRDAI · DIRECT BROKER · LIFE & GENERAL ·</textPath></text>
                <text x="60" y="68" textAnchor="middle" fill="var(--ivory)" fontFamily="var(--serif)" fontSize="24">608</text>
              </svg>
              <span className="eyebrow">Certificate of registration</span>
              <h2 className="display-m cert-title">{company.legal}</h2>
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
