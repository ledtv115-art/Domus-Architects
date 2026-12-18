"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import {
  ProjectCategory,
  projectCategories,
  projectStudies,
} from "@/data/studio";

interface ProjectsSectionProps {
  showViewAllCta?: boolean;
  limit?: number;
}

export function ProjectsSection({
  showViewAllCta = true,
  limit,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projectStudies
      : projectStudies.filter((item) => item.category === activeCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      id="projects"
      className="bg-[#FAF9F6] py-24 sm:py-32 lg:py-40 border-b border-[#292A27]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
                CURATED PORTFOLIO STUDIES
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-extralight uppercase leading-[1.16] tracking-[0.1em] sm:tracking-[0.12em] text-[#292A27]">
                Spaces That Speak for{" "}
                <span className="text-[#77736B]">Themselves.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#77736B] border-l border-[#B6A48D] pl-4">
              Selected architectural concept and demonstration studies
              illustrating DOMUS ARCHITECTS&apos; spatial, material, and
              lighting sensibilities.
            </p>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.18}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap items-center gap-2.5 border-y border-[#292A27]/12 py-5"
          >
            {projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`font-ui-label px-4 py-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 border ${
                    active
                      ? "border-[#292A27] bg-[#292A27] text-[#FAF9F6]"
                      : "border-transparent bg-transparent text-[#77736B] hover:border-[#292A27]/25 hover:text-[#292A27]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Asymmetric Masonry-Style Grid */}
        <motion.div
          layout
          className="mt-12 columns-1 md:columns-2 gap-8 lg:gap-10 space-y-8 lg:space-y-10"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block overflow-hidden bg-[#D8D0C4]"
                >
                  <div className={`relative w-full ${project.aspectClass}`}>
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle resting bottom vignette + stronger hover editorial overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292A27]/75 via-[#292A27]/15 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-95" />

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                      <div>
                        <span className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.24em] text-[#D8D0C4] transition-transform duration-300 group-hover:-translate-y-0.5">
                          {project.category} &middot; Concept Study
                        </span>
                        <h3 className="font-editorial mt-1.5 text-xl sm:text-2xl font-light tracking-[0.05em] text-[#FAF9F6] transition-transform duration-300 group-hover:-translate-y-0.5">
                          {project.title}
                        </h3>
                      </div>

                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#FAF9F6]/40 text-[#FAF9F6] transition-all duration-300 group-hover:bg-[#FAF9F6] group-hover:text-[#292A27]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        {showViewAllCta && (
          <Reveal delay={0.12}>
            <div className="mt-16 flex justify-center">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border border-[#292A27] px-9 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#292A27] transition-all duration-300 hover:bg-[#292A27] hover:text-[#FAF9F6]"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
