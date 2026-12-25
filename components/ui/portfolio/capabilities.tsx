import React from "react";
import {
  Bot,
  ChartColumn,
  CreditCard,
  Database,
  KeyRound,
  Layers,
  Plug,
  ShoppingBag,
  SquareKanban,
  Store,
  Warehouse,
  Workflow,
} from "lucide-react";
import Unbroken from "@/components/ui/unbroken";
import { AgentVisual, CrmVisual, RevenueVisual } from "./capability-visuals";

const capabilities = [
  {
    title: "Revenue\u00a0Infrastructure Systems",
    Visual: RevenueVisual,
    description:
      "Structured digital systems that eliminate operational chaos and unlock predictable revenue growth.",
    items: [
      { name: "Sales, booking and order management", icon: ShoppingBag },
      { name: "Franchise and multi-branch platforms", icon: Store },
      { name: "Digital payment infrastructure", icon: CreditCard },
      { name: "Reporting and analytics dashboards", icon: ChartColumn },
    ],
  },
  {
    title: "CRM, ERP and Internal Platforms",
    Visual: CrmVisual,
    description:
      "One system for your customers, orders, stock and staff, built around how your team works.",
    items: [
      { name: "Custom CRM and sales pipelines", icon: SquareKanban },
      { name: "ERP for service businesses", icon: Layers },
      { name: "Multi-branch, role-based access", icon: KeyRound },
      { name: "Inventory and supply chain automation", icon: Warehouse },
    ],
  },
  {
    title: "AI Automation and Infrastructure",
    Visual: AgentVisual,
    description:
      "AI agents and the infrastructure behind them, connected to the tools your team already uses.",
    items: [
      { name: "AI agents for sales, invoicing and support", icon: Bot },
      { name: "AI infrastructure and data pipelines", icon: Database },
      { name: "Workflow and process automation", icon: Workflow },
      { name: "API and system integrations", icon: Plug },
    ],
  },
];

/** Each row plays its drawing once, as it scrolls into view */
export default function Capabilities() {
  return (
    <section className="py-24 sm:py-32">
      <div className="site-container">
        <h2 className="display-lg">What we can build for you</h2>
        <div className="mt-12 flex flex-col gap-16 sm:mt-16 lg:gap-6">
          {capabilities.map(({ title, description, items, Visual }) => (
            <div key={title} className="grid gap-8 lg:grid-cols-12 lg:gap-16 lg:border-t lg:border-white/[0.12] lg:pt-6">
              <div className="lg:col-span-5 lg:flex lg:flex-col lg:pt-4">
                <h3 className="text-balance text-[clamp(28px,8.9vw,36px)] font-medium leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[clamp(34px,3.35vw,49px)]">
                  {title}
                </h3>
                <p className="mt-5 max-w-lg text-pretty text-lg leading-7 text-neutral-300">{description}</p>
                {/* One panel in four parts that ends level with the drawing. 1px gaps over a lighter background draw the dividers */}
                <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.12] bg-clip-padding lg:min-h-0 lg:flex-1">
                  {items.map(({ name, icon: Icon }) => (
                    <li key={name} className="flex flex-col justify-between gap-6 bg-neutral-900 p-4 text-base font-medium leading-[22px] text-white sm:p-5 lg:gap-2.5 lg:p-3.5 xl:p-5">
                      <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-neutral-400" />
                      <span className="text-pretty">
                        <Unbroken>{name}</Unbroken>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7">
                <Visual />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
