"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { mediaAssets } from "@/data/studio";

const studioPillars = [
  { code: "01", label: "Spatial Clarity" },
  { code: "02", label: "Material Honesty" },
  { code: "03", label: "Bespoke Craft" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#FAF9F6] py-24 sm:py-32 lg:py-40 border-b border-[#292A27]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Architectural Image */}
          <div className="lg:col-span-6">
            <ImageReveal className="relative aspect-[3/4] w-full bg-[#D8D0C4]">
              <Image
                src={mediaAssets.studioAbout}
                alt="Serene architectural foyer featuring monolithic limestone console, fluted walnut joinery, and natural light"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ImageReveal>
            <div className="mt-4 flex items-center justify-between border-t border-[#292A27]/12 pt-3">
              <span className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#77736B]">
                01 / Spatial Study
              </span>
              <span className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#77736B]">
                Proportion &amp; Daylight
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-8">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                THE STUDIO
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="font-editorial mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] font-extralight leading-[1.2] tracking-[0.04em] text-[#292A27]">
                Architecture is not just about spaces. It&apos;s about how you
                experience them.
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-7 text-base sm:text-lg leading-[1.8] text-[#77736B]">
                At DOMUS ARCHITECTS, we believe every space has a story waiting
                to be told. Through thoughtful planning, refined aesthetics and
                attention to detail, we create environments that balance
                functionality, comfort and timeless design.
              </p>
            </Reveal>

            {/* Numbered Decorative Details */}
            <Reveal delay={0.25}>
              <div className="mt-12 grid grid-cols-3 gap-4 border-y border-[#292A27]/12 py-6">
                {studioPillars.map((pillar) => (
                  <div key={pillar.code}>
                    <span className="font-editorial block text-2xl sm:text-3xl font-light text-[#B6A48D]">
                      {pillar.code}
                    </span>
                    <span className="font-ui-label mt-1.5 block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#292A27]">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <Link
                  href="/#philosophy"
                  className="group inline-flex items-center gap-2.5 font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#292A27] border-b border-[#292A27]/40 pb-1.5 transition-colors hover:border-[#B6A48D] hover:text-[#77736B]"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/about"
                  className="font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#77736B] hover:text-[#292A27] transition-colors"
                >
                  Read Studio Profile
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
