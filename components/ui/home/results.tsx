import React from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { COMPANY_METRICS } from "@/constants/metrics";
import Reveal from "../reveal";

const lead = [
  { value: COMPANY_METRICS.countriesServed, label: "Countries" },
  { value: COMPANY_METRICS.usersManaged, label: "Users on our systems" },
  { value: COMPANY_METRICS.employeesManaged, label: "Employees onboarded" },
];

const more = [
  { value: COMPANY_METRICS.projects, label: "Projects delivered" },
  { value: COMPANY_METRICS.industriesServed, label: "Industries" },
  { value: COMPANY_METRICS.ordersProcessed, label: "Orders processed" },
  { value: COMPANY_METRICS.reservationsProcessed, label: "Reservations handled" },
];

const tones = {
  blue: { cell: "bg-accent-500", text: "text-on-accent", muted: "text-on-accent/85", rule: "border-white/20 bg-white/20", button: "btn-white", title: <>Our work, <span className="inline-block">out in the world</span></> },
  mint: { cell: "bg-mint", text: "text-black", muted: "text-black/70", rule: "border-black/[0.14] bg-black/[0.14]", button: "btn-secondary", title: "Our track record" },
};

/** Blue on the home page, mint cream in the portfolio hero, where it sits under a blue block */
export const ResultsPanel = ({ tone = "blue" }: { tone?: keyof typeof tones }) => {
  const t = tones[tone];
  return (
    <div className={`overflow-hidden rounded-3xl ${t.cell} ${t.text}`}>
      <div className="flex flex-col gap-6 p-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-12">
        <h2 className="text-balance text-4xl font-medium leading-[1.04] tracking-[-0.035em] sm:text-6xl">
          {t.title}
        </h2>
        <a href="#case-study" className={`${t.button} btn-lg group shrink-0 gap-2 self-start lg:self-auto`}>
          See the case studies
          <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
      {/* 1px gaps over a lighter background draw the dividers */}
      <dl className={`grid grid-cols-2 gap-px border-t sm:grid-cols-12 ${t.rule}`}>
        {lead.map((m) => (
          <div key={m.label} className={`col-span-2 flex flex-col-reverse justify-end gap-3 px-6 py-5 sm:col-span-4 sm:py-8 lg:p-10 ${t.cell}`}>
            <dt className={`text-lg ${t.muted}`}>{m.label}</dt>
            <dd className="text-[56px] font-medium leading-none tracking-[-0.05em] sm:text-[min(6vw,88px)]">
              {m.value}
            </dd>
          </div>
        ))}
        {more.map((m) => (
          <div key={m.label} className={`flex flex-col-reverse justify-end gap-2 px-6 py-5 sm:col-span-6 sm:py-8 lg:col-span-3 lg:p-10 ${t.cell}`}>
            <dt className={`text-base leading-6 ${t.muted}`}>{m.label}</dt>
            <dd className="text-[32px] font-medium leading-none tracking-[-0.04em] sm:text-4xl xl:text-5xl">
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
    <section className="py-24 sm:py-32">
      <div className="site-container">
        <Reveal>
          <ResultsPanel />
        </Reveal>

        <div className="mt-16 flex flex-col items-start gap-8 sm:mt-24 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-4xl text-balance text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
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
