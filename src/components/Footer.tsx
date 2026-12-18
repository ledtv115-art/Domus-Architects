"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const socialEntries = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "Pinterest", href: siteConfig.social.pinterest },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#292A27] text-[#FAF9F6] border-t border-[#FAF9F6]/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 pb-16 border-b border-[#FAF9F6]/12">
          {/* Brand & Tagline */}
          <div className="lg:col-span-5 space-y-6">
            <BrandMark tone="light" href="/" />
            <p className="font-editorial text-xl sm:text-2xl font-extralight tracking-[0.08em] text-[#D8D0C4]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="max-w-md text-sm text-[#D8D0C4]/75 leading-relaxed">
              {siteConfig.category} in {siteConfig.locationRegion}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-ui-label text-[10px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#D8D0C4] hover:text-[#FAF9F6] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Location & Social */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <p className="font-ui-label text-[10px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                Studio Location
              </p>
              <address className="not-italic text-sm text-[#D8D0C4] leading-relaxed">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
                <br />
                {siteConfig.address.line3}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.postalCode}, {siteConfig.address.country}.
              </address>
            </div>

            <div className="space-y-2.5">
              <p className="font-ui-label text-[10px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                Connect
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {socialEntries.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui-label text-[11px] uppercase tracking-[0.18em] text-[#D8D0C4] hover:text-[#FAF9F6] transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href="/contact"
                      title={`${item.label} URL configurable in src/config/site.ts`}
                      className="font-ui-label text-[11px] uppercase tracking-[0.18em] text-[#D8D0C4]/70 hover:text-[#FAF9F6] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <p className="font-ui-label text-[11px] tracking-[0.14em] text-[#D8D0C4]/70">
              &copy; 2026 DOMUS ARCHITECTS. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-[#FAF9F6]/20">|</span>
            <p className="font-ui-label text-[11px] tracking-[0.14em] text-[#D8D0C4]/70">
              {siteConfig.locationRegion}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#D8D0C4] hover:text-[#FAF9F6] transition-colors"
          >
            <span>Back to Top</span>
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#FAF9F6]/20 group-hover:border-[#B6A48D] group-hover:-translate-y-0.5 transition-all duration-300">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
