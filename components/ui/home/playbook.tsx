import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import Reveal from "../reveal";

export default function Playbook() {
  return (
    <section id="playbook" className="scroll-mt-16 pb-12 sm:pb-32">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-3xl border border-white/[0.12] bg-neutral-900 text-white lg:grid-cols-12">
          <div className="flex flex-col items-start p-6 sm:p-12 lg:col-span-7 lg:p-16">
            <h2 className="text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              The playbook we use to build and fix software
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-7 text-neutral-400">
              A working checklist for auditing the systems your business runs on. We share it free with everyone who joins a discovery call.
            </p>
            <Link href="/contact" className="btn-premium btn-lg mt-10">
              Get the playbook
            </Link>
          </div>
          <div className="relative min-h-[340px] sm:min-h-[460px] lg:col-span-5" aria-hidden="true">
            <Reveal stillOnPhones className="absolute left-1/2 top-4 w-[280px] -translate-x-1/2 sm:w-[380px] lg:left-4 lg:top-16 lg:w-[350px] xl:w-[400px] min-[1440px]:w-[440px] lg:translate-x-0">
              <div className="flex aspect-[3/4] rotate-[4deg] flex-col rounded-md bg-neutral-200 p-7 text-neutral-950 sm:shadow-[0_32px_64px_rgba(0,0,0,0.28)] sm:p-10">
                <p className="text-[54px] font-medium leading-[0.92] tracking-[-0.055em] sm:text-[72px] lg:text-[64px] xl:text-[76px] min-[1440px]:text-[84px]">SOP to Software</p>
                <p className="mt-6 text-balance text-base font-medium leading-[1.35] tracking-[-0.01em] sm:mt-8 sm:text-[22px]">
                  What every service business should demand before building software
                </p>
                {/* Matches the PDF people receive */}
                <p className="mt-5 flex items-center gap-1.5 text-sm leading-5 text-neutral-950/65 sm:mt-7 sm:gap-2 sm:text-lg sm:leading-6">
                  <FileText strokeWidth={1.5} className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                  13 pages
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
