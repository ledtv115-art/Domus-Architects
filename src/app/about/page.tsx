import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProcessSection } from "@/components/ProcessSection";
import { Reveal, ImageReveal } from "@/components/MotionPrimitives";
import { mediaAssets } from "@/data/studio";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Discover DOMUS ARCHITECTS — an interior architecture and design studio in Model Town, Ludhiana, Punjab dedicated to timeless spaces and thoughtful detail.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Editorial Page Header */}
        <section className="bg-[#F5F3EE] py-20 sm:py-28 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                THE STUDIO &middot; LUDHIANA, PUNJAB
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-editorial mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extralight uppercase leading-[1.15] tracking-[0.12em] sm:tracking-[0.16em] text-[#292A27]">
                Beyond Interiors.{" "}
                <span className="text-[#77736B]">Into Architecture.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.8] text-[#77736B]">
                At DOMUS ARCHITECTS, we believe every space has a story waiting
                to be told. Through thoughtful planning, refined aesthetics and
                attention to detail, we create environments that balance
                functionality, comfort and timeless design.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Studio Narrative & Visual */}
        <section className="bg-[#FAF9F6] py-20 sm:py-28 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <ImageReveal className="relative aspect-[3/4] w-full bg-[#D8D0C4]">
                  <Image
                    src={mediaAssets.studioAbout}
                    alt="DOMUS ARCHITECTS studio aesthetic — limestone console, limewash wall, and fluted walnut"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </ImageReveal>
              </div>

              <div className="lg:col-span-6 lg:pl-8 space-y-8">
                <Reveal>
                  <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                    ARCHITECTURAL PRACTICE
                  </p>
                  <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.12] text-[#292A27]">
                    Architecture is not just about spaces. It&apos;s about how
                    you experience them.
                  </h2>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="space-y-5 text-base leading-[1.85] text-[#77736B]">
                    <p>
                      Based in Model Town, Ludhiana, DOMUS ARCHITECTS approaches
                      each residential and commercial commission as an integrated
                      architectural dialogue—connecting structure, daylight,
                      proportion, and tactile materiality.
                    </p>
                    <p>
                      Rather than applying transient decoration, our studio
                      focuses on quiet spatial clarity: natural travertine and
                      limestone, warm timber millwork, breathable plaster
                      surfaces, and considered circulation that ages with
                      grace.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="border-t border-[#292A27]/12 pt-6 space-y-2">
                    <p className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#B6A48D]">
                      Studio Address
                    </p>
                    <p className="text-sm text-[#292A27]">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.24}>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 bg-[#292A27] px-8 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF9F6] transition-colors hover:bg-[#B6A48D]"
                  >
                    <span>Schedule a Consultation</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <PhilosophySection />
        <ProcessSection />
      </main>
      <Footer />
    </>
  );
}
