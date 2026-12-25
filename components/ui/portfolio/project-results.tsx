import React from "react";
import Unbroken from "@/components/ui/unbroken";

/** What a project does for the client, listed under its description */
export default function ProjectResults({ results, className = "" }: { results: string[]; className?: string }) {
  return (
    // 1px gaps over a lighter background draw the dividers. Side by side on tablets, where the text has the full width.
    // Phones get a slimmer card that reaches a little further out, so each point fits one line
    <ul className={`grid gap-px overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.12] bg-clip-padding md:grid-cols-3 lg:grid-cols-1 ${className} max-sm:!mt-5 max-sm:-mx-2 max-sm:rounded-xl`}>
      {results.map((r) => (
        <li key={r} className="bg-neutral-900 px-5 py-4 text-base leading-6 text-neutral-200 max-sm:px-2 max-sm:py-2.5 max-sm:text-[length:min(3.54vw,13.8px)] max-sm:leading-[18px] max-sm:tracking-[-0.012em]">
          <span className="block text-pretty">
            <Unbroken>{r}</Unbroken>
          </span>
        </li>
      ))}
    </ul>
  );
}
