import React from "react";
import Link from "next/link";
import DashboardPreview from "./dashboard-preview";

export default function Hero() {
  return (
    <section id="hero" className="overflow-hidden text-white">
      <div className="site-container pb-8 pt-28 sm:pb-24 sm:pt-36 lg:pt-40">
        <h1 className="display-xl">
          <span className="line-mask"><span>We build the systems</span></span>{" "}
          <span className="line-mask"><span style={{ animationDelay: "90ms" }}>your business runs on</span></span>
        </h1>
        <div className="mt-5 flex flex-col gap-6 sm:mt-6 sm:gap-8 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-balance text-[length:min(4.1vw,18px)] leading-[1.55] text-neutral-300 sm:text-xl sm:leading-[30px]">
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

        <div className="mt-8 sm:mt-12 lg:mt-16">
          {/* Phones get the desktop layout, scaled down to fit */}
          <div className="[zoom:0.4] min-[380px]:[zoom:0.44] min-[420px]:[zoom:0.48] sm:hidden">
            <DashboardPreview full />
          </div>
          <div className="max-sm:hidden">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
