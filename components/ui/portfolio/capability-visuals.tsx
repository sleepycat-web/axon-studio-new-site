"use client";
import React from "react";
import Image from "next/image";
import {
  BellRing,
  Boxes,
  Calculator,
  Check,
  FileText,
  Handshake,
  IdCard,
  ListChecks,
  Mail,
  Phone,
  ReceiptText,
  Search,
  ShoppingCart,
  Truck,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

/* Small drawings of each system, with sample data. Greys only, with lime on the one thing to look at */

export const ease = [0.22, 1, 0.36, 1] as const;

/** The panel starts every animation inside it once a third of it is on screen */
export function Panel({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="relative h-[440px] overflow-hidden rounded-3xl bg-neutral-900 p-5 ring-1 ring-inset ring-white/[0.1] sm:h-[480px] sm:p-8"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Rise({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, delay: 0.05 + i * 0.08, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const hairline = "border-white/[0.1]";
/* Revenue for the year in thousands. Both sides add up to the same total */
/** `short` is the name used on phones, where the drawing needs the width */
type Flow = { name: string; amount: number; short?: string };
const channels: Flow[] = [
  { name: "Direct sales", short: "Direct", amount: 986 },
  { name: "Online", amount: 612 },
  { name: "Partners", amount: 418 },
  { name: "Renewals", amount: 238 },
];
const settled: Flow[] = [
  { name: "Paid", amount: 2046 },
  { name: "Due", amount: 158 },
  { name: "Overdue", amount: 50 },
];
const revenue = channels.reduce((total, c) => total + c.amount, 0);
export const money = (thousands: number) => (thousands >= 1000 ? `$${(thousands / 1000).toFixed(2)}M` : `$${thousands}k`);

/** The flows fill this much of the height, the gaps between them share the rest */
const FILL = 76;
type Band = Flow & { top: number; height: number; middle: number };
const stack = (flows: Flow[], gap: number, start = 0): Band[] => {
  let top = start;
  return flows.map((flow) => {
    const height = (flow.amount / revenue) * FILL;
    const band = { ...flow, top, height, middle: top + height / 2 };
    top += height + gap;
    return band;
  });
};
const spread = (flows: Flow[]) => stack(flows, (100 - FILL) / (flows.length - 1));
const joined = (flows: Flow[]) => stack(flows, 0, (100 - FILL) / 2);

const flowsIn = spread(channels).map((from, i) => ({ from, to: joined(channels)[i] }));
const flowsOut = spread(settled).map((to, i) => ({ from: joined(settled)[i], to }));
const ribbon = (x1: number, a: Band, x2: number, b: Band) => {
  const mid = (x1 + x2) / 2;
  return `M${x1},${a.top} C${mid},${a.top} ${mid},${b.top} ${x2},${b.top} L${x2},${b.top + b.height} C${mid},${b.top + b.height} ${mid},${a.top + a.height} ${x1},${a.top + a.height} Z`;
};
const shade = [0.26, 0.2, 0.15, 0.11];

const FlowLabel = ({ band, end }: { band: Band; end?: boolean }) => (
  <span className={`absolute -translate-y-1/2 whitespace-nowrap ${end ? "left-0" : "right-0 text-right"}`} style={{ top: `${band.middle}%` }}>
    <span className="block text-neutral-400">
      {band.short ? (
        <>
          <span className="sm:hidden">{band.short}</span>
          <span className="max-sm:hidden">{band.name}</span>
        </>
      ) : (
        band.name
      )}
    </span>
    <span className="block text-sm font-medium tabular-nums sm:text-base sm:leading-5">{money(band.amount)}</span>
  </span>
);

/** Money from every channel runs into one system, then out as paid, due or overdue */
export function RevenueVisual() {
  return (
    <Panel>
      <div className="flex h-full flex-col text-[13px] leading-[18px] text-white">
        <div className="flex items-end justify-between gap-4">
          <span>
            <span className="block text-base leading-6 text-neutral-400">Revenue this year</span>
            <span className="mt-1 block text-5xl font-medium leading-none tracking-[-0.045em] tabular-nums sm:text-6xl">{money(revenue)}</span>
          </span>
          <span className="text-right">
            <span className="block text-base leading-6 text-neutral-400">Collected</span>
            <span className="mt-1 block text-2xl font-medium leading-none tracking-[-0.03em] tabular-nums text-accent-400 sm:text-3xl">
              {Math.round((settled[0].amount / revenue) * 100)}%
            </span>
          </span>
        </div>

        {/* On phones the drawing reaches further left and right than the figures above it */}
        <div className="-mx-2 mb-3 mt-9 flex min-h-0 flex-1 gap-2 sm:mx-0 sm:mb-4 sm:mt-11 sm:gap-4">
          <div className="relative w-[54px] shrink-0 sm:w-[84px]">
            {flowsIn.map(({ from }) => <FlowLabel key={from.name} band={from} />)}
          </div>
          <div className="relative min-w-0 flex-1">
            <motion.div
              variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
              transition={{ duration: 1.4, delay: 0.1, ease }}
              className="absolute inset-0"
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="paid-flow" x1="0" x2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
                    <stop offset="0.6" style={{ stopColor: "rgb(var(--accent-light))" }} />
                  </linearGradient>
                </defs>
                {flowsIn.map(({ from, to }, i) => (
                  <path key={from.name} d={ribbon(0, from, 50, to)} fill="#fff" fillOpacity={shade[i]} />
                ))}
                {flowsOut.map(({ from, to }, i) => (
                  <path key={to.name} d={ribbon(50, from, 100, to)} fill={i ? "#fff" : "url(#paid-flow)"} fillOpacity={i ? 0.24 : 1} />
                ))}
              </svg>
              <i className="absolute left-1/2 w-1 -translate-x-1/2 rounded-full bg-white" style={{ top: `${(100 - FILL) / 2 - 2}%`, height: `${FILL + 4}%` }} />
            </motion.div>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Rise i={8} className="whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 font-medium text-black sm:px-3 sm:text-sm">
                One system
              </Rise>
            </span>
          </div>
          <div className="relative w-[50px] shrink-0 sm:w-[60px]">
            {flowsOut.map(({ to }) => <FlowLabel key={to.name} band={to} end />)}
          </div>
        </div>
      </div>
    </Panel>
  );
}

const crmMenu: { title: string; items: { name: string; icon: LucideIcon; count?: number }[] }[] = [
  {
    title: "CRM",
    items: [
      { name: "Leads", icon: UserPlus, count: 24 },
      { name: "Customers", icon: Users },
      { name: "Deals", icon: Handshake },
      { name: "Tasks", icon: ListChecks, count: 5 },
    ],
  },
  {
    title: "ERP",
    items: [
      { name: "Orders", icon: ShoppingCart },
      { name: "Inventory", icon: Boxes },
      { name: "Invoices", icon: ReceiptText },
      { name: "Staff", icon: IdCard },
    ],
  },
];
const OPEN_PAGE = "Customers";
const phoneTabs: LucideIcon[] = [UserPlus, Users, Handshake, ShoppingCart, ReceiptText];

/** Every stage points at the next one */
const stages = [
  { name: "Lead", shape: "polygon(0 0, calc(100% - 9px) 0, 100% 50%, calc(100% - 9px) 100%, 0 100%)" },
  { name: "Qualified", shape: "polygon(0 0, calc(100% - 9px) 0, 100% 50%, calc(100% - 9px) 100%, 0 100%, 9px 50%)" },
  { name: "Proposal", shape: "polygon(0 0, calc(100% - 9px) 0, 100% 50%, calc(100% - 9px) 100%, 0 100%, 9px 50%)" },
  { name: "Won", shape: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 9px 50%)" },
];
const STAGE = 2;

const activity: { title: string; detail: string; when: string; icon: LucideIcon }[] = [
  { title: "Proposal sent", detail: "Annual contract, $148,000", when: "Today", icon: FileText },
  { title: "Call with Maya", detail: "24 min, pricing agreed", when: "Yesterday", icon: Phone },
  { title: "Order 1048 delivered", detail: "240 units, stock updated", when: "Mon", icon: Truck },
  { title: "Invoice 2291 sent", detail: "$36,500, due Friday", when: "Mon", icon: ReceiptText },
  { title: "Email opened", detail: "Pricing and timeline", when: "Sun", icon: Mail },
];
const details = [
  { name: "Contact", value: "Maya Lopez" },
  { name: "Account owner", value: "Daniel Cole" },
  { name: "Orders this year", value: "18" },
  { name: "Total spent", value: "$412,600" },
  { name: "Balance due", value: "$36,500" },
];

/** One customer's record, with the sales side and the orders and invoices in the same place */
export function CrmVisual() {
  return (
    <Panel>
      <div className="absolute inset-0 flex text-[13px] leading-[18px] text-white">
        <div className={`hidden w-[52px] shrink-0 flex-col border-r px-2 sm:flex xl:w-[152px] ${hairline}`}>
          <span className="flex h-16 shrink-0 items-center">
            <span className={`flex h-9 w-full items-center justify-center gap-2 rounded-lg border text-neutral-400 xl:justify-start xl:px-2.5 ${hairline}`}>
              <Search size={15} strokeWidth={1.75} />
              <span className="hidden xl:inline">Search</span>
            </span>
          </span>
          {crmMenu.map((group, g) => (
            <div key={group.title} className={g ? `mt-3 border-t pt-3 xl:border-0 xl:pt-1 ${hairline}` : ""}>
              <span className="hidden px-2.5 pb-1.5 pt-1 text-xs font-medium text-neutral-500 xl:block">{group.title}</span>
              {group.items.map(({ name, icon: Icon, count }) => (
                <span
                  key={name}
                  className={`flex h-9 items-center justify-center gap-2.5 rounded-lg xl:h-[34px] xl:justify-start xl:px-2.5 ${name === OPEN_PAGE ? "bg-white/[0.1] font-medium" : "text-neutral-400"}`}
                >
                  <Icon size={16} strokeWidth={1.75} className="shrink-0" />
                  <span className="hidden xl:inline">{name}</span>
                  {count && <span className="ml-auto hidden text-xs tabular-nums xl:inline">{count}</span>}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className={`flex h-16 shrink-0 items-center gap-3 border-b px-4 sm:px-5 ${hairline}`}>
            <span className="min-w-0">
              <span className="block truncate text-base font-medium leading-5">Dreviron</span>
              <span className="block truncate text-neutral-400">Customer, 6 sites</span>
            </span>
            <span className="ml-auto flex shrink-0 gap-2 font-medium">
              <span className={`flex h-9 items-center gap-2 rounded-lg border px-2.5 sm:px-3 ${hairline}`}>
                <Phone size={15} strokeWidth={1.75} />
                <span className="hidden sm:inline">Call</span>
              </span>
              <span className="flex h-9 items-center gap-2 rounded-lg bg-white px-2.5 text-black sm:px-3">
                <Mail size={15} strokeWidth={1.75} />
                <span className="hidden sm:inline">Email</span>
              </span>
            </span>
          </div>

          <div className={`shrink-0 border-b px-4 py-3 sm:px-5 sm:py-3.5 ${hairline}`}>
            <div className="flex justify-between gap-3 font-medium">
              <span>Annual contract</span>
              <span className="tabular-nums">$148,000</span>
            </div>
            <div className="mt-2.5 flex font-medium">
              {stages.map((stage, i) => (
                <span
                  key={stage.name}
                  className={`flex h-8 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap max-[359px]:text-[11px] ${i ? "-ml-1 pl-2" : "rounded-l-lg"} ${i === stages.length - 1 ? "rounded-r-lg" : ""} ${i === STAGE ? "bg-accent-400 text-black" : i < STAGE ? "bg-neutral-700" : "bg-neutral-800 text-neutral-400"}`}
                  style={{ clipPath: stage.shape }}
                >
                  {i < STAGE && <Check size={14} strokeWidth={2} className="max-sm:hidden" />}
                  {stage.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col px-4 pb-2 pt-3 sm:px-5 sm:pt-3.5">
              <span className="font-medium">Activity</span>
              <div className="mt-1.5 flex min-h-0 flex-1 flex-col">
                {activity.map(({ title, detail, when, icon: Icon }, i) => (
                  <Rise key={title} i={i + 1} className={`relative flex min-h-0 flex-1 items-center gap-3 ${i === activity.length - 1 ? "max-sm:hidden" : ""}`}>
                    {i < activity.length - 1 && (
                      <i className={`absolute left-[15.5px] top-1/2 h-full w-px bg-white/[0.14] ${i === activity.length - 2 ? "max-sm:hidden" : ""}`} />
                    )}
                    <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-750 text-neutral-200">
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{title}</span>
                      <span className="block truncate text-neutral-400">{detail}</span>
                    </span>
                    <span className="ml-auto shrink-0 text-xs text-neutral-500">{when}</span>
                  </Rise>
                ))}
              </div>
            </div>

            <div className={`hidden w-[148px] shrink-0 flex-col justify-between border-l px-4 py-3.5 sm:flex xl:w-[160px] ${hairline}`}>
              {details.map((d) => (
                <span key={d.name}>
                  <span className="block text-neutral-400">{d.name}</span>
                  <span className="mt-0.5 block text-sm font-medium tabular-nums">{d.value}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Phones get the menu as a tab bar */}
          <div className={`grid h-12 shrink-0 grid-cols-5 place-items-center border-t sm:hidden ${hairline}`}>
            {phoneTabs.map((Icon, i) => (
              <Icon key={i} size={20} strokeWidth={1.75} className={Icon === Users ? "text-white" : "text-neutral-500"} />
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/** An app logo from public/assets/logos/apps, or a plain icon for a step with no app */
type StepMark = { app: string } | { icon: LucideIcon };
const outcomes: { name: string; label: string; mark: StepMark }[] = [
  { name: "Send reminder", label: "Gmail", mark: { app: "gmail" } },
  { name: "Follow up", label: "If still unpaid", mark: { icon: BellRing } },
  { name: "Update records", label: "Once it's paid", mark: { icon: Calculator } },
];
const agentParts = [
  { name: "Model", value: "Claude" },
  { name: "Customers", value: "Database" },
  { name: "Payments", value: "Stripe" },
];
const runs = [
  { name: "Open invoices", value: "42" },
  { name: "Reminders sent", value: "17" },
  { name: "Settled this week", value: "$18,400" },
];

const StepIcon = ({ mark }: { mark: StepMark }) => (
  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] lg:max-xl:w-5 lg:max-xl:bg-transparent">
    {"icon" in mark ? (
      <mark.icon size={18} strokeWidth={1.75} />
    ) : (
      <Image src={`/assets/logos/apps/${mark.app}.svg`} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
    )}
  </span>
);

const node = "rounded-xl bg-neutral-800 ring-1 ring-inset ring-white/[0.12]";

/** Seconds for one invoice to travel through the whole flow */
const CYCLE = 4.5;
const ts = Array.from({ length: 13 }, (_, i) => i / 12);
const along = ts.map((t) => 1.5 * (1 - t) * t + t ** 3);
const across = ts.map((t) => 3 * (1 - t) * t ** 2 + t ** 3);

/** Lines from the middle of one side to each place in `to` on the other, in percent, with a dot moving along them */
function Wires({ to, down, delay, className }: { to: number[]; down?: boolean; delay: number; className: string }) {
  const still = useReducedMotion();
  const at = (main: number, side: number) => (down ? { left: `${side}%`, top: `${main}%` } : { left: `${main}%`, top: `${side}%` });
  const d = (end: number) => (down ? `M50 0 C50 50 ${end} 50 ${end} 100` : `M0 50 C50 50 50 ${end} 100 ${end}`);
  const port = "absolute z-10 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 ring-2 ring-neutral-900";

  return (
    <motion.div variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 0.5, delay: 0.3 + delay * 0.2 }} className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeWidth="1.5" className="absolute inset-0 h-full w-full overflow-visible">
        {to.map((end) => (
          <path key={end} d={d(end)} vectorEffect="non-scaling-stroke" className="stroke-white/25" />
        ))}
      </svg>
      <i className={port} style={at(0, 50)} />
      {to.map((end) => (
        <React.Fragment key={end}>
          <i className={port} style={at(100, end)} />
          {!still && (
            <motion.i
              className="absolute z-20 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent-400"
              initial={{ opacity: 0 }}
              animate={{
                [down ? "top" : "left"]: along.map((v) => `${v * 100}%`),
                [down ? "left" : "top"]: across.map((v) => `${50 + (end - 50) * v}%`),
                opacity: ts.map((t) => (t === 0 || t === 1 ? 0 : 1)),
              }}
              transition={{ duration: 1, ease: "linear", delay: 1 + delay, repeat: Infinity, repeatDelay: CYCLE - 1 }}
            />
          )}
        </React.Fragment>
      ))}
    </motion.div>
  );
}

/** An invoicing agent as a small workflow, left to right on wide screens and top to bottom on phones */
export function AgentVisual() {
  return (
    <Panel>
      <div className="absolute inset-0 flex flex-col text-sm leading-5 text-white">
        <div className={`flex h-[60px] shrink-0 items-center justify-between gap-3 border-b px-4 sm:px-5 ${hairline}`}>
          <span className="text-lg font-medium">Invoicing agent</span>
          <span className="flex items-center gap-2.5 text-neutral-300">
            Active
            <span className="flex h-5 w-9 items-center justify-end rounded-full bg-accent-400 px-0.5">
              <i className="h-4 w-4 rounded-full bg-black" />
            </span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-[radial-gradient(circle,rgba(255,255,255,0.09)_1px,transparent_1.2px)] px-4 [background-size:20px_20px] sm:flex-row sm:px-5 lg:px-3 xl:px-7">
          <Rise i={0} className={`flex shrink-0 items-center gap-2.5 p-2.5 pr-4 lg:max-xl:pr-3 ${node}`}>
            <StepIcon mark={{ icon: ReceiptText }} />
            <span className="whitespace-nowrap leading-[18px]">
              <span className="block font-medium">Invoice due</span>
              <span className="block text-[13px] text-neutral-400">Daily check</span>
            </span>
          </Rise>

          <Wires to={[50]} delay={0} className="hidden h-2 min-w-0 flex-1 sm:block" />
          <Wires to={[50]} down delay={0} className="h-7 w-2 shrink-0 sm:hidden" />

          <Rise i={2} className={`w-full max-w-[300px] shrink-0 sm:w-[176px] lg:w-[172px] xl:w-[212px] ${node}`}>
            <span className="flex items-center gap-3 p-3 lg:max-xl:gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white">
                <Image src="/assets/logos/apps/claude.svg" alt="" width={22} height={22} className="h-[22px] w-[22px]" />
              </span>
              <span className="whitespace-nowrap leading-[18px]">
                <span className="block font-medium">AI agent</span>
                <span className="block text-[13px] text-neutral-400">Checks payments</span>
              </span>
            </span>
            {agentParts.map((part) => (
              <span key={part.name} className={`flex justify-between gap-2 whitespace-nowrap border-t px-3 py-1.5 text-[13px] leading-[18px] sm:py-2 ${hairline}`}>
                <span className="text-neutral-400">{part.name}</span>
                {part.value}
              </span>
            ))}
          </Rise>

          <Wires to={[13.8, 50, 86.2]} delay={1.5} className="hidden h-[232px] min-w-0 flex-1 sm:block" />
          <Wires to={[15.8, 50, 84.2]} down delay={1.5} className="h-9 w-full shrink-0 sm:hidden" />

          <div className="grid w-full shrink-0 grid-cols-3 gap-2 sm:flex sm:h-[232px] sm:w-auto sm:flex-col sm:justify-between sm:gap-0">
            {outcomes.map((o, i) => (
              <Rise key={o.name} i={4 + i} className={`flex flex-col items-center gap-2 px-1 py-2.5 sm:h-16 sm:flex-row sm:gap-2.5 sm:p-2.5 sm:pr-4 lg:max-xl:pr-3 ${node}`}>
                <StepIcon mark={o.mark} />
                <span className="whitespace-nowrap text-[13px] leading-[18px] max-[359px]:text-[11px] sm:text-sm sm:leading-[18px]">
                  <span className="block font-medium">{o.name}</span>
                  <span className="hidden text-[13px] text-neutral-400 sm:block">{o.label}</span>
                </span>
              </Rise>
            ))}
          </div>
        </div>

        <div className={`hidden shrink-0 grid-cols-3 divide-x divide-white/[0.1] border-t sm:grid ${hairline}`}>
          {runs.map((r) => (
            <span key={r.name} className="px-5 py-3.5">
              <span className="block whitespace-nowrap text-neutral-400">{r.name}</span>
              <span className="block text-xl font-medium leading-7 tracking-[-0.02em] tabular-nums">{r.value}</span>
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}
