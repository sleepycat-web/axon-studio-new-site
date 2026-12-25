import React from "react";
import Image from "next/image";
import AgentsPreview from "./agents-preview";
import DashboardPreview from "./dashboard-preview";

const services = [
  {
    name: "Custom software",
    description:
      "We build the systems that run your business. Software platforms and internal tools designed around your SOPs, team, and operations.",
    // The desktop layout at every size, scaled down to fit. The frame outside already has the round corner and the outline
    visual: (
      <div className="w-[227.3%] origin-top-left scale-[0.44] sm:w-[153.9%] sm:scale-[0.65] lg:w-[1216px] lg:scale-75 [&>div]:rounded-none [&>div]:ring-0">
        <DashboardPreview full />
      </div>
    ),
    panel: "bg-neutral-875 text-white ring-1 ring-inset ring-white/[0.08]",
    text: "text-neutral-400",
  },
  {
    name: "AI automation systems",
    description:
      "We connect your tools and rebuild manual processes into automated workflows, so your team can focus on what grows the business.",
    // Drawn larger and scaled down, so more of the canvas fits
    visual: (
      <div className="h-[138.9%] w-[138.9%] origin-top-left scale-[0.72] sm:h-[133.4%] sm:w-[133.4%] sm:scale-75 lg:h-[123.2%] lg:w-[123.2%] lg:scale-[0.812]">
        <AgentsPreview />
      </div>
    ),
    panel: "bg-neutral-800 text-white ring-1 ring-inset ring-white/[0.08]",
    text: "text-neutral-400",
  },
  {
    name: "Web platforms",
    description:
      "Websites and SEO infrastructure that turn your online presence into a measurable growth channel that drives leads.",
    visual: (
      <Image
        src="/assets/websites/clayo.webp"
        alt="Clayo AI website with a phone showing a screened call"
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover object-left-top"
      />
    ),
    panel: "bg-neutral-750 text-white ring-1 ring-inset ring-white/[0.08]",
    text: "text-neutral-400",
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-24 sm:py-32">
      <div className="site-container">
        <h2 className="display-lg text-white">What we build</h2>

        {/* Each panel pins under the header and the next, lighter one slides over it */}
        <ul className="mt-12 flex flex-col gap-6 sm:mt-16">
          {services.map((service, i) => (
            <li
              key={service.name}
              className={`overflow-hidden rounded-3xl lg:sticky ${service.panel}`}
              style={{ top: 96 + i * 24 }}
            >
              <div className="grid lg:h-[600px] lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-5 lg:p-12">
                  <h3 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl">
                    {service.name}
                  </h3>
                  <p className={`max-w-md text-lg leading-7 ${service.text}`}>{service.description}</p>
                </div>
                <div className="relative h-[280px] sm:h-[440px] lg:col-span-7 lg:h-auto">
                  <div className="absolute bottom-0 left-6 right-0 top-2 overflow-hidden rounded-tl-2xl ring-1 ring-white/[0.14] shadow-[0_24px_64px_rgba(0,0,0,0.3)] sm:left-10 lg:left-0 lg:top-12">
                    {service.visual}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
