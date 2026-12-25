import React from "react";
import {
  ArrowLeftRight,
  Boxes,
  ChevronsUpDown,
  Download,
  Factory,
  FileCheck,
  Landmark,
  LayoutGrid,
  ScrollText,
  Search,
  ShoppingCart,
  Truck,
  Users,
} from "lucide-react";
import { cn } from "../../../utils/cn";

/* An example of the kind of system we build, for an industrial group with offices in several regions.
   The company, people and figures are sample data. Totals are worked out from the weekly revenue. */

const navGroups = [
  { items: [{ label: "Overview", icon: LayoutGrid, active: true }] },
  {
    title: "Finance",
    items: [
      { label: "General ledger", icon: Landmark },
      { label: "Intercompany", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Procurement", icon: ShoppingCart, count: "27" },
      { label: "Production", icon: Factory },
      { label: "Inventory", icon: Boxes },
      { label: "Logistics", icon: Truck },
    ],
  },
  {
    title: "Governance",
    items: [
      { label: "Approvals", icon: FileCheck, count: "8" },
      { label: "Workforce", icon: Users },
      { label: "Audit log", icon: ScrollText },
    ],
  },
];

/** Revenue per week in thousands, 52 weeks from December 29, 2025 */
const actual = [
  612, 748, 803, 771, 846, 792, 818, 764, 881, 835, 779, 902, 948, 741, 786, 853, 809, 877, 824, 768, 861, 912, 843, 795, 887,
  971, 758, 731, 802, 779, 826, 744, 713, 762, 798, 869, 921, 884, 996, 858, 897, 942, 873, 915, 989, 934, 868, 1012, 797, 954,
  1038, 926,
];
/** The plan is set per quarter, 13 weeks each */
const plan = [780, 825, 810, 910].flatMap((week) => Array<number>(13).fill(week));
const FOCUS = 38;
const axis = [
  { week: 0, label: "Jan" },
  { week: 13, label: "Apr" },
  { week: 26, label: "Jul" },
  { week: 39, label: "Oct" },
  { week: 51, label: "Dec" },
];

const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const millions = (thousands: number) => `$${(thousands / 1000).toFixed(1)}M`;
const usd = (thousands: number) => `$${thousands},000`.replace(/(\d)(\d{3}),000$/, "$1,$2,000");
const versus = (now: number, before: number) => {
  const p = (now / before - 1) * 100;
  return `${p < 0 ? "−" : "+"}${Math.abs(p).toFixed(1)}%`;
};
const revenue = sum(actual);
const planned = sum(plan);

const stats = [
  { label: "Revenue", value: millions(revenue), change: versus(revenue, planned), note: "vs plan" },
  { label: "Operating margin", value: "14.3%", change: "+0.9 pts", note: "vs last year" },
  { label: "Order backlog", value: "$6.8M", change: "+4.7%", note: "vs last quarter" },
  { label: "On-time delivery", value: "93.8%", change: "−1.2 pts", note: "vs last quarter" },
];

/** Each region's share of the revenue and of the plan */
const regions = [
  { name: "North America", entities: "4 entities", share: 0.437, planShare: 0.424 },
  { name: "Europe", entities: "2 entities", share: 0.271, planShare: 0.279 },
  { name: "Asia Pacific", entities: "2 entities", share: 0.186, planShare: 0.181 },
  { name: "Middle East", entities: "1 entity", share: 0.106, planShare: 0.116 },
];

const approvals = [
  { id: "PO-104882", supplier: "Precision tooling, line 4", entity: "Germany", owner: "I. Lindqvist", stage: "Finance review", total: "$148,600" },
  { id: "PO-104879", supplier: "Ocean freight, Q1 contract", entity: "Singapore", owner: "M. Tanaka", stage: "Legal review", total: "$92,350" },
  { id: "PO-104871", supplier: "Control systems upgrade", entity: "United States", owner: "R. Bennett", stage: "Approved", total: "$67,480" },
  { id: "PO-104866", supplier: "Steel coil, 60 t", entity: "Netherlands", owner: "S. de Vries", stage: "Declined", total: "$54,120" },
  { id: "PO-104860", supplier: "Warehouse racking", entity: "UAE", owner: "L. Haddad", stage: "Approved", total: "$18,975" },
];

const workflows = [
  { name: "Invoice matching", detail: "1,273 of 1,286 matched", state: "13 to review" },
  { name: "Intercompany close", detail: "7 of 9 entities", state: "On schedule" },
  { name: "Supplier onboarding", detail: "5 in progress", state: "On schedule" },
  { name: "Demand forecast", detail: "Updated 06:00 UTC", state: "Complete" },
  { name: "Access review", detail: "418 accounts", state: "Complete" },
];

/** The sample product has its own colours: blue for data, green, yellow and red for status */
const DATA = "#5b9bf8";
const trend = (change: string) => (change.startsWith("+") ? "text-emerald-400" : "text-red-400");

const stageDot: Record<string, string> = {
  "Finance review": "bg-amber-400",
  "Legal review": "bg-sky-400",
  Approved: "bg-emerald-400",
  Declined: "bg-red-400",
};

const W = 1000;
const H = 240;
const MIN = 300;
const MAX = 1200;
const x = (i: number) => (i / (actual.length - 1)) * W;
const y = (v: number) => H - ((v - MIN) / (MAX - MIN)) * H;
const line = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

const rule = "border-white/[0.08]";
const label = "text-[13px] leading-5 text-neutral-400";

/** Logo of the sample company, one folded band turned three times around the centre with equal gaps.
    White for the dark sidebar */
const DrevironMark = () => (
  <svg viewBox="0 0 280 280" width="28" height="28" fill="currentColor" className="shrink-0 text-white">
    <path d="M0 215.3L75.4 57.3L138.8 57.3L173.5 107.8L107.3 107.8L56 215.3ZM180.8 1.3L280 145.6L248.3 200.5L187.1 205.3L220.3 148L152.8 49.9ZM275.7 264.9L101.2 278.7L69.5 223.8L95.9 168.4L129 225.7L247.7 216.4Z" />
  </svg>
);

/** `full` keeps the desktop layout on small screens, for a frame that scales it down */
export default function DashboardPreview({ full = false }: { full?: boolean }) {
  return (
    <div
      role="img"
      aria-label="Example of an operations platform for an international group with revenue against plan, regions, purchase approvals and automated workflows, shown with sample data"
      className="flex select-none overflow-hidden rounded-xl bg-neutral-925 text-left text-[13px] leading-5 text-neutral-100 ring-1 ring-white/[0.14] sm:rounded-2xl"
    >
      <div className={cn("hidden w-56 shrink-0 flex-col border-r p-3 lg:flex", rule, full && "max-lg:flex max-lg:w-48")}>
        <div className="flex h-11 items-center gap-3 rounded-lg px-2">
          <DrevironMark />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium leading-[18px]">Dreviron</span>
            <span className="block text-xs leading-4 text-neutral-500">9 entities</span>
          </span>
          <ChevronsUpDown size={14} strokeWidth={1.5} className="ml-auto text-neutral-500" />
        </div>
        <div className={cn("mt-3 flex h-8 items-center gap-2 rounded-lg border px-2.5 text-neutral-500", rule)}>
          <Search size={14} strokeWidth={1.5} />
          Search
          <span className="ml-auto text-xs">⌘K</span>
        </div>
        {navGroups.map((group, i) => (
          <div key={i} className="mt-4">
            {group.title && <div className="mb-1 px-2.5 text-xs leading-5 text-neutral-500">{group.title}</div>}
            {group.items.map(({ label: name, icon: Icon, ...item }) => (
              <div
                key={name}
                className={cn(
                  "flex h-8 items-center gap-2.5 rounded-lg px-2.5",
                  "active" in item ? "bg-white/[0.08] font-medium" : "text-neutral-400"
                )}
              >
                <Icon size={15} strokeWidth={1.5} />
                {name}
                {"count" in item && <span className="ml-auto text-xs tabular-nums text-neutral-500">{item.count}</span>}
              </div>
            ))}
          </div>
        ))}
        <div className="mt-auto flex items-center gap-3 px-2 pt-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-750 text-[11px] font-medium">HB</span>
          <span>
            <span className="block leading-[18px]">Holger Brandt</span>
            <span className="block text-xs leading-4 text-neutral-500">Group operations</span>
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className={cn("flex h-14 items-center justify-between gap-4 border-b px-4 sm:px-6", rule)}>
          <span className="text-base font-medium">Group overview</span>
          <div className="flex items-center gap-2">
            <span className={cn("hidden h-8 items-center rounded-lg border px-3 text-neutral-300 sm:flex", rule, full && "max-sm:flex")}>All entities</span>
            <span className={cn("flex h-8 items-center rounded-lg border px-3 tabular-nums text-neutral-300", rule)}>Last 52 weeks</span>
            <span className={cn("hidden h-8 items-center gap-2 rounded-lg bg-neutral-100 pl-2.5 pr-3 font-medium text-neutral-950 sm:flex", full && "max-sm:flex")}>
              <Download size={14} strokeWidth={1.75} />
              Export
            </span>
          </div>
        </div>

        <div className={cn("grid grid-cols-2 border-b md:grid-cols-4", rule, full && "max-md:grid-cols-4")}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={cn("px-4 py-4 sm:px-6 sm:py-5", rule, i % 2 && "border-l", i > 1 && "border-t md:border-t-0", i === 2 && "md:border-l", full && i > 1 && "max-md:border-t-0", full && i === 2 && "max-md:border-l")}
            >
              <div className={cn(label, full && "whitespace-nowrap")}>{s.label}</div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
                <span className={cn("text-[22px] font-medium leading-8 tracking-[-0.02em] tabular-nums sm:text-[26px]", full && "max-sm:text-[26px]")}>{s.value}</span>
              </div>
              <div className="mt-0.5 text-xs leading-5 tabular-nums text-neutral-500">
                <span className={trend(s.change)}>{s.change}</span> <span className={cn(full && "max-sm:hidden")}>{s.note}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={cn("grid xl:grid-cols-[1fr_320px] xl:border-b", rule)}>
          <div className="min-w-0 px-4 py-5 sm:px-6">
            <div className="flex items-center justify-between">
              <span className="whitespace-nowrap text-sm font-medium">Weekly revenue against plan</span>
              <div className="flex items-center gap-4 text-xs text-neutral-400 max-[359px]:hidden">
                <span className="flex items-center gap-2"><i className="h-0.5 w-3" style={{ background: DATA }} />Actual</span>
                <span className="flex items-center gap-2"><i className="w-3 border-t border-dashed border-neutral-500" />Plan</span>
              </div>
            </div>
            <div className="mt-7 flex gap-3 text-xs tabular-nums text-neutral-500">
              <div className={cn("relative h-[200px] w-8 shrink-0 sm:h-[240px]", full && "max-sm:h-[240px]")}>
                {["$1.2M", "$0.9M", "$0.6M", "$0.3M"].map((l, i) => (
                  <span key={l} className="absolute left-0 -translate-y-1/2 leading-none" style={{ top: `${(i * 100) / 3}%` }}>{l}</span>
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <div className={cn("relative h-[200px] sm:h-[240px]", full && "max-sm:h-[240px]")}>
                  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
                    {[0, 1, 2, 3].map((i) => (
                      <line key={i} x1="0" x2={W} y1={(i * H) / 3} y2={(i * H) / 3} stroke="rgb(var(--n-50))" strokeOpacity="0.08" vectorEffect="non-scaling-stroke" />
                    ))}
                    <path d={line(plan)} fill="none" stroke="rgb(var(--n-500))" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    <line x1={x(FOCUS)} x2={x(FOCUS)} y1="0" y2={H} stroke="rgb(var(--n-50))" strokeOpacity="0.24" vectorEffect="non-scaling-stroke" />
                    <path d={line(actual)} fill="none" stroke={DATA} strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span
                    className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-neutral-925"
                    style={{ background: DATA, left: `${x(FOCUS) / 10}%`, top: `${(y(actual[FOCUS]) / H) * 100}%` }}
                  />
                  <div
                    className="absolute bottom-3 mr-3 w-40 max-[359px]:mr-2 max-[359px]:w-[136px] rounded-lg border border-white/[0.14] bg-neutral-800 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                    style={{ right: `${100 - x(FOCUS) / 10}%` }}
                  >
                    <div className="text-neutral-400">Week of Sep 21</div>
                    <div className="mt-2 flex justify-between text-neutral-100"><span>Actual</span><span>{usd(actual[FOCUS])}</span></div>
                    <div className="mt-1 flex justify-between text-neutral-400"><span>Plan</span><span>{usd(plan[FOCUS])}</span></div>
                  </div>
                </div>
                <div className="relative mt-3 h-4">
                  {axis.map(({ week, label: month }) => (
                    <span
                      key={month}
                      className={cn("absolute whitespace-nowrap leading-4", week === 51 ? "-translate-x-full" : week > 0 && "-translate-x-1/2")}
                      style={{ left: `${x(week) / 10}%` }}
                    >
                      {month}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={cn("border-t px-4 py-5 sm:px-6 xl:border-l xl:border-t-0", rule, full && "max-lg:hidden")}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Regions</span>
              <span className="text-xs text-neutral-500">Revenue, vs plan</span>
            </div>
            <div className="mt-3">
              {regions.map((l) => (
                <div key={l.name} className={cn("flex items-center justify-between border-t py-3 first:border-t-0", rule)}>
                  <span>
                    <span className="block">{l.name}</span>
                    <span className="block text-xs leading-4 text-neutral-500">{l.entities}</span>
                  </span>
                  <span className="text-right tabular-nums">
                    <span className="block">{millions(revenue * l.share)}</span>
                    <span className={cn("block text-xs leading-4", trend(versus(revenue * l.share, planned * l.planShare)))}>
                      {versus(revenue * l.share, planned * l.planShare)}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={cn("hidden xl:grid xl:grid-cols-[1fr_320px]", rule, full && "max-lg:block max-lg:border-t")}>
          <div className={cn("min-w-0 px-6 py-5", full && "max-sm:px-4")}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Purchase approvals</span>
              <span className="text-xs text-neutral-500">8 waiting</span>
            </div>
            <div className={cn("mt-3 grid grid-cols-[84px_1.7fr_1fr_1fr_1.1fr_84px] items-center gap-x-3 text-neutral-400", full && "max-sm:grid-cols-[84px_1.4fr_1fr_84px]")}>
              {["Order", "Description", "Entity", "Owner", "Stage", "Amount"].map((h) => (
                <span key={h} className={cn("pb-2 text-xs text-neutral-500", h === "Amount" && "text-right", full && (h === "Entity" || h === "Owner") && "max-sm:hidden")}>{h}</span>
              ))}
              {approvals.map((o) => (
                <div key={o.id} className={cn("col-span-full grid h-10 grid-cols-subgrid items-center border-t tabular-nums", rule)}>
                  <span>{o.id}</span>
                  <span className="truncate text-neutral-100">{o.supplier}</span>
                  <span className={cn("truncate", full && "max-sm:hidden")}>{o.entity}</span>
                  <span className={cn("truncate", full && "max-sm:hidden")}>{o.owner}</span>
                  <span className="flex items-center gap-2 whitespace-nowrap text-neutral-200">
                    <i className={cn("h-1.5 w-1.5 rounded-full", stageDot[o.stage])} />
                    {o.stage}
                  </span>
                  <span className="text-right text-neutral-100">{o.total}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={cn("border-l px-6 py-5", rule, full && "max-lg:hidden")}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Automated workflows</span>
              <span className="text-xs text-neutral-500">Today</span>
            </div>
            <div className="mt-2">
              {workflows.map((w) => (
                <div key={w.name} className={cn("flex h-[46px] items-center justify-between gap-4 border-t first:border-t-0", rule)}>
                  <span>
                    <span className="block leading-[18px]">{w.name}</span>
                    <span className="block text-xs leading-4 tabular-nums text-neutral-500">{w.detail}</span>
                  </span>
                  <span className={cn("shrink-0 text-xs", w.state.includes("review") ? "text-amber-400" : w.state === "Complete" ? "text-emerald-400" : "text-neutral-400")}>{w.state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
