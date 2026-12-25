"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/logo";
import { cn } from "../../../utils/cn";

const navItems = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Portfolio", link: "/portfolio" },
  { name: "Contact", link: "/contact" },
];

const Divider = () => <span aria-hidden="true" className="hidden h-5 w-px bg-white/[0.14] md:block" />;

/** Floating pill that slides away while scrolling down and comes back on the way up */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Always shown near the top, so the bounce at the top of iOS pages never hides it
      if (y < 50) setHidden(false);
      else if (Math.abs(y - last.current) > 6) setHidden(y > last.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onFocus={() => setHidden(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-4 z-[5000] px-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:top-6",
        hidden && !open && "-translate-y-28"
      )}
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-[28px] border border-white/[0.12] bg-neutral-925/90 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md md:w-fit md:max-w-none">
        <div className="flex h-[54px] items-center justify-between gap-2 pl-5 pr-1.5 max-[359px]:pl-4 md:gap-3">
          <Link href="/" onClick={() => setOpen(false)} className="flex h-10 items-center rounded-full md:pr-1">
            <Logo />
          </Link>
          <Divider />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.link}
                href={item.link}
                aria-current={pathname === item.link ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-white/10 hover:text-white",
                  pathname === item.link ? "bg-white/[0.12] text-white" : "text-neutral-400"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center">
            <Link
              href="/contact"
              className="btn-premium inline-flex h-10 items-center whitespace-nowrap !rounded-full px-5 text-[15px] max-[359px]:px-3.5 max-[359px]:text-sm"
            >
              Book a Call
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="ml-1 flex h-10 w-10 items-center max-[359px]:ml-0 justify-center rounded-full text-white md:hidden"
            >
              {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-white/[0.12] p-2 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              aria-current={pathname === item.link ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "flex h-12 items-center rounded-[20px] px-4 text-lg font-medium",
                pathname === item.link ? "bg-white/[0.08] text-white" : "text-neutral-400"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
