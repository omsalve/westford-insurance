import { ClaimBand, ClaimStory, Hero, InsuranceTypes, Marquee, Origin, Partners, Process, Products, Spectrum, Stats } from "@/components/home";
import { heroLines } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={heroLines} />
      <Origin />
      <Spectrum />
      <InsuranceTypes />
      <ClaimStory />
      <Stats />
      <ClaimBand />
      <Process />
      <Products />
      <Partners />
    </>
  );
}
