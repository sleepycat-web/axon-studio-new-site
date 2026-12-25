import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WorkZoom from "@/components/ui/home/work-zoom";

type Project = {
  name: string;
  /** Live site, case study or project page. Without one, the card opens its picture full screen */
  href?: string;
  src: string;
  span: string;
  frame: string;
  image: string;
  sizes: string;
};

const wide = "(min-width: 1024px) 66vw, 100vw";
const narrow = "(min-width: 1024px) 50vw, 100vw";

/** Phones show only the projects without max-sm:hidden */
const projects: Project[] = [
  {
    name: "Clayo AI",
    href: "https://www.clayo.ai/",
    src: "/assets/websites/clayo.webp",
    span: "max-sm:hidden lg:col-span-8",
    frame: "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[600px] bg-neutral-900",
    image: "object-cover object-top",
    sizes: wide,
  },
  {
    name: "Diagnostic centre app",
    href: "/portfolio#diagnostic-centre",
    src: "/assets/projects/diagnostics/phone-route.webp",
    span: "lg:col-span-4",
    frame: "h-[520px] lg:h-[600px] bg-[#0b5f4c]",
    image: "phone",
    sizes: "212px",
  },
  {
    name: "TablePro",
    href: "https://tablepro.axonstudio.in/",
    src: "/assets/websites/tablepro-card.webp",
    span: "max-sm:hidden lg:col-span-5",
    frame: "aspect-[5/4] bg-neutral-950",
    image: "object-cover object-top",
    sizes: narrow,
  },
  {
    name: "Restaurant management platform",
    href: "#case-study-hospitality",
    src: "/assets/projects/tablepro/admin-panel.webp",
    span: "max-sm:-order-1 lg:col-span-7 lg:flex lg:flex-col",
    frame: "aspect-[4/3] lg:aspect-auto lg:flex-1 bg-neutral-950",
    image: "object-cover object-left-top",
    sizes: wide,
  },
  {
    name: "Chai Mine",
    href: "https://chaimine.com/",
    src: "/assets/websites/chai-mine.webp",
    span: "max-sm:hidden lg:col-span-7",
    frame: "aspect-video bg-neutral-950",
    image: "object-cover object-top",
    sizes: wide,
  },
  {
    name: "Agentic sales CRM",
    href: "/portfolio#agentic-crm",
    src: "/assets/projects/agentic-crm/workflow.webp",
    span: "lg:col-span-5 lg:flex lg:flex-col",
    frame: "aspect-[5/4] lg:aspect-auto lg:flex-1 bg-[#1a1e21]",
    image: "object-contain object-center",
    sizes: narrow,
  },
  {
    name: "Salon workforce management platform",
    href: "/portfolio#salon-booking",
    src: "/assets/projects/salon/appointments.webp",
    span: "lg:col-span-6",
    frame: "aspect-video bg-neutral-950",
    image: "object-cover object-left-top",
    sizes: narrow,
  },
  {
    name: "3 Hour Creator",
    href: "https://3hcreator.com/",
    src: "/assets/websites/3-hour-creator-home.webp",
    span: "lg:col-span-6",
    frame: "aspect-[4/3] lg:aspect-video",
    image: "object-cover object-top",
    sizes: narrow,
  },
];

/** The patient's booking screen with the staff member's pickup screen in front */
const Phones = ({ name, staff }: { name: string; staff: string }) => (
  <div className="absolute left-1/2 top-1/2 h-[550px] w-[362px] -translate-x-1/2 -translate-y-1/2 scale-[0.74] min-[380px]:scale-[0.88] lg:scale-[0.76] xl:scale-90 min-[1440px]:scale-[0.97]">
    {[
      { src: "/assets/projects/diagnostics/phone-cart.webp", alt: `${name}, customer cart and time slot`, at: "left-0 top-0" },
      { src: staff, alt: `${name}, staff pickup screen`, at: "bottom-0 right-0" },
    ].map((phone) => (
      <div key={phone.src} className={`absolute w-[212px] rounded-[30px] bg-neutral-950 p-[5px] shadow-[0_20px_48px_rgba(4,32,25,0.45)] ${phone.at}`}>
        <div className="overflow-hidden rounded-[25px] bg-white">
          {/* The status bar and home bar keep the app clear of the round corners */}
          <div className="grid h-[30px] grid-cols-[1fr_64px_1fr] items-center text-center text-[9px] font-semibold leading-none text-neutral-950" aria-hidden="true">
            <span>9:42</span>
            <i className="h-[18px] rounded-full bg-neutral-950" />
            <span>82%</span>
          </div>
          <Image src={phone.src} alt={phone.alt} width={1170} height={2484} sizes="212px" decoding="sync" className="h-auto w-full" />
          <div className="relative h-[18px]" aria-hidden="true">
            <i className="absolute bottom-[5px] left-1/2 h-[3px] w-[68px] -translate-x-1/2 rounded-full bg-neutral-950" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

/** The title's click area is stretched over the whole card */
const cardLink =
  "underline-offset-4 after:absolute after:inset-0 after:rounded-2xl group-hover:underline focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent-400";

const CardTitle = ({ name, href, src }: Project) => {
  if (!href) return <WorkZoom name={name} src={src} className={cardLink} />;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cardLink}>
        {name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("#")) return <a href={href} className={cardLink}>{name}</a>;
  return <Link href={href} className={cardLink}>{name}</Link>;
};

export default function Work() {
  return (
    <section className="bg-neutral-925 py-12 text-white sm:py-32">
      <div className="site-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-lg">Featured projects</h2>
          <Link
            href="/portfolio#work"
            className="inline-flex items-center gap-1 pb-2 text-lg font-medium underline decoration-white/30 underline-offset-8 transition-colors hover:decoration-white"
          >
            See all projects
            <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:mt-16 lg:grid-cols-12">
          {projects.map((p) => (
            <li key={p.name} className={`group relative ${p.span}`}>
              <div className={`relative overflow-hidden rounded-2xl ring-1 ring-inset ring-white/10 ${p.frame}`}>
                {p.image === "phone" ? (
                  <Phones name={p.name} staff={p.src} />
                ) : (
                  <Image
                    src={p.src}
                    alt={p.name}
                    fill
                    sizes={p.sizes}
                    decoding="sync"
                    className={p.image}
                  />
                )}
              </div>
              <h3 className="mt-5 text-xl font-medium leading-7">
                <CardTitle {...p} />
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
