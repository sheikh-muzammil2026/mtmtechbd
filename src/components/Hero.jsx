"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const HERO_COPY = {
  bn: {
    text: "শিক্ষাপ্রতিষ্ঠান, মাদরাসা ও কর্পোরেট প্রতিষ্ঠানের জন্য MTM TECH BD তৈরি করছে আধুনিক ERP ওয়েবসাইট। এক প্ল্যাটফর্মেই পান প্রয়োজনীয় সব স্মার্ট ফিচার।",
  },
  en: {
    text: "MTM TECH BD builds modern ERP websites for educational institutions, madrasahs, and corporate organizations. Get all essential smart features on a single platform.",
  },
  ar: {
    text: "تقوم شركة MTM TECH BD بتطوير مواقع وأنظمة ERP حديثة للمؤسسات التعليمية والمدارس والشركات. احصل على جميع الميزات الذكية في منصة واحدة.",
  },
};

export default function Hero() {

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[550px] overflow-hidden flex items-end sm:items-center justify-center bg-slate-950"
    >
      {/* 1. Full-Screen Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-poster.jpg" // ভিডিও লোড হওয়ার আগ পর্যন্ত এই ছবিটি দেখাবে
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        {/* আপনার ১০ সেকেন্ডের ভিডিওর সঠিক পাথ দিন */}
        <source src="/mtm-hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 2. Subtle Gradient Overlay (যাতে ভিডিওর অ্যানিমেশন স্পষ্ট থাকে, আবার লেখাও পড়া যায়) */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/40 z-[1]"
        aria-hidden="true"
      />

    </section>
  );
}