"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Globe,
  Check,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const LANGUAGES = [
  { code: "en", label: "EN", fullName: "English" },
  { code: "bn", label: "বাংলা", fullName: "বাংলা" },
  { code: "ar", label: "عربي", fullName: "العربية" },
];

export default function Navbar() {
  const { language, setLanguage, dict } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const isRTL = language === "ar";
  const navLinks = dict?.navbar?.links || [];

  // 1. Track scroll position for elevated glassmorphism bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Scroll-spy: highlight active section automatically while scrolling
  useEffect(() => {
    const sectionIds = navLinks
      .map((l) => l.href)
      .filter((href) => href?.startsWith("#"));

    if (sectionIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 },
    );

    sectionIds.forEach((hash) => {
      const el = document.querySelector(hash);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navLinks]);

  // 3. Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // 4. Close drawer on Escape or resize to desktop (>= 1024px)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const cycleLanguage = () => {
    const idx = LANGUAGES.findIndex((l) => l.code === language);
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
    setLanguage(next.code);
  };

  return (
    <>
      <header
        dir={isRTL ? "rtl" : "ltr"}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-2.5 bg-white/92 backdrop-blur-xl border-b border-slate-200/85 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
            : "py-3.5 sm:py-4 bg-slate-950/75 backdrop-blur-lg border-b border-white/10"
        }`}
      >
        <div className="site-container">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between gap-2 sm:gap-4"
          >
            {/* Brand Identity */}
            <Link
              href="#home"
              onClick={() => {
                setActiveLink("#home");
                setMobileMenuOpen(false);
              }}
              className="group flex items-center gap-2.5 sm:gap-3 shrink-0 focus:outline-none"
            >
              <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 p-[1.5px] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(14,165,233,0.4)]">
                <div
                  className={`flex h-full w-full items-center justify-center rounded-[10.5px] transition-colors ${
                    isScrolled ? "bg-white" : "bg-slate-950"
                  }`}
                >
                  <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-base sm:text-lg font-black tracking-tight text-transparent">
                    M
                  </span>
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1" dir="ltr">
                  <span
                    className={`text-lg sm:text-xl font-extrabold tracking-tight transition-colors ${
                      isScrolled ? "text-slate-900" : "text-white"
                    }`}
                  >
                    MTM
                  </span>
                  <span className="bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 bg-clip-text text-lg sm:text-xl font-black tracking-tight text-transparent">
                    TECH
                  </span>
                </div>
                <span
                  className={`hidden xl:block text-[9.5px] font-semibold uppercase tracking-[0.16em] truncate max-w-[210px] transition-colors ${
                    isScrolled ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  {dict?.navbar?.tagline}
                </span>
              </div>
            </Link>

            {/* Center Navigation Pill Bar (Desktop lg+) */}
            <div
              className={`hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full p-1 transition-all duration-300 ${
                isScrolled
                  ? "bg-slate-100/90 border border-slate-200/80 shadow-xs"
                  : "bg-white/8 border border-white/12 backdrop-blur-md"
              }`}
            >
              {navLinks.map((link) => {
                const isActive = activeLink === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setActiveLink(link.href)}
                    className={`relative rounded-full px-3 py-1.5 xl:px-4 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? isScrolled
                          ? "text-sky-700 font-semibold"
                          : "text-slate-950 font-semibold"
                        : isScrolled
                          ? "text-slate-600 hover:text-slate-900"
                          : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="desktop-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`absolute inset-0 rounded-full shadow-xs ${
                          isScrolled
                            ? "bg-white border border-slate-200/90"
                            : "bg-gradient-to-r from-cyan-300 to-white"
                        }`}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Controls: Language Switcher, CTA & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0">
              {/* Desktop/Tablet Segmented Language Switcher (md+) */}
              <div
                role="group"
                aria-label="Language switcher"
                className={`hidden md:inline-flex items-center rounded-full p-0.5 xl:p-1 transition-colors ${
                  isScrolled
                    ? "bg-slate-100 border border-slate-200"
                    : "bg-white/8 border border-white/12"
                }`}
              >
                <Globe
                  className={`mx-1.5 h-3.5 w-3.5 shrink-0 ${
                    isScrolled ? "text-sky-600" : "text-cyan-300"
                  }`}
                />
                {LANGUAGES.map((lang) => {
                  const selected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLanguage(lang.code)}
                      aria-label={`Switch to ${lang.fullName}`}
                      aria-pressed={selected}
                      className={`relative rounded-full px-2 py-0.5 xl:px-2.5 xl:py-1 text-[11px] xl:text-xs font-bold transition-colors cursor-pointer ${
                        selected
                          ? isScrolled
                            ? "text-sky-700"
                            : "text-slate-950"
                          : isScrolled
                            ? "text-slate-500 hover:text-slate-900"
                            : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.div
                          layoutId="desktop-lang-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className={`absolute inset-0 rounded-full shadow-xs ${
                            isScrolled
                              ? "bg-white border border-slate-200/80"
                              : "bg-white"
                          }`}
                        />
                      )}
                      <span className="relative z-10">{lang.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Mobile Language Cycle Button (< md) */}
              <button
                type="button"
                onClick={cycleLanguage}
                aria-label="Change language"
                className={`md:hidden inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all active:scale-95 cursor-pointer min-h-[38px] ${
                  isScrolled
                    ? "bg-slate-100 border border-slate-200 text-sky-700"
                    : "bg-white/10 border border-white/15 text-cyan-200"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>
                  {LANGUAGES.find((l) => l.code === language)?.label || "EN"}
                </span>
              </button>

              {/* Primary CTA Button (sm+) */}
              <Link
                href="#contact"
                onClick={() => setActiveLink("#contact")}
                className="hidden sm:inline-flex theme-btn-primary items-center gap-1.5 rounded-full py-2 px-3.5 xl:py-2.5 xl:px-5 text-xs xl:text-sm font-semibold whitespace-nowrap shadow-sm group"
              >
                <span className="hidden xl:inline">
                  {dict?.navbar?.getStarted}
                </span>
                <span className="inline xl:hidden">
                  {dict?.navbar?.getStartedShort || "Book Demo"}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 xl:h-4 xl:w-4 transition-transform duration-200 ${
                    isRTL
                      ? "rotate-180 group-hover:-translate-x-0.5"
                      : "group-hover:translate-x-0.5"
                  }`}
                />
              </Link>

              {/* Mobile & Tablet Drawer Toggle (< lg) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={
                  mobileMenuOpen
                    ? dict?.navbar?.menuClose || "Close menu"
                    : dict?.navbar?.menuOpen || "Open menu"
                }
                aria-expanded={mobileMenuOpen}
                className={`lg:hidden flex h-[38px] w-[38px] items-center justify-center rounded-xl transition-all active:scale-95 cursor-pointer ${
                  isScrolled
                    ? "bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200/70"
                    : "bg-white/10 border border-white/15 text-white hover:bg-white/20"
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5 text-sky-500" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-xs lg:hidden"
            />

            {/* Floating Drawer Card */}
            <motion.div
              dir={isRTL ? "rtl" : "ltr"}
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-[68px] sm:top-[76px] left-3 right-3 sm:left-5 sm:right-5 z-50 lg:hidden rounded-2xl border border-slate-200/90 bg-white/98 p-5 shadow-[0_24px_60px_rgba(2,6,23,0.28)] backdrop-blur-2xl max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              {/* Language Selector Row */}
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Globe className="h-3.5 w-3.5 text-sky-600" />
                  <span>Language / ভাষা</span>
                </span>

                <div className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200/80">
                  {LANGUAGES.map((lang) => {
                    const selected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setLanguage(lang.code)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                          selected
                            ? "bg-white text-sky-700 shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        <span>{lang.label}</span>
                        {selected && <Check className="h-3 w-3 text-sky-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Navigation Links */}
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, idx) => {
                  const isActive = activeLink === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: isRTL ? 8 : -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          setActiveLink(link.href);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm sm:text-base font-semibold transition-all ${
                          isActive
                            ? "bg-sky-50 text-sky-700 border border-sky-200/80"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${
                            isRTL ? "rotate-180" : ""
                          } ${isActive ? "text-sky-600" : "text-slate-400"}`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Tagline & Full-Width CTA */}
              <div className="mt-4 pt-3.5 border-t border-slate-100">
                {dict?.navbar?.tagline && (
                  <p className="mb-3 flex items-center gap-1.5 px-1 text-xs font-medium text-slate-500">
                    <Sparkles className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                    <span>{dict.navbar.tagline}</span>
                  </p>
                )}

                <Link
                  href="#contact"
                  onClick={() => {
                    setActiveLink("#contact");
                    setMobileMenuOpen(false);
                  }}
                  className="theme-btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold shadow-md shadow-sky-500/20"
                >
                  <span>{dict?.navbar?.getStarted}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${isRTL ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
