"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Cloud,
  Cpu,
  GraduationCap,
  Lock,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Video,
} from "lucide-react";
import { FaCss3Alt, FaHtml5, FaJs } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

const HERO_COPY = {
  bn: {
    badge: "স্মার্ট ইআরপি ও কাস্টম ওয়েব সলিউশন",
    text: "শিক্ষাপ্রতিষ্ঠান, মাদরাসা ও কর্পোরেট প্রতিষ্ঠানের জন্য MTM TECH BD তৈরি করছে আধুনিক ERP ওয়েবসাইট। এক প্ল্যাটফর্মেই পান প্রয়োজনীয় সব স্মার্ট ফিচার।",
    ctaPrimary: "প্রজেক্ট শুরু করুন",
    ctaSecondary: "ফিচারসমূহ দেখুন",
  },
  en: {
    badge: "Smart ERP & Custom Web Solutions",
    text: "MTM TECH BD builds modern ERP websites for educational institutions, madrasahs, and corporate organizations. Get all essential smart features on a single platform.",
    ctaPrimary: "Start Your Project",
    ctaSecondary: "Explore Solutions",
  },
  ar: {
    badge: "أنظمة ERP ذكية وحلول ويب مخصصة",
    text: "تقوم شركة MTM TECH BD بتطوير مواقع وأنظمة ERP حديثة للمؤسسات التعليمية والمدارس والشركات. احصل على جميع الميزات الذكية في منصة واحدة.",
    ctaPrimary: "ابدأ مشروعك",
    ctaSecondary: "استكشف الحلول",
  },
};

const SCENE_DURATIONS = [2200, 2800, 3000, 3200]; // Total ~11.2s loop matching your video pacing

export default function Hero() {
  const { language = "en" } = useLanguage?.() || {};
  const copy = HERO_COPY[language] || HERO_COPY.en;
  const isRTL = language === "ar";

  const [scene, setScene] = useState(0);
  const canvasRef = useRef(null);

  // Auto-advance through the 4 video scenes in a seamless loop
  useEffect(() => {
    const timer = setTimeout(() => {
      setScene((prev) => (prev + 1) % 4);
    }, SCENE_DURATIONS[scene]);
    return () => clearTimeout(timer);
  }, [scene]);

  // HTML5 Canvas: Cyan/Magenta Warp Streaks + Circuit Grid + Gold Finale Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create 3D perspective streaks & particles
    const streaks = Array.from({ length: 85 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 85 + Math.random() * 0.2,
      dist: Math.random() * 400 + 30,
      speed: Math.random() * 4 + 2.5,
      length: Math.random() * 45 + 18,
      color: i % 2 === 0 ? "#22d3ee" : "#d946ef", // Cyan & Magenta from video
    }));

    const goldParticles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      r: Math.random() * 2.4 + 0.8,
      gold: Math.random() > 0.35,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h * 0.44;

      ctx.fillStyle = "rgba(3, 7, 18, 0.28)";
      ctx.fillRect(0, 0, w, h);

      // Subtle cyber grid floor
      ctx.strokeStyle = "rgba(34, 211, 238, 0.06)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Scene 0-2: Cyan & Magenta Warp Tunnel Streaks
      if (scene < 3) {
        const maxRadius = Math.hypot(w, h) * 0.6;
        for (const s of streaks) {
          s.dist += scene === 0 ? s.speed * 2.1 : s.speed * 0.85;
          if (s.dist > maxRadius) s.dist = 24;

          const x1 = cx + Math.cos(s.angle) * s.dist;
          const y1 = cy + Math.sin(s.angle) * s.dist;
          const x2 = cx + Math.cos(s.angle) * (s.dist + s.length);
          const y2 = cy + Math.sin(s.angle) * (s.dist + s.length);

          ctx.strokeStyle = s.color;
          ctx.globalAlpha = Math.min(0.75, s.dist / 220);
          ctx.lineWidth = scene === 0 ? 2 : 1.3;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // Scene 3: Gold & Cyan Starburst Bokeh
      if (scene === 3) {
        for (const p of goldParticles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? "rgba(250, 204, 21, 0.75)"
            : "rgba(34, 211, 238, 0.65)";
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [scene]);

  return (
    <section
      id="home"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative flex min-h-[650px] h-screen w-full flex-col justify-between overflow-hidden bg-slate-950 text-white"
    >
      {/* 1. Pure Code Canvas Background (Replaces mtm-hero.mp4) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Ambient Radial Core Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.16),rgba(168,85,247,0.08)_38%,rgba(2,6,23,0.92)_78%)]"
        aria-hidden="true"
      />

      {/* 2. 3D Animated Stage (Scenes 0 -> 3) */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 pt-16"
        style={{ perspective: "1200px" }}
      >
        <AnimatePresence mode="wait">
          {/* SCENE 0 (0:00-0:01): Glowing CPU Core & Floating UI Nodes */}
          {scene === 0 && (
            <motion.div
              key="scene-core"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative flex flex-col items-center justify-center"
            >
              {/* Orbiting Holographic UI Chips */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="rounded-xl border border-cyan-400/40 bg-cyan-950/60 p-2.5 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.35)] backdrop-blur-md">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <span className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-950/60 p-2.5 text-fuchsia-300 shadow-[0_0_20px_rgba(217,70,239,0.35)] backdrop-blur-md">
                  <Video className="h-5 w-5" />
                </span>
                <span className="rounded-xl border border-cyan-400/40 bg-cyan-950/60 p-2.5 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.35)] backdrop-blur-md">
                  <ShieldCheck className="h-5 w-5" />
                </span>
              </motion.div>

              {/* Glowing Microchip Platform */}
              <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border-2 border-cyan-400/70 bg-slate-900/90 shadow-[0_0_55px_rgba(34,211,238,0.55)]">
                <Cpu className="h-14 w-14 text-cyan-300" />
                <span className="absolute -inset-3 -z-10 animate-ping rounded-3xl border border-cyan-400/25" />
              </div>

              <h2 className="mt-5 bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
                MTM Tech BD
              </h2>
            </motion.div>
          )}

          {/* SCENE 1 (0:02-0:03): 3D Tilted EduPortal ERP Browser + Floating Education Icons */}
          {scene === 1 && (
            <motion.div
              key="scene-edu"
              initial={{ opacity: 0, rotateY: -22, x: 40 }}
              animate={{ opacity: 1, rotateY: -8, x: 0 }}
              exit={{ opacity: 0, rotateY: 16, x: -40 }}
              transition={{ duration: 0.7 }}
              className="relative flex w-full max-w-3xl items-center justify-center"
            >
              {/* Left Floating Education Assets */}
              <div className="mr-4 hidden flex-col gap-3 sm:flex">
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/40 bg-indigo-950/80 text-indigo-300 shadow-lg"
                >
                  <GraduationCap className="h-7 w-7" />
                </motion.div>
                <motion.div
                  animate={{ y: [6, -6, 6] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-950/80 text-cyan-300 shadow-lg"
                >
                  <BookOpen className="h-7 w-7" />
                </motion.div>
                <motion.div
                  animate={{ y: [-4, 5, -4] }}
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-950/80 text-amber-300 shadow-lg"
                >
                  <Award className="h-7 w-7" />
                </motion.div>
              </div>

              {/* 3D Browser Mockup: EduPortal - MTM Tech BD */}
              <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-400/40 bg-white text-slate-900 shadow-[0_20px_60px_rgba(34,211,238,0.28)]">
                <div className="flex items-center justify-between bg-blue-700 px-4 py-2.5 text-xs font-bold text-white">
                  <span>EduPortal — MTM Tech BD</span>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
                  <p className="text-xs uppercase tracking-wider text-blue-100">
                    All-in-One Institutional ERP
                  </p>
                  <h3 className="mt-0.5 text-lg font-extrabold">
                    Smart Attendance, Results, Payroll &amp; Online Classes
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-2.5 bg-slate-50 p-4 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="font-bold text-blue-700">Student Portal</p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Admit cards, results &amp; fee vouchers
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="font-bold text-emerald-700">
                      Live Attendance
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      GPS shift tracking &amp; auto salary
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="font-bold text-amber-700">
                      Exam &amp; Seat Plan
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      1-click hall maps &amp; mark sheets
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 2 (0:04-0:06): Floating Tech Stack Badges + Multi-Industry Cards */}
          {scene === 2 && (
            <motion.div
              key="scene-solutions"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="flex w-full max-w-4xl flex-col items-center"
            >
              {/* Floating HTML5 / CSS3 / JS / Cloud / Lock Icons */}
              <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-950/70 px-3 py-1.5 text-xs font-bold text-orange-300">
                  <FaHtml5 className="h-4 w-4" /> HTML5
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-950/70 px-3 py-1.5 text-xs font-bold text-sky-300">
                  <FaCss3Alt className="h-4 w-4" /> CSS3
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-950/70 px-3 py-1.5 text-xs font-bold text-yellow-300">
                  <FaJs className="h-4 w-4" /> JavaScript
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/70 px-3 py-1.5 text-xs font-bold text-cyan-300">
                  <Cloud className="h-4 w-4" /> Cloud API
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/70 px-3 py-1.5 text-xs font-bold text-emerald-300">
                  <Lock className="h-4 w-4" /> RBAC Security
                </span>
              </div>

              <h3 className="text-center text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                MTM Tech BD{" "}
                <span className="block text-sm font-medium text-cyan-300 sm:text-base">
                  Innovative Web Solutions for Your Organization
                </span>
              </h3>

              {/* 4 Solution Cards Grid */}
              <div className="mt-5 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    icon: ShoppingCart,
                    title: "E-Commerce",
                    desc: "Payment gateways & inventory",
                    accent: "text-cyan-300 border-cyan-400/30",
                  },
                  {
                    icon: BarChart3,
                    title: "Corporate ERP",
                    desc: "Analytics, HR & accounts",
                    accent: "text-indigo-300 border-indigo-400/30",
                  },
                  {
                    icon: Building2,
                    title: "Real Estate",
                    desc: "Property listings & CRM",
                    accent: "text-emerald-300 border-emerald-400/30",
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile-First LMS",
                    desc: "Courses & live classrooms",
                    accent: "text-fuchsia-300 border-fuchsia-400/30",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-xl border bg-slate-900/80 p-3.5 backdrop-blur-md ${item.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                      <p className="mt-2 text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SCENE 3 (0:07-0:09): Metallic Gold Emblem Finale + Brand URL */}
          {scene === 3 && (
            <motion.div
              key="scene-finale"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col items-center text-center"
            >
              {/* Metallic Gold Ring + Monogram Emblem */}
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-amber-400/80 bg-gradient-to-b from-slate-800 to-slate-950 shadow-[0_0_50px_rgba(250,204,21,0.45)]">
                <span className="bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-3xl font-black tracking-tighter text-transparent">
                  MTM
                </span>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-amber-300/60"
                />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                MTM Tech BD
              </h2>
              <p className="mt-1 text-sm font-medium text-amber-300 sm:text-base">
                Educational &amp; Custom Web Development
              </p>
              <span className="mt-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-slate-200">
                www.mtmtechbd.com
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Bottom Copy & Scene Progress Dots */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-8 pt-4 text-center">
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {copy.text}
        </p>

        {/* Interactive Scene Switcher Dots (Lets visitors jump between the 4 scenes) */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Animation scenes"
        >
          {["Core", "EduPortal", "Solutions", "Brand"].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setScene(idx)}
              aria-label={`Show ${label} scene`}
              className={`h-2 rounded-full transition-all ${
                scene === idx
                  ? "w-8 bg-cyan-400"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
