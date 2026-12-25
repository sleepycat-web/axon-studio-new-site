"use client";
import React, { useCallback, useState } from "react";
import { ShotLightbox } from "@/components/ui/portfolio/case-study-figure";

/** Card title that opens the card's picture full screen, for work with nothing to link to */
export default function WorkZoom({ name, src, className }: { name: string; src: string; className: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className={`text-left ${className}`}>
        {name}
      </button>
      {open && <ShotLightbox images={[{ src, label: name }]} initialIndex={0} onClose={close} />}
    </>
  );
}
