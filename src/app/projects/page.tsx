import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ImageBreakSection } from "@/components/ImageBreakSection";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Portfolio & Concept Studies",
  description:
    "Explore architectural and interior design concept studies by DOMUS ARCHITECTS across residential living spaces, bedrooms, kitchens, and commercial interiors.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#F5F3EE] pt-20 pb-10 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                PORTFOLIO ARCHIVE &middot; CONCEPT STUDIES
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-editorial mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extralight uppercase leading-[1.15] tracking-[0.12em] sm:tracking-[0.16em] text-[#292A27]">
                Curated Spatial{" "}
                <span className="text-[#77736B]">Explorations.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#77736B]">
                Every study below is presented as an illustrative architectural
                and interior concept demonstration reflecting DOMUS
                ARCHITECTS&apos; aesthetic, material palette, and spatial
                discipline.
              </p>
            </Reveal>
          </div>
        </section>

        <ProjectsSection showViewAllCta={false} />
        <ImageBreakSection />
      </main>
      <Footer />
    </>
  );
}
