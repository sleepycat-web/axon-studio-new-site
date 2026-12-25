"use client";
import React, { useEffect, useRef, useState } from "react";
import CaseStudyDeck from "@/components/ui/portfolio/case-study-deck";
import { hospitalitySlides } from "@/components/ui/portfolio/hospitality-case-study";
import { consultingSlides } from "@/components/ui/portfolio/consulting-case-study";
import { coachingSlides } from "@/components/ui/portfolio/coaching-case-study";
import { journalSlides } from "@/components/ui/portfolio/journal-case-study";

const tabs = [
  {
    key: "consulting",
    label: "Consulting",
    slides: consultingSlides,
    result: "Workforce training for 24 branches in 11 countries, run from one platform.",
  },
  {
    key: "hospitality",
    label: "Hospitality",
    slides: hospitalitySlides,
    result: "Doubled revenue while moving orders, bookings and billing onto one platform.",
  },
  {
    key: "education",
    label: "Education",
    slides: journalSlides,
    result: "An international journal run on one system, from submission to publication.",
  },
  {
    key: "coaching",
    label: "Coaching",
    slides: coachingSlides,
    result: "A doctor\u2019s expertise turned into booked discovery calls through a sales funnel.",
  },
] as const;

export default function CaseStudiesSection() {
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("consulting");
  const activeTab = tabs.find((t) => t.key === active)!;
  const sectionRef = useRef<HTMLElement>(null);

  // A link to #case-study-hospitality opens that tab and scrolls here
  useEffect(() => {
    const openFromHash = () => {
      const tab = tabs.find((t) => window.location.hash === `#case-study-${t.key}`);
      if (!tab) return;
      setActive(tab.key);
      sectionRef.current?.scrollIntoView();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // The address follows the open tab, so it can be copied and shared. It replaces the current history entry,
  // so the back button still leaves the page instead of stepping through tabs
  const openTab = (key: (typeof tabs)[number]["key"]) => {
    setActive(key);
    window.history.replaceState(null, "", `#case-study-${key}`);
  };

  return (
    <section id="case-study" ref={sectionRef} className="relative scroll-mt-8 py-12 sm:py-32">
      {/* Lets a link to the tab that is already open scroll here too, when the address does not change */}
      <span id={`case-study-${active}`} aria-hidden="true" className="absolute left-0 top-0 scroll-mt-8" />
      <div className="site-container">
        <h2 className="display-lg text-white">What changed for our clients</h2>
        <p className="mt-4 text-xl font-medium text-accent-400 sm:text-2xl">{tabs.length} case studies</p>

        {/* Four tabs in a row on phones. From tablet up each tab also carries its own result,
            so all four can be compared before opening one */}
        <div className="mt-6 grid grid-cols-4 gap-x-2 sm:mt-14 sm:grid-cols-1 sm:gap-x-4 sm:gap-y-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-x-5">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => openTab(t.key)}
              aria-pressed={active === t.key}
              className={`group flex flex-col items-start justify-start border-t-[3px] pt-3 text-left transition-colors duration-300 max-sm:pb-3 sm:pt-4 ${
                active === t.key ? "border-accent-400" : "border-white/10 hover:border-white/40"
              }`}
            >
              <span
                className={`text-[13px] font-medium tracking-[-0.02em] transition-colors duration-300 min-[360px]:text-[15px] sm:text-2xl ${
                  active === t.key ? "text-white" : "text-neutral-400 group-hover:text-white"
                }`}
              >
                {t.label}
              </span>
              <span
                className={`mt-2 text-base leading-6 transition-colors duration-300 max-sm:hidden xl:text-sm xl:leading-6 min-[1400px]:text-[15px] ${
                  active === t.key ? "text-neutral-300" : "text-neutral-500"
                }`}
              >
                {t.result}
              </span>
            </button>
          ))}
        </div>

        <CaseStudyDeck key={activeTab.key} slides={[...activeTab.slides]} />
      </div>
    </section>
  );
}
