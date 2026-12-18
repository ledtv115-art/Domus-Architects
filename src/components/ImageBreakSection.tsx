"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ParallaxFrame, Reveal } from "@/components/MotionPrimitives";
import { mediaAssets } from "@/data/studio";

export function ImageBreakSection() {
  return (
    <section className="relative flex min-h-[68vh] sm:min-h-[75vh] w-full items-center justify-center overflow-hidden bg-[#292A27] text-[#FAF9F6]">
      <ParallaxFrame className="absolute inset-0 h-full w-full">
        <div className="relative h-full w-full">
          <Image
            src={mediaAssets.editorialBreak}
            alt="Contemporary architectural pavilion illuminated softly at twilight over a tranquil water court"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </ParallaxFrame>

      {/* Dark Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#292A27]/60"
      />

      {/* Centered Editorial Statement */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center py-20">
        <Reveal>
          <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.3em] text-[#D8D0C4]">
            COMMISSION &amp; COLLABORATION
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-editorial mt-5 text-3xl sm:text-5xl md:text-6xl font-extralight uppercase leading-[1.16] tracking-[0.14em] sm:tracking-[0.18em] text-[#FAF9F6]">
            Every Space Has a Story.
            <br />
            <span className="text-[#E8E2D7]">Let&apos;s Create Yours.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 bg-[#FAF9F6] px-8 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#292A27] transition-all duration-300 hover:bg-[#B6A48D] hover:text-[#FAF9F6]"
            >
              <span>START YOUR PROJECT</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
