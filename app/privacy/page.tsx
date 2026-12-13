import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {/* TODO: paste the client's approved privacy policy text here. */}
          <p className="lead">Privacy policy content to be supplied by Westford.</p>
        </div>
      </section>
    </>
  );
}
