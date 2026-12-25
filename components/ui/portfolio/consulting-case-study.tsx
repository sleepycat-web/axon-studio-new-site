"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import type { CaseStudySlide } from "@/components/ui/portfolio/case-study-deck";
import { ctaSlide } from "@/components/ui/portfolio/case-study-cta";
import Timeline from "@/components/ui/portfolio/timeline";

const departments = ["Business Development", "Human Resources", "Consulting"];

const SlideKicker = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-medium text-accent-400">
    {children}
  </span>
);

/* ── Architecture diagram (converted from static SVG) ── */
const SystemDiagram = ({ className = "" }: { className?: string }) => (
  <div className={`glass-card rounded-xl p-4 sm:p-5 border border-white/10 ${className}`}>
    <svg viewBox="0 10 1000 552" className="w-full h-auto block" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="cc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="cc-ara" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="rgb(var(--diagram))" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* ACCESS LAYER */}
      <text x="40" y="24" fontSize="11" letterSpacing="1.5" fill="#a3a3a3">ACCESS LAYER</text>

      <rect x="40" y="38" width="286" height="62" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="183" y="64" textAnchor="middle" fontSize="15" fill="#f5f5f5">Staff Access</text>
      <text x="183" y="84" textAnchor="middle" fontSize="11" fill="#a3a3a3">All employees across every branch</text>

      <rect x="357" y="38" width="286" height="62" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="500" y="64" textAnchor="middle" fontSize="15" fill="#f5f5f5">Management Console</text>
      <text x="500" y="84" textAnchor="middle" fontSize="11" fill="#a3a3a3">Facilitators and team leads</text>

      <rect x="674" y="38" width="286" height="62" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="817" y="64" textAnchor="middle" fontSize="15" fill="#f5f5f5">Head Office Admin</text>
      <text x="817" y="84" textAnchor="middle" fontSize="11" fill="#a3a3a3">Firm-wide configuration</text>

      <path d="M183 100 L183 138" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />
      <path d="M500 100 L500 138" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />
      <path d="M817 100 L817 138" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />

      {/* IAM */}
      <rect x="40" y="142" width="920" height="66" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram))" strokeWidth="1.4" />
      <text x="500" y="170" textAnchor="middle" fontSize="16" fill="rgb(var(--diagram))">Identity and Access Management</text>
      <text x="500" y="190" textAnchor="middle" fontSize="11" fill="#a3a3a3">Passwordless sign-in, role-based permissions mapped to the org structure</text>

      <path d="M183 208 L183 250" stroke="rgb(var(--diagram))" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ara)" />
      <path d="M500 208 L500 250" stroke="rgb(var(--diagram))" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ara)" />
      <path d="M817 208 L817 250" stroke="rgb(var(--diagram))" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ara)" />

      {/* CORE SERVICES */}
      <text x="40" y="240" fontSize="11" letterSpacing="1.5" fill="#a3a3a3">CORE SERVICES</text>

      <rect x="40" y="254" width="286" height="76" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="183" y="287" textAnchor="middle" fontSize="15" fill="#f5f5f5">Programme Delivery</text>
      <text x="183" y="307" textAnchor="middle" fontSize="11" fill="#a3a3a3">Modules, resources, progress</text>

      <rect x="357" y="254" width="286" height="76" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="500" y="287" textAnchor="middle" fontSize="15" fill="#f5f5f5">Assessment and Grading</text>
      <text x="500" y="307" textAnchor="middle" fontSize="11" fill="#a3a3a3">Submissions through to sign-off</text>

      <rect x="674" y="254" width="286" height="76" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="817" y="287" textAnchor="middle" fontSize="15" fill="#f5f5f5">Onboarding and Assignment</text>
      <text x="817" y="307" textAnchor="middle" fontSize="11" fill="#a3a3a3">Automated account and team setup</text>

      <path d="M183 330 L183 372" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />
      <path d="M500 330 L500 372" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />
      <path d="M817 330 L817 372" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />

      {/* DATA */}
      <rect x="40" y="376" width="920" height="62" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="500" y="402" textAnchor="middle" fontSize="15" fill="#f5f5f5">Unified Data Layer</text>
      <text x="500" y="422" textAnchor="middle" fontSize="11" fill="#a3a3a3">One profile per employee, synced across every branch</text>

      {/* REPORTING ROLLUP */}
      <text x="40" y="478" fontSize="11" letterSpacing="1.5" fill="#a3a3a3">REPORTING ROLLUP</text>

      <path d="M500 438 L500 496" stroke="rgb(var(--diagram))" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ara)" />

      <rect x="40" y="500" width="286" height="58" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="183" y="524" textAnchor="middle" fontSize="14" fill="#f5f5f5">Team Lead</text>
      <text x="183" y="543" textAnchor="middle" fontSize="11" fill="#a3a3a3">Own team</text>

      <path d="M326 529 L352 529" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />

      <rect x="357" y="500" width="286" height="58" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram) / 0.3)" strokeWidth="1" />
      <text x="500" y="524" textAnchor="middle" fontSize="14" fill="#f5f5f5">Branch Manager</text>
      <text x="500" y="543" textAnchor="middle" fontSize="11" fill="#a3a3a3">Every team in the branch</text>

      <path d="M643 529 L669 529" stroke="rgb(var(--diagram) / 0.6)" strokeWidth="1.4" fill="none" markerEnd="url(#cc-ar)" />

      <rect x="674" y="500" width="286" height="58" rx="10" fill="#0a0a0a" stroke="rgb(var(--diagram))" strokeWidth="1.4" />
      <text x="817" y="524" textAnchor="middle" fontSize="14" fill="rgb(var(--diagram))">Head Office</text>
      <text x="817" y="543" textAnchor="middle" fontSize="11" fill="#a3a3a3">Firm-wide performance</text>
    </svg>
  </div>
);

/* ── Fullscreen lightbox for the architecture diagram ── */
const DiagramLightbox = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all z-[10000]"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      {/* On phones the diagram keeps a readable width and scrolls sideways */}
      <div
        className="relative w-full max-w-5xl max-sm:max-h-full max-sm:overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <SystemDiagram className="max-sm:w-[900px]" />
      </div>
    </motion.div>,
    document.body
  );
};

/* ── Clickable diagram thumbnail ── */
const ClickableDiagram = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        className="cursor-pointer group/shot"
        onClick={() => setOpen(true)}
      >
        <SystemDiagram className="group-hover/shot:border-accent-400 transition-colors" />
      </div>
      {open && <DiagramLightbox onClose={() => setOpen(false)} />}
    </>
  );
};

export const consultingSlides: CaseStudySlide[] = [
  {
    key: "intro",
    content: (
      <div className="flex flex-col items-start justify-center h-full">
        <SlideKicker>Consulting</SlideKicker>
        <h3 className="mt-5 sm:mt-4 max-w-5xl text-balance text-[length:min(6vw,30px)] font-medium leading-[1.08] tracking-[-0.035em] sm:text-6xl">
          One training standard across{" "}
          <span className="text-accent-400">24 branches</span> in{" "}
          <span className="text-accent-400">11 countries</span>
        </h3>
        <p className="mt-5 sm:mt-4 max-w-xl text-base sm:text-lg text-neutral-400 leading-relaxed">
          How we replaced fragmented, branch-led training with one custom platform for a
          consulting firm&apos;s entire workforce.
        </p>
        <div className="mt-8 sm:mt-6 flex flex-wrap gap-3">
          {[
            { l: "Service", v: "Workforce training and onboarding system" },
            { l: "Timeline", v: <Timeline start="2026-06" /> },
            { l: "Industry", v: "Consulting" },
          ].map((m) => (
            <div key={m.l} className="glass-card rounded-xl px-4 py-2.5 text-left">
              <p className="text-xs text-neutral-400">
                {m.l}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-neutral-200">{m.v}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "context",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>01 / Context</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          Business overview
        </h3>
        {/* Three cards, then two wider ones. On phones the last card takes the full row */}
        <div className="mt-8 sm:mt-6 grid grid-cols-2 gap-4 sm:gap-3 sm:grid-cols-6">
          {[
            { l: "Type", v: "Global consulting firm", span: "sm:col-span-2" },
            { l: "Stage", v: "24 branches live, 11 countries", span: "sm:col-span-2" },
            { l: "Size", v: "480+ employees", span: "sm:col-span-2" },
            { l: "Model", v: "Centralized branch operations", span: "sm:col-span-3" },
            { l: "Departments onboarded", v: departments.join(", "), span: "col-span-2 sm:col-span-3" },
          ].map((c) => (
            <div key={c.l} className={`glass-card rounded-xl p-6 sm:p-5 ${c.span}`}>
              <p className="text-sm text-accent-400">
                {c.l}
              </p>
              <p className="mt-3 text-sm sm:text-base font-medium text-neutral-200">{c.v}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "gaps",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>02 / Training Gaps</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          What was holding them back
        </h3>
        <p className="mt-3 text-base font-normal text-neutral-200">
          Manual didn&apos;t scale
        </p>
        <div className="mt-5 sm:mt-4 flex flex-col divide-y divide-white/5">
          {[
            "Training assignment varied by branch, with no firm-wide consistency",
            "Content updates couldn't scale past a single branch",
            "Head office had no way to measure training quality across branches",
            "Every update meant duplicating effort across the entire firm",
          ].map((t, i) => (
            <div key={t} className="flex items-baseline gap-4 py-3.5 sm:py-2.5">
              <span className="text-lg font-medium tabular-nums text-accent-400 min-w-[2rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm sm:text-base text-neutral-300">{t}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "realisation",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>03 / Realisation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          The real problem
        </h3>
        <div className="mt-8 sm:mt-6 grid gap-4 sm:gap-3 sm:grid-cols-2">
          {[
            { h: "Scale broke consistency", p: "Certified in one branch didn't mean certified to the same bar in another" },
            { h: "No shared backbone", p: "Local strength existed, but nothing tied it together at the firm level" },
          ].map((c) => (
            <div key={c.h} className="glass-card rounded-xl p-6 sm:p-5">
              <h4 className="text-base sm:text-lg font-normal leading-tight text-accent-400">{c.h}</h4>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{c.p}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "system",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>04 / The System</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          Built to close every gap
        </h3>
        <ul className="mt-6 sm:mt-4 space-y-2.5 sm:space-y-2">
          {[
            "Unified IAM system across every branch",
            "Programme delivery and assessment tracked end to end",
            "Automated employee onboarding and team assignment",
            "A single platform spanning the entire organizational structure",
          ].map((t) => (
            <li key={t} className="flex items-start gap-3 glass-card rounded-xl px-5 py-3 sm:py-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
              <span className="text-sm sm:text-base text-neutral-300">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    key: "architecture",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>04 / The System</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          System architecture
        </h3>
        <div className="mt-5 sm:mt-4">
          <ClickableDiagram />
        </div>
      </div>
    ),
  },
  {
    key: "impact",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>05 / Impact</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          Reach and Scale
        </h3>
        <div className="mt-8 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { v: "11", l: "Countries covered" },
            { v: "24", l: "Branches operating to one standard" },
            { v: "480+", l: "Employees managed through one platform" },
          ].map((s) => (
            <div
              key={s.l}
              className="glass-card rounded-2xl p-3.5 sm:p-5 text-center flex flex-col items-center justify-center sm:justify-start"
            >
              <p className="font-medium tracking-tight text-3xl sm:text-4xl text-accent-400 tabular-nums">{s.v}</p>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-400">{s.l}</p>
            </div>
          ))}
          {/* The count reads like the number cards above and lines up with the first one */}
          <div className="glass-card grid grid-cols-[1fr_1.35fr] rounded-2xl sm:col-span-3 sm:grid-cols-3 sm:gap-3">
            <div className="flex flex-col items-center justify-center p-3.5 text-center sm:p-5">
              <p className="font-medium tracking-tight text-3xl sm:text-4xl text-accent-400 tabular-nums">{departments.length}</p>
              <p className="mt-1.5 text-balance text-xs sm:text-sm text-neutral-400">Departments onboarded</p>
            </div>
            <ul className="my-2 flex flex-col justify-center divide-y divide-neutral-500/20 border-l border-neutral-500/30 px-4 sm:col-span-2 sm:my-3 sm:px-6">
              {departments.map((d) => (
                <li key={d} className="py-2 text-sm font-medium text-neutral-200 sm:py-2.5 sm:text-base">{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  ctaSlide,
];
