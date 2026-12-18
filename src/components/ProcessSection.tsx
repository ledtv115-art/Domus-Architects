"use client";

import { Reveal } from "@/components/MotionPrimitives";
import { processSteps } from "@/data/studio";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#F5F3EE] py-24 sm:py-32 lg:py-40 border-b border-[#292A27]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
              OUR METHODOLOGY
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-extralight uppercase leading-[1.16] tracking-[0.1em] sm:tracking-[0.12em] text-[#292A27]">
              From Vision to <span className="text-[#77736B]">Reality.</span>
            </h2>
          </Reveal>
        </div>

        {/* Horizontal 4-Step Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-0 right-0 h-[1px] bg-[#292A27]/15"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="relative flex flex-col pt-1 lg:pt-0">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-[#292A27]/25 bg-[#F5F3EE] font-ui-label text-[11px] font-medium tracking-[0.2em] text-[#292A27]">
                      {step.number}
                    </span>
                    <div className="h-[1px] flex-1 bg-[#292A27]/15 lg:hidden" />
                  </div>

                  <h3 className="font-editorial mt-7 text-2xl font-light tracking-[0.04em] text-[#292A27]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.8] text-[#77736B]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
