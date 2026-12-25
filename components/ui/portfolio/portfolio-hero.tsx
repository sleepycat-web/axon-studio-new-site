import React from "react";
import { ArrowDown } from "lucide-react";
import { ResultsPanel } from "@/components/ui/home/results";

/** Each half of the headline is a block that leads to that kind of work */
const halves = [
  {
    title: "Software that runs businesses",
    href: "#work",
    link: "See the software",
    block: "bg-accent-500 text-on-accent",
    arrow: "bg-white text-black",
  },
  {
    title: "Websites that grow them",
    href: "#websites",
    link: "See the websites",
    block: "bg-accent-400 text-black",
    arrow: "bg-black text-white",
  },
];

export default function PortfolioHero() {
  return (
    <section className="text-white">
      <div className="site-container pb-16 pt-24 sm:pb-24 sm:pt-28">
        <h1 className="sr-only">Software that runs businesses. Websites that grow them.</h1>
        <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:gap-4">
          {halves.map((half, i) => (
            <a
              key={half.href}
              href={half.href}
              className={`group flex flex-col justify-between gap-5 rounded-3xl p-6 sm:p-8 lg:min-h-[340px] lg:p-10 ${half.block}`}
            >
              <span className="line-mask">
                <span
                  className="text-balance text-[44px] font-medium leading-[0.96] tracking-[-0.05em] sm:text-7xl lg:text-[clamp(56px,5.5vw,82px)]"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  {half.title}
                </span>
              </span>
              <span className="flex justify-end">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full sm:h-14 sm:w-14 ${half.arrow}`}>
                  <ArrowDown size={24} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1" />
                </span>
                <span className="sr-only">{half.link}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-3 lg:mt-4">
          <ResultsPanel tone="mint" />
        </div>
      </div>
    </section>
  );
}
