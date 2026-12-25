import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Also used by the last slide of each case study */
export const outcomes = [
  {
    title: "A full operations audit",
    text: "The bottlenecks, the workarounds and the reasons behind them",
  },
  {
    title: "A systems plan",
    text: "The systems to build, the tasks to automate and the tools to keep",
  },
  {
    title: "An itemised estimate",
    text: "A clear cost for each part of the work",
  },
  {
    title: "Our SOP to Software playbook",
    text: "Years of building business systems, in a checklist you keep",
  },
];

/** The one full colour section on a dark site, so the call is impossible to miss */
export default function Cta1() {
  return (
    <section className="bg-accent-500 text-on-accent">
      <div className="site-container grid gap-12 py-12 sm:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="text-[56px] font-medium leading-[0.94] tracking-[-0.055em] sm:text-[104px] xl:text-[min(9.4vw,136px)]">
            Book a Call.
            <br />
            Leave with
            <br />
            a plan
          </h2>
          <Link
            href="/contact"
            className="group mt-10 inline-flex h-16 items-center gap-4 rounded-2xl bg-[var(--cta-button)] pl-7 pr-6 text-xl font-medium text-[color:var(--cta-button-text)] transition-colors hover:bg-[var(--button-hover)] sm:mt-12 sm:h-20 sm:pl-10 sm:pr-8 sm:text-2xl"
          >
            Book a Call
            <ArrowRight size={26} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-4 text-base leading-6 text-on-accent">Everyone who joins gets our playbook</p>
        </div>

        <div className="rounded-3xl bg-[var(--cta-card)] p-6 text-on-accent-card sm:p-10 lg:col-span-5">
          <h3 className="text-lg font-medium text-on-accent-card/75">What you walk away with</h3>
          <ol className="mt-4">
            {outcomes.map(({ title, text }, i) => (
              <li key={title} className="flex gap-6 border-t border-on-accent-card/[0.16] py-5 last:pb-0 sm:py-6 sm:gap-8">
                <span aria-hidden="true" className="w-6 shrink-0 text-xl font-medium leading-7 tabular-nums text-accent-500 sm:text-2xl sm:leading-8">
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-xl font-medium leading-7 tracking-[-0.01em] sm:text-2xl sm:leading-8">{title}</h4>
                  <p className="mt-1 text-base leading-6 text-on-accent-card/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
