"use client";

import { Compass, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { philosophyPrinciples } from "@/data/studio";

const iconMap = {
  compass: Compass,
  layers: Layers,
  sparkles: Sparkles,
};

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-[#292A27] py-24 sm:py-32 lg:py-40 text-[#FAF9F6]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end pb-16 border-b border-[#FAF9F6]/12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                DESIGN PHILOSOPHY
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-5 text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-extralight uppercase leading-[1.15] tracking-[0.1em] sm:tracking-[0.14em] text-[#FAF9F6]">
                Less, But{" "}
                <span className="text-[#D8D0C4]">More Meaningful.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg leading-[1.8] text-[#D8D0C4]">
                We believe great design is found in the balance between form,
                function, material and emotion.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Three Design Principles */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {philosophyPrinciples.map((principle, index) => {
            const Icon = iconMap[principle.iconName];
            return (
              <Reveal key={principle.number} delay={index * 0.08}>
                <div className="flex flex-col justify-between border-t border-[#FAF9F6]/15 pt-8">
                  <div className="flex items-center justify-between">
                    <span className="font-ui-label text-[11px] font-medium tracking-[0.24em] text-[#B6A48D]">
                      {principle.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#B6A48D]"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-editorial mt-8 text-2xl sm:text-[1.65rem] font-light tracking-[0.05em] text-[#FAF9F6]">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D8D0C4]/85">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
