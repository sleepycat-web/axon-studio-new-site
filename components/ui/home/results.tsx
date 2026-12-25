import React from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { COMPANY_METRICS } from "@/constants/metrics";
import Reveal from "../reveal";

/** `short` is the label on phones, where the three share one row */
const lead = [
  { value: COMPANY_METRICS.countriesServed, label: "Countries", phone: "grow pr-1.5 max-[439px]:grow-[99]" },
  { value: COMPANY_METRICS.usersManaged, label: "Users on our systems", short: "Users managed", phone: "grow pr-1.5 max-[439px]:grow-[99]" },
  { value: COMPANY_METRICS.employeesManaged, label: "Employees onboarded", phone: "grow pr-2.5" },
];

const more = [
  { value: COMPANY_METRICS.projects, label: "Projects delivered" },
  { value: COMPANY_METRICS.industriesServed, label: "Industries" },
  { value: COMPANY_METRICS.ordersProcessed, label: "Orders processed" },
  { value: COMPANY_METRICS.reservationsProcessed, label: "Reservations handled" },
];

const tones = {
  blue: { cell: "bg-accent-500", text: "text-on-accent", muted: "text-on-accent/85", rule: "border-white/20 bg-white/20", button: "btn-white",
    head: "items-center justify-between sm:flex-col sm:items-stretch sm:justify-start",
    phone: "max-sm:!w-12 max-sm:!rounded-full max-sm:!p-0",
    words: "max-sm:sr-only",
    title: <>Our work, <span className="inline-block">out in the world</span></> },
  mint: { cell: "bg-mint", text: "text-black", muted: "text-black/70", rule: "border-black/[0.14] bg-black/[0.14]", button: "btn-secondary",
    head: "flex-col items-start sm:items-stretch",
    phone: "max-sm:!h-auto max-sm:!border-0 max-sm:!bg-transparent max-sm:!p-0 max-sm:!text-black max-sm:underline max-sm:decoration-black/30 max-sm:underline-offset-8",
    words: "",
    title: "Our track record" },
};

/** Blue on the home page, mint cream in the portfolio hero, where it sits under a blue block */
export const ResultsPanel = ({ tone = "blue" }: { tone?: keyof typeof tones }) => {
  const t = tones[tone];
  return (
    <div className={`overflow-hidden rounded-3xl ${t.cell} ${t.text}`}>
      <div className={`flex gap-3 px-4 py-7 sm:gap-6 sm:p-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-12 ${t.head}`}>
        <h2 className="text-balance text-[length:min(9vw,36px)] font-medium leading-[1.04] tracking-[-0.035em] sm:text-6xl">
          {t.title}
        </h2>
        <a href="#case-study" className={`${t.button} btn-lg group relative shrink-0 gap-2 ${t.phone} sm:self-start lg:self-auto`}>
          <span className={t.words}>See the case studies</span>
          <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
          {t.words && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-full z-10 mt-1.5 whitespace-nowrap rounded-lg bg-black px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-focus-visible:opacity-100 sm:hidden [@media(hover:hover)]:group-hover:opacity-100"
            >
              Case studies
            </span>
          )}
        </a>
      </div>
      {/* 1px gaps over a lighter background draw the dividers. On phones each cell starts at the width of its
          text, and Countries and Users share what is left. Employees drops to its own line on the narrowest screens */}
      <dl className={`flex flex-wrap gap-px border-t sm:grid sm:grid-cols-12 ${t.rule}`}>
        {lead.map((m) => (
          <div key={m.label} className={`${m.phone} flex flex-col-reverse justify-end gap-1.5 py-5 pl-4 sm:col-span-4 sm:gap-3 sm:px-6 sm:py-8 lg:p-10 ${t.cell}`}>
            <dt className={`text-[length:min(3.2vw,12.5px)] leading-4 max-[359px]:text-[12.5px] max-sm:whitespace-nowrap sm:text-lg ${t.muted}`}>
              {m.short ? (
                <>
                  <span className="sm:hidden">{m.short}</span>
                  <span className="max-sm:hidden">{m.label}</span>
                </>
              ) : (
                m.label
              )}
            </dt>
            <dd className="text-[length:min(7.4vw,40px)] font-medium leading-none tracking-[-0.05em] sm:text-[min(6vw,88px)]">
              {m.value}
            </dd>
          </div>
        ))}
        {more.map((m) => (
          <div key={m.label} className={`flex grow basis-[calc(50%-0.5px)] flex-col-reverse justify-end gap-1 py-4 pl-4 pr-2 sm:col-span-6 sm:gap-2 sm:px-6 sm:py-8 lg:col-span-3 lg:p-10 ${t.cell}`}>
            <dt className={`text-[12.5px] leading-4 sm:text-base sm:leading-6 ${t.muted}`}>{m.label}</dt>
            <dd className="text-2xl font-medium leading-none tracking-[-0.04em] sm:text-4xl xl:text-5xl">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const Results = () => {
  return (
    <section className="py-12 sm:py-32">
      <div className="site-container">
        <Reveal>
          <ResultsPanel />
        </Reveal>

        <div className="mt-10 flex flex-col items-start gap-6 sm:mt-24 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-4xl text-balance text-[length:min(6.3vw,30px)] font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            We learn how your business actually runs, then build the systems that run it better.
          </p>
          <Link href="/about" className="btn-secondary btn-lg shrink-0">
            Read about us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Results;
