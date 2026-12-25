"use client";
import React from "react";
import type { CaseStudySlide } from "@/components/ui/portfolio/case-study-deck";
import { ctaSlide } from "@/components/ui/portfolio/case-study-cta";
import { ClickableDiagram, ClickableShot } from "@/components/ui/portfolio/case-study-figure";
import {
  JournalSystemDiagram,
  JournalProcessDiagram,
} from "@/components/ui/portfolio/case-study-diagrams";

const SlideKicker = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-medium text-accent-400">
    {children}
  </span>
);

const liveShots = [
  { src: "/assets/projects/journal/home.webp", label: "Journal homepage" },
  { src: "/assets/projects/journal/issue-archive.webp", label: "Issue archive" },
  { src: "/assets/projects/journal/special-issue.webp", label: "Special issue" },
  { src: "/assets/projects/journal/article.webp", label: "Article page" },
];

const editorShots = [
  { src: "/assets/projects/journal/editor-dashboard.webp", label: "Active submissions" },
  { src: "/assets/projects/journal/editor-review.webp", label: "Peer review" },
];

export const journalSlides: CaseStudySlide[] = [
  {
    key: "intro",
    content: (
      <div className="flex flex-col items-start justify-center h-full">
        <SlideKicker>Education</SlideKicker>
        <h3 className="mt-5 sm:mt-4 max-w-5xl text-balance text-[length:min(6vw,30px)] font-medium leading-[1.08] tracking-[-0.035em] sm:text-6xl">
          An end-to-end <span className="text-accent-400">management system</span> for an
          international business journal
        </h3>
        <p className="mt-5 sm:mt-4 max-w-xl text-base sm:text-lg text-neutral-400 leading-relaxed">
          How we took a journal off email and onto a system that runs every manuscript from
          submission to publication.
        </p>
        <div className="mt-8 sm:mt-6 flex flex-wrap gap-3">
          {[
            { l: "Service", v: "Editorial workflow automation" },
            { l: "Market", v: "International" },
            { l: "Industry", v: "Education" },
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
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">Business overview</h3>
        <div className="mt-8 sm:mt-6 grid gap-4 sm:gap-3 sm:grid-cols-3">
          {[
            { l: "Type", v: "Academic journal" },
            { l: "Audience", v: "Researchers and academics worldwide" },
            { l: "Model", v: "Open access, bi-annual, double-anonymous review" },
          ].map((c) => (
            <div key={c.l} className="glass-card rounded-xl p-6 sm:p-5">
              <p className="text-sm text-accent-400">{c.l}</p>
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
        <SlideKicker>02 / Editorial Gaps</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          What was holding them back
        </h3>
        <p className="mt-3 text-base font-normal text-neutral-200">The inbox didn&apos;t scale</p>
        <div className="mt-5 sm:mt-4 flex flex-col divide-y divide-white/5">
          {[
            "Submissions and author emails scattered across inboxes",
            "No live status on manuscripts, so editors had to chase to find out",
            "Reviewer invites, reminders and decisions chased by hand",
            "No audit trail of who reviewed, decided or edited a manuscript",
            "No searchable archive or tracked indexing for published papers",
          ].map((t, i) => (
            <div key={t} className="flex items-baseline gap-4 py-3 sm:py-2">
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
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">The real problem</h3>
        <div className="mt-8 sm:mt-6 grid gap-4 sm:gap-3 sm:grid-cols-2">
          {[
            {
              h: "Publishing is a workflow",
              p: "Every manuscript moves through the same stages, and each stage needs an owner and a record",
            },
            {
              h: "Credibility lives in the archive",
              p: "Authors and readers judge a journal by how its issues and articles are presented, and by whether its emails reach an inbox",
            },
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
    key: "implementation",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          How the system is structured
        </h3>
        <ul className="mt-6 sm:mt-4 space-y-2.5 sm:space-y-2">
          {[
            "Online submission with status tracking, then double-anonymous peer review with reviewer invitations, forms and decisions",
            "Role-based dashboards for editors, reviewers and authors",
            "Copyediting and production through to published articles and PDFs",
            "Public journal website with 48 existing papers migrated into two published issues",
            "Workflow emails written for every stage, sent from one editor identity",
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
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">System architecture</h3>
        <div className="mt-5 sm:mt-4">
          <ClickableDiagram render={(className) => <JournalSystemDiagram className={className} />} />
        </div>
      </div>
    ),
  },
  {
    key: "process",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          From submission to archive
        </h3>
        <div className="mt-5 sm:mt-4">
          <ClickableDiagram render={(className) => <JournalProcessDiagram className={className} />} />
        </div>
      </div>
    ),
  },
  {
    key: "custom-builds",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-5xl mx-auto">
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">
          What we added for the journal
        </h3>
        {/* On wide screens the cards share their rows, so headings, results and details line up across all three.
            On smaller ones each card is a full-width row */}
        <div className="mt-5 lg:mt-7 grid gap-3 lg:grid-cols-3 lg:grid-rows-[repeat(3,auto)] lg:gap-x-4 lg:gap-y-0">
          {[
            {
              t: "Payments",
              h: "Simple author payments",
              p: "Nothing goes live until payment is confirmed.",
              d: ["Authors pay the publication fee by UPI or PayPal", "The editor confirms it in the system"],
            },
            {
              t: "Communication",
              h: "Professional communication",
              p: "Authors always know what happens next.",
              d: ["A clear, branded email at every stage", "One editor identity, so messages reach inboxes"],
            },
            {
              t: "Publication",
              h: "Globally discoverable research",
              p: "Every paper has its own open-\u2060access page in a searchable archive.",
              d: [
                "Indexed in 28 databases, including Google Scholar, SSRN and WorldCat",
                "Editorial team profiles and a Call for Papers",
              ],
            },
          ].map((c) => (
            <div
              key={c.t}
              className="glass-card rounded-xl p-4 lg:p-6 sm:max-lg:grid sm:max-lg:grid-cols-[2fr_3fr] sm:max-lg:gap-x-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid"
            >
              <div className="sm:max-lg:row-span-2">
                <p className="text-sm text-accent-400">{c.t}</p>
                <h4 className="mt-1 lg:mt-2 text-balance text-base lg:text-lg font-medium leading-snug tracking-tight text-white">{c.h}</h4>
              </div>
              <p className="mt-1 sm:mt-0 lg:mt-2 text-balance text-sm lg:text-base lg:leading-relaxed text-neutral-300">{c.p}</p>
              <ul className="mt-2 lg:mt-5 space-y-1 lg:space-y-2 lg:border-t lg:border-neutral-500/30 lg:pt-5">
                {c.d.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-[13px] leading-5 lg:text-sm lg:leading-relaxed text-neutral-400">
                    <span className="mt-[7px] lg:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                    <span className="text-balance">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "editor-screens",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-4xl mx-auto">
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">Editor dashboard</h3>
        <div className="mt-6 sm:mt-5 grid gap-4 sm:grid-cols-2 sm:gap-3">
          {editorShots.map((s, i) => (
            <ClickableShot
              key={s.src}
              shot={s}
              index={i}
              allShots={editorShots}
              aspect="aspect-[16/9]"
              sizes="(max-width: 640px) 90vw, 440px"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "live-journal",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-3xl mx-auto">
        <SlideKicker>04 / Implementation</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">The live journal</h3>
        <div className="mt-6 sm:mt-5 grid grid-cols-2 gap-3 w-full max-w-xl mx-auto">
          {liveShots.map((s, i) => (
            <ClickableShot
              key={s.src}
              shot={s}
              index={i}
              allShots={liveShots}
              aspect="aspect-[16/9]"
              sizes="(max-width: 640px) 45vw, 360px"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "impact",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-4xl mx-auto">
        <SlideKicker>05 / Impact</SlideKicker>
        <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight">Reach and Scale</h3>
        <div className="mt-8 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { v: "48", l: "Papers published", d: "Across 2 issues, all searchable in one public archive" },
            { v: "7", l: "Editorial board members", d: "Led by 2\nmanaging editors" },
            { v: "28", l: "Indexing databases", d: "Carrying the journal, so published research gets found" },
          ].map((s) => (
            <div
              key={s.l}
              className="glass-card rounded-2xl p-5 sm:py-7 text-center flex flex-col items-center justify-start"
            >
              <p className="font-medium tracking-tight text-3xl sm:text-5xl text-accent-400 tabular-nums">{s.v}</p>
              <p className="mt-2 sm:mt-4 text-sm sm:text-base font-medium text-neutral-200">{s.l}</p>
              <p className="mt-1 text-balance sm:whitespace-pre-line text-xs sm:text-sm leading-relaxed text-neutral-400">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  ctaSlide,
];
