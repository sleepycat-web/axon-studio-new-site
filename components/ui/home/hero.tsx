import React from "react";
import Link from "next/link";
import DashboardPreview from "./dashboard-preview";

export default function Hero() {
  return (
    <section id="hero" className="overflow-hidden text-white">
      <div className="site-container pb-16 pt-32 sm:pb-24 sm:pt-36 lg:pt-40">
        <h1 className="display-xl">
          <span className="line-mask"><span>We build the systems</span></span>{" "}
          <span className="line-mask"><span style={{ animationDelay: "90ms" }}>your business runs on</span></span>
        </h1>
        <div className="mt-6 flex flex-col gap-8 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-balance text-lg leading-7 text-neutral-300 sm:text-xl sm:leading-[30px]">
            Software infrastructure designed around your SOPs and how your team
            actually works
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-premium btn-lg">
              Book a Call
            </Link>
            <Link href="/portfolio#work" className="inline-flex h-12 items-center rounded-[10px] border border-white/20 px-5 text-base font-medium transition-colors hover:border-white/30 hover:bg-neutral-750">
              View our work
            </Link>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
