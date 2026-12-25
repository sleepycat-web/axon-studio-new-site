"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Clock, Globe, Video } from "lucide-react";
import { useCalendlyEventListener } from "react-calendly";
import { EmailButton, SocialButtons } from "@/components/ui/contact-links";
import Navbar from "@/components/ui/layout/header";
import Footer from "@/components/ui/layout/footer";

const CALENDLY_URL = "https://calendly.com/axon-studio/meet";

const InlineWidget = dynamic(() => import("react-calendly").then((m) => m.InlineWidget), {
  ssr: false,
});

const outcomes = [
  { title: "A full operations audit", text: "The bottlenecks, the workarounds and the reasons behind them" },
  { title: "A systems plan", text: "The systems to build, the tasks to automate and the tools to keep" },
  { title: "An itemised estimate", text: "A clear cost for each part of the work" },
  { title: "Our SOP to Software playbook", text: "Years of building business systems, in a checklist you keep" },
];

const callDetails = [
  { text: "30 minutes", Icon: Clock },
  { text: "Video call", Icon: Video },
  { text: "Shown in your time zone", Icon: Globe },
];

export default function ContactPage() {
  useCalendlyEventListener({
    onEventScheduled: () => {
      fetch("/api/saveMeeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      }).catch((error) => console.error("Error:", error));
    },
  });

  return (
    <div className="bg-neutral-950">
      <Navbar />
      <section className="text-white">
        <div className="site-container grid gap-12 pb-16 pt-32 sm:pb-24 sm:pt-36 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:pt-40">
          <div className="lg:col-span-5">
            <h1 className="display-lg">Book a Call</h1>
            <p className="mt-6 max-w-md text-lg leading-7 text-neutral-300 sm:text-xl sm:leading-[30px]">
              Tell us what you are building or what is slowing you down. We will tell you how we would fix it.
            </p>
          </div>

          <div className="w-full lg:col-span-7 lg:row-span-2 lg:max-w-[600px] lg:justify-self-end">
            <ul className="mb-4 flex flex-wrap gap-x-8 gap-y-3">
              {callDetails.map(({ text, Icon }) => (
                <li key={text} className="flex items-center gap-2.5 text-base text-neutral-300">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="text-neutral-400" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="booking-calendar h-[620px] overflow-hidden rounded-2xl border border-white/[0.12] bg-neutral-900 sm:h-[760px]">
              <InlineWidget
                url={CALENDLY_URL}
                pageSettings={{ hideGdprBanner: true, hideEventTypeDetails: true }}
                styles={{ height: "100%", width: "100%", minWidth: 0 }}
              />
            </div>
            <p className="mt-4 text-base text-neutral-400">
              Calendar not loading?{" "}
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-white underline underline-offset-4 transition-colors hover:text-neutral-300">
                Open it in a new tab
              </a>
            </p>
          </div>

          {/* Phones: calendar, contact buttons, then the list. Desktop: list and buttons under the intro */}
          <div className="flex flex-col gap-12 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:gap-6">
            <div>
              <h2 className="text-base font-medium leading-6 text-neutral-400">What you walk away with</h2>
              <ol className="mt-4 max-w-xl">
                {outcomes.map(({ title, text }, i) => (
                  <li key={title} className="flex gap-5 border-t border-white/[0.12] py-3.5">
                    <span aria-hidden="true" className="w-4 shrink-0 text-lg font-medium leading-6 tabular-nums text-accent-400">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium leading-6">{title}</h3>
                      <p className="mt-0.5 text-pretty text-base leading-6 text-neutral-400">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="order-first grid max-w-xl grid-cols-2 gap-2 lg:order-none [&>:first-child]:col-span-2">
              <EmailButton />
              <SocialButtons />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
