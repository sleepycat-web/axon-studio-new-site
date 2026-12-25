import React from "react";
import Image from "next/image";
import { COMPANY_METRICS } from "@/constants/metrics";

const title = ["We learn the business", "before we write the code"];

const stats = [
  { label: "Years of Axon Studio", value: COMPANY_METRICS.years },
  { label: "Projects delivered", value: COMPANY_METRICS.projects },
  { label: "Industries", value: COMPANY_METRICS.industriesServed },
  { label: "Countries", value: COMPANY_METRICS.countriesServed },
];

const problems = ["Broken systems", "Manual work", "Tools that do not talk to each other"];

export default function Mission() {
  return (
    <>
      <section className="text-white">
        <div className="site-container grid gap-10 pb-8 pt-32 sm:pb-24 sm:pt-36 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-12 lg:gap-y-0 lg:pt-32">
          <div className="lg:col-start-1 lg:row-start-2">
            <h1 className="text-balance text-[length:calc((100vw-32px)/11.3)] font-medium leading-[1.08] tracking-[-0.045em] sm:text-[min(8.6vw,72px)] sm:leading-none lg:text-[min(4.4vw,64px)]">
              {title.map((l, i) => (
                <React.Fragment key={l}>
                  <span className="line-mask"><span style={{ animationDelay: `${i * 90}ms` }}>{l}</span></span>{" "}
                </React.Fragment>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-7 text-neutral-300 sm:text-xl sm:leading-[30px] lg:mt-8">
              Axon Studio builds software around the way your team already works, then stays to train them and support it
            </p>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900 sm:aspect-[4/3] sm:rounded-3xl lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:aspect-[3/4]">
            <Image
              src="/assets/pages/about.webp"
              alt="City skyline at dusk with lit office windows"
              fill
              priority
              sizes="(min-width: 1440px) 514px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_70%]"
            />
          </div>

          <dl className="grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 lg:col-start-1 lg:row-start-3 lg:mt-20">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t border-white/[0.12] pt-5">
                <dt className="text-base text-neutral-400">{s.label}</dt>
                <dd className="text-5xl font-medium leading-none tracking-[-0.04em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="py-12 text-white sm:py-32">
        <div className="site-container">
          <h2 className="display-lg">Our mission</h2>
          <p className="mt-6 text-lg leading-7 text-neutral-300 sm:text-xl sm:leading-8">
            Growing businesses should not be held back by
          </p>
          <div className="mt-8 grid lg:grid-cols-[1fr_120px_1.2fr] xl:grid-cols-[1fr_160px_1.2fr]">
            <ul className="grid gap-3 lg:auto-rows-fr">
              {problems.map((p) => (
                <li
                  key={p}
                  className="flex items-center rounded-2xl border border-dashed border-white/25 px-6 py-5 text-xl font-medium leading-7 tracking-[-0.02em] text-neutral-300 sm:px-8 sm:text-2xl sm:leading-8"
                >
                  {p}
                </li>
              ))}
            </ul>

            {/* Three loose ends join into one line, sideways on desktop and straight down on phones */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              className="hidden h-full w-full text-accent-400 lg:block"
            >
              {["M0 16 C55 16 45 50 100 50", "M0 50 H100", "M0 84 C55 84 45 50 100 50"].map((d) => (
                <path key={d} d={d} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <span aria-hidden="true" className="mx-auto h-10 w-0.5 bg-accent-400 lg:hidden" />

            <div className="flex flex-col justify-between gap-10 rounded-3xl bg-accent-500 p-6 text-on-accent sm:p-10 lg:min-h-[380px]">
              <p className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                We turn that into one clear system that lets the business grow
              </p>
              <p className="max-w-lg text-lg leading-7 text-on-accent/85">
                The software is built for how you actually work, so your team never has to adapt to a generic product.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
