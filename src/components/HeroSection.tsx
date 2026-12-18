"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { mediaAssets } from "@/data/studio";
import { siteConfig } from "@/config/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#292A27] text-[#FAF9F6]"
    >
      {/* Background Architectural Photograph */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src={mediaAssets.heroLiving}
          alt="Contemporary luxury living room with warm travertine stone, sculptural boucle seating, and soft natural daylight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Controlled Architectural Scrim for Editorial Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#292A27]/85 via-[#292A27]/40 to-[#292A27]/45"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16 pt-32 pb-10 sm:pb-14">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="font-editorial text-xs sm:text-sm font-light tracking-[0.26em] uppercase text-[#E8E2D7]"
          >
            Interior Architecture &amp; Design
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
            className="font-editorial mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extralight uppercase leading-[1.16] tracking-[0.14em] sm:tracking-[0.18em] text-[#FAF9F6]"
          >
            Designing Spaces.
            <br />
            <span className="text-[#E8E2D7]">Creating Experiences.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#FAF9F6]/85"
          >
            We transform ideas into thoughtfully designed spaces where
            architecture, aesthetics and everyday living come together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2.5 bg-[#FAF9F6] px-7 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#292A27] transition-all duration-300 hover:bg-[#B6A48D] hover:text-[#FAF9F6]"
            >
              <span>Explore Our Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/#about"
              className="inline-flex items-center gap-2 border border-[#FAF9F6]/45 px-7 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-300 hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10"
            >
              <span>Discover Our Studio</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Architectural Metadata Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-14 sm:mt-20 flex items-center justify-between border-t border-[#FAF9F6]/20 pt-5"
        >
          <span className="font-ui-label text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#D8D0C4]">
            {siteConfig.locationShort}
          </span>

          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-ui-label text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#D8D0C4] hover:text-[#FAF9F6] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
