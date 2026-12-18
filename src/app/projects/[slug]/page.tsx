import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { projectStudies } from "@/data/studio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = projectStudies.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Study Not Found" };
  }

  return {
    title: `${study.title} — Concept Study`,
    description: study.description,
    openGraph: {
      title: `${study.title} | DOMUS ARCHITECTS`,
      description: study.description,
      images: [{ url: study.image, alt: study.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const study = projectStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const related = projectStudies
    .filter((item) => item.slug !== study.slug)
    .slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#F5F3EE] py-16 sm:py-24 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#77736B] hover:text-[#292A27] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio Studies</span>
            </Link>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Reveal>
                  <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                    {study.category} &middot; {study.typology}
                  </p>
                  <h1 className="font-editorial mt-4 text-3xl sm:text-5xl lg:text-[3.5rem] font-extralight uppercase leading-[1.15] tracking-[0.1em] sm:tracking-[0.14em] text-[#292A27]">
                    {study.title}
                  </h1>
                </Reveal>
              </div>
              <div className="lg:col-span-4">
                <Reveal delay={0.1}>
                  <p className="text-xs leading-relaxed text-[#77736B] border-l border-[#B6A48D] pl-4">
                    {study.studyNote}
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="mt-12">
              <ImageReveal className="relative aspect-[16/9] w-full bg-[#D8D0C4]">
                <Image
                  src={study.image}
                  alt={study.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* Study Narrative & Material Palette */}
        <section className="bg-[#FAF9F6] py-20 sm:py-28 border-b border-[#292A27]/10">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                  ARCHITECTURAL NARRATIVE
                </p>
                <p className="text-lg sm:text-xl leading-[1.8] text-[#292A27]">
                  {study.description}
                </p>

                <div className="pt-8 border-t border-[#292A27]/12">
                  <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#292A27] mb-4">
                    Spatial Highlights
                  </p>
                  <ul className="space-y-3">
                    {study.spatialHighlights.map((highlight, idx) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-4 text-sm sm:text-base text-[#77736B]"
                      >
                        <span className="font-ui-label text-[11px] text-[#B6A48D] mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-8">
                <div className="bg-[#F5F3EE] border border-[#292A27]/12 p-8 space-y-6">
                  <div>
                    <p className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#B6A48D]">
                      Classification
                    </p>
                    <p className="mt-1.5 text-sm text-[#292A27]">
                      {study.locationLabel}
                    </p>
                  </div>

                  <div className="border-t border-[#292A27]/12 pt-5">
                    <p className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#B6A48D] mb-3">
                      Material Palette
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.materials.map((mat) => (
                        <span
                          key={mat}
                          className="border border-[#292A27]/20 bg-[#FAF9F6] px-3 py-1.5 font-ui-label text-[10px] uppercase tracking-[0.16em] text-[#292A27]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#292A27]/12 pt-6">
                    <Link
                      href="/contact"
                      className="group inline-flex w-full items-center justify-center gap-2.5 bg-[#292A27] px-6 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF9F6] transition-colors hover:bg-[#B6A48D]"
                    >
                      <span>Inquire About a Similar Direction</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Studies */}
        <section className="bg-[#F5F3EE] py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
            <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
              CONTINUE EXPLORING
            </p>
            <h2 className="font-editorial mt-3 text-3xl sm:text-4xl font-light text-[#292A27]">
              Further Concept Studies
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group block bg-[#FAF9F6] border border-[#292A27]/10 overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#D8D0C4]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <span className="font-ui-label text-[10px] uppercase tracking-[0.22em] text-[#B6A48D]">
                        {item.category}
                      </span>
                      <h3 className="font-editorial mt-1 text-2xl text-[#292A27]">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#77736B] group-hover:text-[#292A27]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
