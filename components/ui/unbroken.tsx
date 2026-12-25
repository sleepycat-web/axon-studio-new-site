import React from "react";

/** Keeps hyphenated words whole, so a line never ends in "role-" */
export default function Unbroken({ children }: { children: string }) {
  return (
    <>
      {/* Every second part is a hyphenated word */}
      {children.split(/(\S+-\S+)/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
