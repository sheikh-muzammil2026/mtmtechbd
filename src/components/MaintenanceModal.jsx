"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Wrench, Clock, Mail } from "lucide-react";

// =========================================================================
// ONE-LINE MAINTENANCE TOGGLE
// Change `IS_MAINTENANCE_MODE` to `false` to immediately reopen the site.
// Can also be controlled via env var: NEXT_PUBLIC_MAINTENANCE_MODE="true" | "false"
// =========================================================================
const IS_MAINTENANCE_MODE = true;

const isMaintenanceActive =
  process.env.NEXT_PUBLIC_MAINTENANCE_MODE !== undefined
    ? process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true"
    : IS_MAINTENANCE_MODE;

export default function MaintenanceModal() {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isMaintenanceActive) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    // Lock background scrolling on both html and body
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Prevent Escape key dismissal and trap Tab focus within the modal
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !modalRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  if (!isMaintenanceActive) {
    return null;
  }

  return (
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-labelledby="maintenance-modal-title"
      aria-describedby="maintenance-modal-description"
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-2xl select-none"
    >
      {/* Subtle brand ambient glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-sky-500/15 blur-[120px]" />
      </div>

      {/* Centered Maintenance Card */}
      <div
        ref={modalRef}
        className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200/90 shadow-[0_25px_70px_rgba(2,6,23,0.45)] overflow-hidden select-text"
      >
        {/* Top Brand Gradient Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600" />

        <div className="px-6 py-8 sm:px-10 sm:py-10 text-center">
          {/* MTM Tech BD Logo */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center justify-center rounded-2xl bg-[#020816] p-2 shadow-md ring-1 ring-slate-200">
              <Image
                src="/logo.png"
                alt="MTM Tech BD Logo"
                width={96}
                height={96}
                preload={true}
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl"
              />
            </div>
          </div>

          {/* Subtle Status Badge with Maintenance Icon */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-wide uppercase mb-5">
            <Wrench className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>Maintenance in Progress</span>
          </div>

          {/* Heading */}
          <h1
            id="maintenance-modal-title"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Scheduled System Maintenance
          </h1>

          {/* Body Text */}
          <p
            id="maintenance-modal-description"
            className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            We are currently performing scheduled upgrades to improve our
            platform. The website is temporarily unavailable, and we will be
            back online as soon as possible. Thank you for your patience and
            understanding.
          </p>

          {/* Divider & Footer Sign-off */}
          <div className="mt-7 pt-6 border-t border-slate-200/90 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>— MTM Tech BD Team</span>
            </div>

            <div className="text-xs text-slate-500">
              <span>Urgent inquiries: </span>
              <a
                href="mailto:mtmtechbd@gmail.com"
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-indigo-700 underline underline-offset-2 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/40 rounded"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span>mtmtechbd@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
