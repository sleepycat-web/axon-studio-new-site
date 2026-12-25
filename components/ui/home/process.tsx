"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const steps = [
  {
    title: "Discovery",
    block: "bg-white/[0.06] lg:min-h-[300px]",
    text: "We learn your business, your goals and the challenges you need solved.",
  },
  {
    title: "Process mapping",
    block: "bg-white/[0.1] lg:min-h-[380px]",
    text: "We document workflows, define SOPs and identify automation opportunities.",
  },
  {
    title: "System development",
    block: "bg-white/[0.15] lg:min-h-[460px]",
    text: "We build software around your SOPs and critical business operations.",
  },
  {
    title: "Deployment",
    block: "bg-mint text-black lg:min-h-[540px]",
    text: "We implement the system, train your team, and ensure adoption.",
  },
];

/** The case studies come right after this section on every page that uses it */
export default function Process() {
  return (
    <section className="bg-neutral-925 py-24 text-white sm:py-32">
      <div className="site-container">
        {/* On desktop the steps climb like stairs, and the heading sits in the space above the low ones */}
        <div className="relative">
          <h2 className="display-lg lg:absolute lg:left-0 lg:top-0">How we work</h2>
          <MotionConfig reducedMotion="user">
            <motion.ol
              initial="low"
              whileInView="up"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-12 grid gap-3 sm:mt-16 lg:mt-0 lg:grid-cols-4 lg:items-end lg:gap-4 lg:overflow-hidden"
            >
              {steps.map((step, i) => (
                <motion.li
                  key={step.title}
                  variants={{ low: { y: 40 + i * 40 }, up: { y: 0 } }}
                  transition={{ duration: 0.9, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex gap-6 rounded-3xl p-6 sm:gap-10 sm:p-8 lg:flex-col lg:justify-between lg:gap-8 lg:p-6 xl:p-8 ${step.block}`}
                >
                  <span aria-hidden="true" className="w-8 shrink-0 text-5xl font-medium leading-[0.9] tracking-[-0.05em] sm:w-12 sm:text-6xl xl:text-7xl xl:leading-[0.9]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium leading-8 tracking-[-0.02em] sm:text-[28px]">{step.title}</h3>
                    <p className={`mt-2 max-w-md text-pretty text-lg leading-7 ${i === steps.length - 1 ? "text-black/75" : "text-neutral-300"}`}>{step.text}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </MotionConfig>
        </div>

        <a href="#case-study" className="group mt-12 flex flex-col gap-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="block text-xl font-medium leading-7 sm:text-2xl sm:leading-8">4 case studies that followed these steps</span>
            <span className="mt-1 block text-base leading-6 text-neutral-400">Consulting, hospitality, education and coaching</span>
          </span>
          <span className="btn-premium btn-lg shrink-0 gap-2 self-start group-hover:!bg-[var(--button-hover)] sm:self-auto">
            See the case studies
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </section>
  );
}
