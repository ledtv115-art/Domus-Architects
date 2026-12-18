"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { servicesData } from "@/data/studio";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#F5F3EE] py-24 sm:py-32 lg:py-40 border-b border-[#292A27]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-14 border-b border-[#292A27]/12">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                DISCIPLINES &amp; SERVICES
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-extralight uppercase leading-[1.16] tracking-[0.1em] sm:tracking-[0.12em] text-[#292A27]">
                Thoughtfully Designed.{" "}
                <span className="text-[#77736B]">Beautifully Executed.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#292A27] border-b border-[#292A27]/35 pb-1.5 hover:border-[#B6A48D] transition-colors"
            >
              <span>All Capabilities</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.06}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex flex-col h-full bg-[#FAF9F6] border border-[#292A27]/10 transition-colors duration-300 hover:border-[#B6A48D]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D8D0C4]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-ui-label text-[11px] font-medium tracking-[0.24em] text-[#B6A48D]">
                        {service.number}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#77736B] transition-all duration-300 group-hover:text-[#292A27] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <h3 className="font-editorial mt-4 text-xl sm:text-2xl font-light tracking-[0.04em] text-[#292A27] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-[#77736B]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#292A27]/10">
                    <span className="font-ui-label text-[10px] uppercase tracking-[0.22em] text-[#292A27]/75 group-hover:text-[#292A27] transition-colors">
                      Explore Discipline
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
