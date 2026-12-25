import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { outcomes } from "@/components/ui/cta/cta1";
import type { CaseStudySlide } from "@/components/ui/portfolio/case-study-deck";

/** The last slide of every case study. The words and layout of the site's main call section,
    components/ui/cta/cta1.tsx, on the normal slide background with a neutral card */
export const ctaSlide: CaseStudySlide = {
  key: "cta",
  content: (
    <div className="grid gap-4 text-white md:grid-cols-[1.25fr_1fr] md:items-center md:gap-8 lg:gap-12">
      <div>
        <h3 className="text-[38px] font-medium leading-[0.96] tracking-[-0.05em] md:text-5xl md:leading-[0.96] lg:text-7xl lg:leading-[0.96] xl:text-[92px] xl:leading-[0.94]">
          Book a Call.
          <br />
          Leave with
          <br />
          <span className="text-accent-400">a plan</span>
        </h3>
        <Link
          href="/contact"
          draggable={false}
          className="group mt-4 inline-flex h-[52px] md:mt-6 md:h-14 items-center gap-3 rounded-2xl bg-[var(--cta-button)] pl-6 pr-5 text-lg font-medium text-[color:var(--cta-button-text)] transition-colors hover:bg-[var(--button-hover)] lg:mt-10 lg:h-16 lg:pl-8 lg:pr-7 lg:text-xl"
        >
          Book a Call
          <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="mt-2 text-sm leading-5 text-neutral-400 md:mt-3 md:text-base md:leading-6 lg:mt-4">Everyone who joins gets our playbook</p>
      </div>

      <div className="rounded-2xl border border-neutral-500/30 bg-neutral-800 px-5 py-3.5 md:p-5 lg:rounded-3xl lg:p-7">
        <h4 className="text-sm font-medium leading-5 text-neutral-400 md:text-base">What you walk away with</h4>
        <ol className="mt-2 md:mt-3">
          {outcomes.map((o, i) => (
            <li key={o.title} className="flex gap-4 border-t border-white/10 py-2 last:pb-0 md:py-3 lg:gap-5 lg:py-3.5">
              <span aria-hidden="true" className="w-4 shrink-0 text-base font-medium leading-5 tabular-nums text-accent-400 md:leading-6 lg:text-lg lg:leading-6">
                {i + 1}
              </span>
              <div>
                <h5 className="text-base font-medium leading-5 md:leading-6 tracking-[-0.01em] lg:text-lg lg:leading-6">{o.title}</h5>
                <p className="text-pretty text-[13px] leading-[18px] text-neutral-400 md:mt-0.5 md:text-sm md:leading-5">{o.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  ),
};
