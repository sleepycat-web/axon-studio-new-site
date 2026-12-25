import React from "react";

const values = [
  {
    name: "Operations first",
    description:
      "We start with how your business runs. Before we design or build anything, we map your workflows, document your SOPs and find where time and money are being lost.",
  },
  {
    name: "Built to grow",
    description:
      "Every system is engineered with growth in mind. Whether volume rises tenfold or you open your next location, the platform expands with you.",
  },
  {
    name: "Long-term partnership",
    description:
      "We stay close through deployment, train your team and remain available as the business changes. Many client relationships started with a single project and are still going.",
  },
  {
    name: "Reliability and ownership",
    description:
      "Billing, bookings, inventory and daily operations run on what we build. We take that seriously and engineer for stability over the long term.",
  },
];

export default function Values() {
  return (
    <section className="border-t border-white/[0.12] py-24 text-white sm:py-32">
      <div className="site-container">
        <h2 className="display-lg">What we stand for</h2>
        <dl className="mt-12 border-b border-white/[0.12] sm:mt-16">
          {values.map((v) => (
            <div key={v.name} className="grid gap-3 border-t border-white/[0.12] py-8 lg:grid-cols-12 lg:gap-16 lg:py-10">
              <dt className="text-2xl font-medium leading-8 tracking-[-0.02em] sm:text-4xl sm:leading-[44px] lg:col-span-5">{v.name}</dt>
              <dd className="max-w-2xl text-lg leading-7 text-neutral-400 lg:col-span-7">{v.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
