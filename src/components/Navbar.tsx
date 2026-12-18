"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about", route: "/about" },
  { label: "Services", href: "/#services", route: "/services" },
  { label: "Projects", href: "/#projects", route: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact", route: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          overDarkHero
            ? "bg-transparent border-b border-[#FAF9F6]/15"
            : "bg-[#F5F3EE]/95 backdrop-blur-sm border-b border-[#292A27]/12 shadow-[0_1px_20px_rgba(41,42,39,0.04)]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
          <BrandMark
            tone={overDarkHero ? "light" : "dark"}
            href="/"
            onClick={() => setMobileOpen(false)}
          />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {navItems.map((item) => {
              const targetHref =
                !isHome && item.route ? item.route : item.href;
              const isActive =
                item.route && pathname.startsWith(item.route);

              return (
                <Link
                  key={item.label}
                  href={targetHref}
                  className={`font-ui-label relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    overDarkHero
                      ? "text-[#FAF9F6]/85 hover:text-[#FAF9F6]"
                      : isActive
                        ? "text-[#292A27]"
                        : "text-[#77736B] hover:text-[#292A27]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B6A48D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href={isHome ? "/#contact" : "/contact"}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 font-ui-label text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 border ${
                overDarkHero
                  ? "border-[#FAF9F6]/45 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#292A27]"
                  : "border-[#292A27] text-[#292A27] hover:bg-[#292A27] hover:text-[#FAF9F6]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                overDarkHero
                  ? "border-[#FAF9F6]/35 text-[#FAF9F6]"
                  : "border-[#292A27]/20 text-[#292A27]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#292A27] text-[#FAF9F6] px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {navItems.map((item, idx) => {
                const targetHref =
                  !isHome && item.route ? item.route : item.href;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.05,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={targetHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between border-b border-[#FAF9F6]/10 py-3.5 group"
                    >
                      <span className="font-editorial text-2xl sm:text-3xl font-extralight uppercase tracking-[0.14em] text-[#FAF9F6] group-hover:text-[#B6A48D] transition-colors">
                        {item.label}
                      </span>
                      <span className="font-ui-label text-[11px] tracking-[0.2em] text-[#B6A48D]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="mt-10 pt-6 border-t border-[#FAF9F6]/15 space-y-5"
            >
              <div>
                <p className="font-ui-label text-[10px] uppercase tracking-[0.24em] text-[#B6A48D] mb-2">
                  Studio Address
                </p>
                <p className="text-sm text-[#D8D0C4] leading-relaxed">
                  {siteConfig.address.full}
                </p>
              </div>
              <Link
                href={isHome ? "/#contact" : "/contact"}
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#FAF9F6] text-[#292A27] py-3.5 font-ui-label text-xs font-medium uppercase tracking-[0.22em]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
