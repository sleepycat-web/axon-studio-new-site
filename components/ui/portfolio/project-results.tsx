import React from "react";
import Unbroken from "@/components/ui/unbroken";

/** What a project does for the client, listed under its description */
export default function ProjectResults({ results, className = "" }: { results: string[]; className?: string }) {
  return (
    // 1px gaps over a lighter background draw the dividers. Side by side on tablets, where the text has the full width
    <ul className={`grid gap-px overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.12] bg-clip-padding md:grid-cols-3 lg:grid-cols-1 ${className}`}>
      {results.map((r) => (
        <li key={r} className="bg-neutral-900 px-5 py-4 text-base leading-6 text-neutral-200">
          <span className="block text-pretty">
            <Unbroken>{r}</Unbroken>
          </span>
        </li>
      ))}
    </ul>
  );
}
