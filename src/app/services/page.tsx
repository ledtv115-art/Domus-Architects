import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProcessSection } from "@/components/ProcessSection";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { servicesData } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services & Disciplines",
  description:
    "Residential interiors, commercial interiors, architectural design, space planning, turnkey interior solutions, and renovation in Ludhiana, Punjab.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="bg-[#F5F3EE] py-20 sm:py-28 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                DISCIPLINES &amp; CAPABILITIES
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-editorial mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extralight uppercase leading-[1.15] tracking-[0.12em] sm:tracking-[0.16em] text-[#292A27]">
                Thoughtfully Designed.{" "}
                <span className="text-[#77736B]">Beautifully Executed.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.8] text-[#77736B]">
                From early architectural concept studies to comprehensive
                turnkey interior realization, our practice delivers disciplined,
                detail-oriented environments across Ludhiana and Punjab.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Detailed Service Rows */}
        <section className="bg-[#FAF9F6] py-20 sm:py-28 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 space-y-24 sm:space-y-32">
            {servicesData.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16 pb-20 border-b border-[#292A27]/10 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <ImageReveal className="relative aspect-[4/3] w-full bg-[#D8D0C4]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </ImageReveal>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1 lg:pr-8" : "lg:pl-8"
                    }`}
                  >
                    <Reveal>
                      <span className="font-ui-label text-[11px] font-medium tracking-[0.26em] text-[#B6A48D]">
                        DISCIPLINE {service.number}
                      </span>
                      <h2 className="font-editorial mt-3 text-3xl sm:text-4xl lg:text-5xl font-light text-[#292A27]">
                        {service.title}
                      </h2>
                      <p className="mt-5 text-base sm:text-lg leading-[1.8] text-[#292A27]/85">
                        {service.description}
                      </p>
                      <p className="mt-4 text-sm sm:text-base leading-[1.8] text-[#77736B]">
                        {service.extendedDescription}
                      </p>

                      <ul className="mt-7 space-y-2.5 border-t border-[#292A27]/12 pt-6">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-sm text-[#292A27]"
                          >
                            <Check className="h-4 w-4 shrink-0 text-[#B6A48D]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Link
                          href="/contact"
                          className="group inline-flex items-center gap-2.5 border border-[#292A27] px-7 py-3.5 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#292A27] transition-all duration-300 hover:bg-[#292A27] hover:text-[#FAF9F6]"
                        >
                          <span>Discuss This Service</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <ProcessSection />
      </main>
      <Footer />
    </>
  );
}
