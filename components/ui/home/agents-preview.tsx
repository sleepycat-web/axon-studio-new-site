import React from "react";
import Image from "next/image";
import {
  BellRing,
  ChartColumn,
  Circle,
  CircleCheck,
  FileSignature,
  Globe,
  Handshake,
  Headphones,
  KanbanSquare,
  LayoutTemplate,
  Maximize,
  Play,
  Plus,
  Receipt,
  Reply,
  Search,
  Send,
  UserRoundCheck,
  UserRoundSearch,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../utils/cn";

/* An example of an agent system we build, drawn as a workflow editor. The sidebar lists the agents that
   run an agency and the canvas shows one of them, outreach. The people and figures are sample data. The
   sample product is light and has its own colours, green for work in progress and yellow for anything
   waiting on a person. */

type State = "working" | "approval" | "idle";

const OPEN = "Outreach";
const groups: { title?: string; agents: { name: string; icon: LucideIcon; state: State }[] }[] = [
  {
    agents: [
      { name: "Lead research", icon: Search, state: "working" },
      { name: OPEN, icon: Send, state: "working" },
      { name: "Follow-up", icon: Reply, state: "idle" },
    ],
  },
  {
    title: "Close and onboard",
    agents: [
      { name: "Sales", icon: Handshake, state: "working" },
      { name: "Proposals", icon: FileSignature, state: "approval" },
      { name: "Onboarding", icon: UserRoundCheck, state: "working" },
    ],
  },
  {
    title: "Deliver and get paid",
    agents: [
      { name: "Projects", icon: KanbanSquare, state: "working" },
      { name: "Invoicing", icon: Receipt, state: "working" },
      { name: "Collections", icon: BellRing, state: "working" },
    ],
  },
  {
    title: "Always on",
    agents: [
      { name: "Support", icon: Headphones, state: "working" },
      { name: "Reporting", icon: ChartColumn, state: "idle" },
    ],
  },
];

const dot: Record<State, string> = { working: "bg-[#12866A]", approval: "bg-[#D99A00]", idle: "bg-[#C4C4BA]" };
const line = "border-[#E8E8E1]";
const card = "border border-[#CFCFC5] bg-white shadow-[0_1px_2px_rgba(25,26,21,0.06)]";
const muted = "text-[#6F7166]";

/* Canvas positions in pixels. Every step is a square with its name underneath, the agent is wider */
const BOARD = { w: 580, h: 392 };
const N = 64;
const MID = 180;
const AGENT = { x: 106, w: 164, h: 72 };
const SUB = { y: 310, size: 54, gap: 80 };
const OUT_X = 506;
const agentMid = AGENT.x + AGENT.w / 2;

/* An app logo from public/assets/logos/apps, or a plain icon for a step with no app */
type Mark = { app: string } | { icon: LucideIcon };
type Step = { name: string; sub: string; mark: Mark; x: number; y: number; look?: "start" };

const steps: Step[] = [
  { name: "New leads", sub: "40 today", mark: { app: "google-sheets" }, x: 10, y: MID, look: "start" },
  { name: "Pick template", sub: "3 saved", mark: { icon: LayoutTemplate }, x: 302, y: MID },
  { name: "Send email", sub: "412 sent", mark: { app: "gmail" }, x: 398, y: MID },
];

/* The saved emails the agent chooses from. These counts and the outcomes both add up to the emails sent */
const templates = [
  { name: "Free audit offer", sent: 148, picked: true },
  { name: "Similar client story", sent: 121 },
  { name: "Quick question", sent: 143 },
];

const outcomes: Step[] = [
  { name: "Book a call", sub: "9 interested", mark: { app: "calendly" }, x: OUT_X, y: MID - 134 },
  { name: "Follow up", sub: "384 no reply", mark: { app: "gmail" }, x: OUT_X, y: MID },
  { name: "Update CRM", sub: "19 not now", mark: { app: "salesforce" }, x: OUT_X, y: MID + 134 },
];

const parts: { name: string; sub: string; mark: Mark }[] = [
  { name: "Find contact", sub: "Name, email", mark: { icon: UserRoundSearch } },
  { name: "Read website", sub: "Their business", mark: { icon: Globe } },
  { name: "Check CRM", sub: "Past deals", mark: { app: "salesforce" } },
  { name: "Check slots", sub: "Free times", mark: { app: "calendly" } },
];
const partX = (i: number) => agentMid + (i - 1.5) * SUB.gap;
const portX = (i: number) => agentMid + (i - 1.5) * 38;

const Logo = ({ mark, size }: { mark: Mark; size: number }) => {
  if ("icon" in mark) return <mark.icon size={size} strokeWidth={1.75} className="text-[#5C5E54]" />;
  // The Salesforce logo is wide, so it needs more width to look the same size as the others
  const width = mark.app === "salesforce" ? Math.round(size * 1.4) : size;
  return (
    <Image src={`/assets/logos/apps/${mark.app}.svg`} alt="" width={width} height={size} style={{ width, height: size }} className="max-w-none shrink-0 object-contain" />
  );
};

const PortIn = () => <i className="absolute -left-1 top-1/2 h-4 w-[7px] -translate-y-1/2 rounded-[2px] bg-[#A9AA9E]" />;
const PortOut = () => <i className="absolute -right-[5px] top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full bg-[#A9AA9E] ring-2 ring-[#F7F7F4]" />;

const StepNode = ({ name, sub, mark, x, y, look, last }: Step & { last?: boolean }) => (
  <div
    className={cn(
      "absolute flex items-center justify-center",
      card,
      look === "start" ? "rounded-[30px_12px_12px_30px]" : "rounded-xl"
    )}
    style={{ left: x, top: y - N / 2, width: N, height: N }}
  >
    <Logo mark={mark} size={28} />
    {look !== "start" && <PortIn />}
    {!last && <PortOut />}
    <span className="absolute left-1/2 top-[70px] -translate-x-1/2 whitespace-nowrap text-center text-xs font-medium leading-4 text-[#191A15]">
      {name}
      <span className={cn("block text-[11px] font-normal leading-[14px] tabular-nums", muted)}>{sub}</span>
    </span>
  </div>
);

export default function AgentsPreview() {
  return (
    <div
      role="img"
      aria-label="Example of an AI automation system. A workflow editor shows an outreach agent running on Claude that takes new leads from Google Sheets, picks the saved email template that fits each one and fills it in. Gmail sends it, then the workflow books a call in Calendly, follows up or updates Salesforce. Shown with sample data"
      className="flex h-full w-full select-none overflow-hidden bg-[#F7F7F4] text-left text-[13px] leading-5 text-[#191A15]"
    >
      {/* Icons only where the canvas needs the room, none on phones */}
      <div className={cn("hidden w-[52px] shrink-0 flex-col border-r bg-white sm:flex md:w-[192px] lg:w-[52px] xl:w-[192px]", line)}>
        <div className={cn("flex h-14 shrink-0 items-center justify-center border-b md:justify-between md:px-[18px] lg:justify-center lg:px-0 xl:justify-between xl:px-[18px]", line)}>
          <span className="hidden text-sm font-semibold md:block lg:hidden xl:block">Agents</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#191A15] text-white">
            <Plus size={16} strokeWidth={2} />
          </span>
        </div>
        {groups.map((g, i) => (
          <div key={g.title ?? i} className={cn("px-2", i === 0 ? "mt-2" : "mt-3")}>
            {g.title && <div className={cn("hidden whitespace-nowrap px-2.5 pb-1 text-xs md:block lg:hidden xl:block", muted)}>{g.title}</div>}
            {g.agents.map(({ name, icon: Icon, state }) => (
              <div
                key={name}
                className={cn("flex h-[34px] items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 font-medium", name === OPEN && "bg-[#EFEFE9]")}
              >
                <Icon size={15} strokeWidth={1.75} className={cn("shrink-0", name === OPEN ? "text-[#191A15]" : "text-[#5C5E54]")} />
                <span className="hidden md:block lg:hidden xl:block">{name}</span>
                <i className={cn("ml-auto hidden h-[7px] w-[7px] rounded-full md:block lg:hidden xl:block", dot[state])} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className={cn("relative flex h-14 shrink-0 items-center border-b bg-white px-5", line)}>
          <span className="whitespace-nowrap text-base font-semibold tracking-[-0.01em]">Outreach</span>
          <span className="absolute left-1/2 hidden -translate-x-1/2 rounded-lg bg-[#EFEFE9] p-[3px] text-xs font-medium leading-6 sm:flex">
            <span className="rounded-md bg-white px-3 shadow-[0_1px_2px_rgba(25,26,21,0.12)]">Editor</span>
            <span className={cn("px-3", muted)}>Runs</span>
          </span>
          <span className="ml-auto flex items-center gap-2 text-xs font-medium text-[#0F6E56]">
            Active
            <span className="flex h-[18px] w-8 items-center justify-end rounded-full bg-[#12866A] px-0.5">
              <i className="h-3.5 w-3.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-[radial-gradient(circle,#D3D3C8_1px,transparent_1.2px)] [background-size:18px_18px]">
          {/* Phones show the main row and the agent's parts, wider screens the whole workflow */}
          <div
            className="absolute -top-[76px] left-1.5 sm:left-1/2 sm:top-[calc(50%-22px)] sm:-translate-x-1/2 sm:-translate-y-1/2 md:scale-110 lg:scale-[1.04] min-[1440px]:scale-110 2xl:scale-[1.18]"
            style={{ width: BOARD.w, height: BOARD.h }}
          >
            <svg width={BOARD.w} height={BOARD.h} fill="none" strokeWidth="2" className="absolute left-0 top-0 overflow-visible">
              <path d={`M${10 + N} ${MID} H${AGENT.x}`} className="agent-flow stroke-[#12866A]" />
              <path d={`M${AGENT.x + AGENT.w} ${MID} H302`} className="agent-flow stroke-[#12866A]" />
              <path d={`M${302 + N} ${MID} H398`} className="agent-flow stroke-[#12866A]" />
              {outcomes.map((o) => (
                <path
                  key={o.name}
                  d={`M${398 + N} ${MID} C${398 + N + 30} ${MID} ${OUT_X - 30} ${o.y} ${OUT_X} ${o.y}`}
                  className="stroke-[#B5B6AA]"
                />
              ))}
              {parts.map((p, i) => (
                <path
                  key={p.name}
                  d={`M${portX(i)} ${MID + AGENT.h / 2} C${portX(i)} ${MID + 84} ${partX(i)} ${MID + 60} ${partX(i)} ${SUB.y - SUB.size / 2}`}
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  className="stroke-[#A9AA9E]"
                />
              ))}
            </svg>

            <div
              className={cn("absolute flex items-center gap-2.5 rounded-xl px-3.5", card, "border-[#12866A] shadow-[0_0_0_3px_rgba(18,134,106,0.14)]")}
              style={{ left: AGENT.x, top: MID - AGENT.h / 2, width: AGENT.w, height: AGENT.h }}
            >
              <PortIn />
              <PortOut />
              <Logo mark={{ app: "claude" }} size={28} />
              <span className="whitespace-nowrap">
                <span className="block font-semibold leading-[18px]">Outreach agent</span>
                <span className={cn("block text-[11px] leading-4", muted)}>Lead 12 of 40</span>
              </span>
              {parts.map((p, i) => (
                <i
                  key={p.name}
                  className="absolute -bottom-[5px] h-[9px] w-[9px] rotate-45 rounded-[1px] bg-[#A9AA9E] ring-2 ring-[#F7F7F4]"
                  style={{ left: portX(i) - AGENT.x - 5.5 }}
                />
              ))}
            </div>

            {/* What the template step is choosing right now */}
            <div className={cn("absolute left-[166px] top-[10px] w-[304px] rounded-xl p-2 max-sm:hidden", card, "shadow-[0_8px_24px_rgba(25,26,21,0.08)]")}>
              <i className="absolute -bottom-[5px] left-[163px] h-[9px] w-[9px] rotate-45 border-b border-r border-[#CFCFC5] bg-white" />
              <span className="flex justify-between px-2 pb-1 pt-0.5 text-xs leading-5">
                <span className="font-semibold">Email templates</span>
                <span className={muted}>Sent</span>
              </span>
              {templates.map(({ name, sent, picked }) => (
                <span
                  key={name}
                  className={cn("flex h-[26px] items-center gap-2 rounded-md px-2 text-xs", picked ? "bg-[#EAF5F0] font-medium text-[#0F6E56]" : "text-[#3B3C35]")}
                >
                  {picked ? <CircleCheck size={14} strokeWidth={2} /> : <Circle size={14} strokeWidth={1.75} className="text-[#A9AA9E]" />}
                  {name}
                  <span className="ml-auto tabular-nums">{sent}</span>
                </span>
              ))}
            </div>

            {steps.map((s) => <StepNode key={s.name} {...s} />)}
            {outcomes.map((s) => <StepNode key={s.name} {...s} last />)}

            {parts.map(({ name, sub, mark }, i) => (
              <div
                key={name}
                className={cn("absolute flex items-center justify-center rounded-full", card)}
                style={{ left: partX(i) - SUB.size / 2, top: SUB.y - SUB.size / 2, width: SUB.size, height: SUB.size }}
              >
                <Logo mark={mark} size={24} />
                <span className="absolute left-1/2 top-[59px] -translate-x-1/2 whitespace-nowrap text-center text-xs font-medium leading-4 text-[#191A15]">
                  {name}
                  <span className={cn("block text-[11px] font-normal leading-[14px]", muted)}>{sub}</span>
                </span>
              </div>
            ))}
          </div>

          <div className={cn("absolute bottom-4 left-4 hidden divide-x divide-[#D6D6CD] overflow-hidden rounded-lg text-[#5C5E54] sm:flex", card)}>
            {[Maximize, ZoomIn, ZoomOut].map((Icon, i) => (
              <span key={i} className="flex h-8 w-8 items-center justify-center">
                <Icon size={15} strokeWidth={1.75} />
              </span>
            ))}
          </div>
          <span className="absolute bottom-4 left-1/2 hidden h-9 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg bg-[#D4401F] pl-3 pr-4 font-medium text-white sm:flex">
            <Play size={14} strokeWidth={2} fill="currentColor" />
            Run workflow
          </span>
        </div>
      </div>
    </div>
  );
}
