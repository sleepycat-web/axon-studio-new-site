"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialButtons } from "@/components/ui/contact-links";
import Logo from "@/components/ui/logo";
import { usePathname, useRouter } from "next/navigation";

const linkGroups = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Case studies", href: "/", sectionId: "case-study" },
      { label: "FAQs", href: "/", sectionId: "faq" },
      { label: "Testimonials", href: "/", sectionId: "testimonials" },
      { label: "Projects", href: "/portfolio" },
    ],
  },
];

const linkClass = "text-base leading-6 text-neutral-400 transition-colors hover:text-white";

const Footer: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (!sectionId) return;
    e.preventDefault();
    if (pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      sessionStorage.setItem("scrollTarget", sectionId);
      router.push("/");
    }
  };

  return (
    <footer className="border-t border-white/[0.12]">
      <div className="site-container pt-16 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.7fr_0.8fr_0.8fr_1.5fr] lg:gap-x-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 max-w-sm text-balance text-base leading-6 text-neutral-400">
              Software infrastructure for businesses
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <SocialButtons />
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-base font-medium leading-6 text-neutral-100">{group.title}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleSectionClick(e, (link as any).sectionId)}
                      className={linkClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Link
            href="/contact"
            className="group col-span-2 flex flex-col justify-between gap-8 rounded-2xl bg-accent-500 p-6 text-on-accent lg:col-span-1"
          >
            <span>
              <span className="block text-2xl font-medium leading-7 tracking-[-0.02em]">Have a system to build?</span>
              <span className="mt-2 block text-base leading-6">Show us what slows your team down and we will plan the fix</span>
            </span>
            <span className="inline-flex h-12 w-fit items-center gap-3 rounded-xl bg-[var(--cta-button)] pl-5 pr-4 text-base font-medium text-[color:var(--cta-button-text)] transition-colors group-hover:bg-[var(--button-hover)]">
              Book a Call
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        <div className="mt-16 flex flex-col gap-4 sm:mt-20 border-t border-white/[0.12] pb-8 pt-6 text-sm text-neutral-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Axon Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy policy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms of service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
