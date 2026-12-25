import React from "react";

/** The triangle from the brand kit (small size version) with the name set in the site font */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-white ${className}`}>
      <svg viewBox="0 0 120.089 104" fill="currentColor" aria-hidden="true" className="h-[22px] w-auto shrink-0">
        <path d="M60.044 0L0 104L24.249 104L60.044 42L83.138 82L69.282 82L60.044 66L38.105 104L120.089 104Z" />
      </svg>
      <span className="whitespace-nowrap text-[19px] font-semibold leading-none tracking-[-0.025em] max-[359px]:text-[15px]">Axon Studio</span>
    </span>
  );
}
