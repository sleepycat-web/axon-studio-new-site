"use client";
import { ArrowUpRight } from "lucide-react";
import Unbroken from "@/components/ui/unbroken";
import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Navbar from "@/components/ui/layout/header";
import Footer from "@/components/ui/layout/footer";
import Cta1 from "@/components/ui/cta/cta1";
import Reviews from "@/components/ui/home/reviews";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Process from "@/components/ui/home/process";
import PortfolioHero from "@/components/ui/portfolio/portfolio-hero";
import Capabilities from "@/components/ui/portfolio/capabilities";
import ProjectResults from "@/components/ui/portfolio/project-results";
import CaseStudiesSection from "@/components/ui/portfolio/case-studies-section";

const ProjectPlaceholderSVG = ({ title }: { title: string }) => {
  return (
    <div className="w-full h-full bg-neutral-900/40 flex flex-col items-center justify-center relative overflow-hidden group/placeholder border border-white/5">
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      {/* Visual representation */}
      <div className="z-10 flex flex-col items-center gap-3 text-center px-4">
        <div className="w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400 group-hover/placeholder:scale-110 transition-transform duration-500">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        </div>
        <div>
          <span className="text-[9px] text-accent-400 uppercase tracking-widest font-normal">System Interface Mockup</span>
          <h4 className="mt-1 text-[11px] text-neutral-400 font-medium max-w-[220px] mx-auto leading-tight">{title}</h4>
        </div>
      </div>

      {/* Decorative linear lines */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-500/0 via-accent-500/30 to-accent-500/0" />
    </div>
  );
};

const GALLERY_SIZES = "(min-width: 1024px) 58vw, 100vw";

/** Gallery titles, by picture. Add a line here for every new gallery picture */
const IMAGE_TITLES: Record<string, string> = {
  "/assets/projects/tablepro/admin-panel.webp": "Admin Console",
  "/assets/projects/tablepro/pos.webp": "POS Terminal",
  "/assets/projects/tablepro/booking.webp": "Booking Page",
  "/assets/projects/tablepro/kitchen-display.webp": "Kitchen Display System (KDS)",
  "/assets/projects/tablepro/analytics.webp": "Aggregated Analytics Dashboard",
  "/assets/projects/tablepro/inventory.webp": "Inventory Control",
  "/assets/projects/agentic-crm/workflow.webp": "AI Agent Workflow",
  "/assets/projects/agentic-crm/leads.webp": "Lead Management",
  "/assets/projects/agentic-crm/outreach.webp": "Outreach Approval",
  "/assets/projects/agentic-crm/engagement.webp": "Engagement Tracking",
  "/assets/projects/salon/appointments.webp": "Appointments",
  "/assets/projects/salon/customers.webp": "Customer CRM",
  "/assets/projects/salon/memberships.webp": "Memberships",
  "/assets/projects/salon/billing.webp": "Billing",
  "/assets/projects/salon/inventory.webp": "Inventory",
  "/assets/projects/salon/phones.webp": "Mobile App",
  "/assets/projects/salon/desktop-and-phone.webp": "Desktop and Mobile App",
  "/assets/projects/journal/home.webp": "Journal Homepage",
  "/assets/projects/journal/editor-dashboard.webp": "Editor Dashboard",
  "/assets/projects/journal/editor-review.webp": "Peer Review Workflow",
  "/assets/projects/journal/special-issue.webp": "Special Issue Contents",
  "/assets/projects/journal/article.webp": "Article Page",
  "/assets/projects/journal/system-chart.webp": "System Architecture",
  "/assets/projects/journal/process-chart.webp": "From Submission to Archive",
  "/assets/projects/sbom/components.webp": "Software Inventory (SBOM)",
  "/assets/projects/sbom/vulnerabilities.webp": "Vulnerability Register",
  "/assets/projects/sbom/compare.webp": "Scan Comparison",
  "/assets/projects/sbom/cryptography.webp": "Cryptography Inventory (CBOM)",
  "/assets/projects/sbom/trend.webp": "Vulnerability Trend & Risk Score",
  "/assets/projects/manufacturing/crm.webp": "Sales CRM",
  "/assets/projects/manufacturing/vendors.webp": "Supplier & Procurement Portal",
  "/assets/projects/manufacturing/inventory.webp": "Inventory Management",
  "/assets/projects/manufacturing/logistics.webp": "Logistics & Dispatch",
  "/assets/projects/diagnostics/customer-app.webp": "Customer App",
  "/assets/projects/diagnostics/patient-records.webp": "Patient Records",
  "/assets/projects/diagnostics/staff-phones.webp": "Employee App",
  "/assets/projects/diagnostics/staff-directory.webp": "Staff Directory",
};

const ProjectGallery = ({ title, images }: { title: string; images?: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen || !images || images.length === 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, images]);

  if (!images || images.length === 0) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const currentImage = images[currentIndex];
  const isPlaceholder = !currentImage || currentImage.startsWith("placeholder");

  const getImageTitle = (img: string, idx: number) => {
    if (img) {
      if (img.includes(":")) {
        return img.substring(img.indexOf(":") + 1);
      }
      if (IMAGE_TITLES[img]) return IMAGE_TITLES[img];
    }
    return `${title} (Mockup ${idx + 1})`;
  };

  const getPlaceholderTitle = () => {
    return getImageTitle(currentImage, currentIndex);
  };

  return (
    <>
      <div
        onClick={() => setIsLightboxOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsLightboxOpen(true);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open photo gallery for ${title}`}
        className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden group border border-white/[0.12] cursor-pointer focus:outline-none focus:ring-[1px] focus:ring-accent-400"
      >
        {isPlaceholder ? (
          <ProjectPlaceholderSVG title={getPlaceholderTitle()} />
        ) : (
          <div className="relative w-full h-full bg-neutral-950 flex items-center justify-center">
            {images.map((img, idx) => {
              if (img.toLowerCase().endsWith(".pdf")) {
                return (
                  <div
                    key={img}
                    className={`absolute inset-0 bg-white flex items-center justify-center overflow-hidden pointer-events-none transition-opacity duration-300 ${idx === currentIndex ? "opacity-100" : "opacity-0"
                      }`}
                  >
                    {idx === currentIndex && (
                      <iframe
                        src={`${img}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                        className="absolute top-1/2 left-0 w-full pointer-events-none"
                        style={{ height: '200%', border: 'none', transform: 'translateY(-50%)' }}
                        scrolling="no"
                        tabIndex={-1}
                      />
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={img}
                  className={`absolute inset-0 transition-opacity duration-300 ${idx === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                >
                  <Image
                    src={img}
                    alt={`Screenshot of ${getImageTitle(img, idx)} interface within the ${title} application`}
                    fill
                    sizes={GALLERY_SIZES}
                    className={
                      img.toLowerCase().includes("booking") ||
                        img.toLowerCase().includes("vhss") ||
                        img.toLowerCase().includes("tpss") ||
                        img.toLowerCase().includes("sonass") ||
                        img.toLowerCase().includes("docbox")
                        ? "object-contain object-center"
                        : "object-cover object-top"
                    }
                    priority={idx === 0 || idx === currentIndex}
                  />
                </div>
              );
            })}
          </div>
        )}
        {currentImage.toLowerCase().endsWith(".pdf") && (
          <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 bg-black text-white text-xs font-normal rounded-full shadow-lg flex items-center gap-1.5 border border-white/10 pointer-events-none">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            PDF
          </div>
        )}
        {images.length > 1 && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-100 transition-opacity duration-300 flex items-center justify-between px-3 pointer-events-none">
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="pointer-events-auto p-2 rounded-full bg-black/40 text-white hover:bg-black/80 backdrop-blur-sm transition-colors border border-white/10 z-10"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="pointer-events-auto p-2 rounded-full bg-black/40 text-white hover:bg-black/80 backdrop-blur-sm transition-colors border border-white/10 z-10"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`pointer-events-auto relative w-1.5 h-1.5 rounded-full before:absolute before:-inset-x-[3px] before:-inset-y-2.5 before:content-[''] transition-colors ${idx === currentIndex ? "bg-white" : "bg-white/40 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Lightbox Modal rendered at body level to escape transform/filter stacking contexts */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isLightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center"
              onClick={() => setIsLightboxOpen(false)}
            >
              {/* Close button */}
              <motion.button
                type="button"
                aria-label="Close"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={() => setIsLightboxOpen(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all duration-200 z-[10000]"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Lightbox content container (90% width, 80% height) */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ delay: 0.05, duration: 0.25 }}
                className={`relative flex items-center justify-center overflow-hidden ${currentImage.toLowerCase().endsWith(".pdf") ? "w-[95%] h-[95%]" : "w-[90%] h-[78%]"
                  }`}
                onClick={(e) => e.stopPropagation()}
              >
                {isPlaceholder ? (
                  <ProjectPlaceholderSVG title={getPlaceholderTitle()} />
                ) : currentImage.toLowerCase().endsWith(".pdf") ? (
                  <iframe
                    src={`${currentImage}#zoom=100`}
                    className="w-full h-full bg-white rounded-lg shadow-2xl"
                    style={{ border: 'none' }}
                  />
                ) : (
                  <React.Fragment key={currentImage}>
                    {/* Already loaded by the card, so the next picture shows at once while the sharp one arrives */}
                    <Image src={currentImage} alt="" aria-hidden fill sizes={GALLERY_SIZES} loading="eager" className="object-contain object-center" />
                    <Image
                      src={currentImage}
                      alt={`Detailed view of ${getPlaceholderTitle()} for the ${title} system dashboard`}
                      fill
                      sizes="90vw"
                      loading="eager"
                      className="object-contain object-center"
                    />
                  </React.Fragment>
                )}

                {/* Navigation arrows in Lightbox */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="absolute left-0 p-3 rounded-full bg-black/60 text-white hover:bg-black/90 backdrop-blur-sm transition-all border border-white/10 hover:scale-110 z-10"
                    >
                      <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="absolute right-0 p-3 rounded-full bg-black/60 text-white hover:bg-black/90 backdrop-blur-sm transition-all border border-white/10 hover:scale-110 z-10"
                    >
                      <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Indicator badge */}
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-sm text-white/80 font-medium z-10">
                  {currentIndex + 1} / {images.length}
                </div>
              </motion.div>

              {/* Subtitle / caption (High contrast off-white card to prevent black-on-black confusion) */}
              {!currentImage.toLowerCase().endsWith(".pdf") && (
                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ delay: 0.1 }}
                  className="absolute bottom-6 left-0 right-0 flex flex-col items-center pointer-events-none z-10"
                >
                  <div className="bg-neutral-100 border border-white/10 px-6 py-3 rounded-2xl text-center shadow-2xl">
                    <h4 className="text-neutral-900 font-normal text-base sm:text-lg">{getPlaceholderTitle()}</h4>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

const showcaseItems = [
  {
    title: "Clayo AI",
    link: "https://www.clayo.ai/",
    src: "/assets/websites/clayo.webp",
    isFiveFour: false,
    category: "Conversational AI Platform"
  },
  {
    title: "Chai Mine",
    link: "https://chaimine.com/",
    src: "/assets/websites/chai-mine.webp",
    isFiveFour: false,
    category: "Website"
  },
  {
    title: "TablePro",
    link: "https://tablepro.axonstudio.in/",
    src: "/assets/websites/tablepro.webp",
    isFiveFour: false,
    category: "Restaurant Booking System"
  },
  {
    title: "Blackmont Academy",
    link: "https://blackmontacademy.com/",
    src: "/assets/websites/blackmont-academy.webp",
    isFiveFour: false,
    category: "Website"
  },
  {
    title: "Axon Studio",
    link: "https://axonstudio.in/",
    src: "/assets/websites/axon-studio.webp",
    isFiveFour: false,
    category: "Agency Landing Page"
  },
  {
    title: "Ask Insights",
    link: "https://askinsights.uk/",
    src: "/assets/websites/ask-insights.webp",
    isFiveFour: false,
    category: "HR & OB Consultancy"
  },
  {
    title: "Astita Media",
    link: "https://astitamedia.com/",
    src: "/assets/websites/astita-media.webp",
    isFiveFour: false,
    category: "Content Agency"
  },
  {
    title: "3 Hour Creator",
    link: "https://3hcreator.com/",
    src: "/assets/websites/3-hour-creator.webp",
    isFiveFour: false,
    category: "Creative Studio"
  },
  {
    title: "Wordsmith Strategy Hub",
    link: "https://wordsmithstrategyhub.com/",
    src: "/assets/websites/wordsmith.webp",
    isFiveFour: false,
    category: "Consultancy & Training"
  },
  {
    title: "U First Coaching",
    link: "https://ufirstcoaching.co.uk/",
    src: "/assets/websites/u-first-coaching.webp",
    isFiveFour: false,
    category: "Life Coaching"
  },
  {
    title: "Opinion",
    link: "https://journal.wordsmithstrategyhub.com/",
    src: "/assets/websites/journal.webp",
    isFiveFour: false,
    category: "Academic Journal"
  },
];


const SHOWCASE_SIZES = "(min-width: 1360px) 1280px, 100vw";
const THUMB_SIZES = "112px";

/** `more` is the end of the sentence, left out on phones */
const websitePoints: { text: string; more?: string }[] = [
  { text: "High-converting business websites and lead systems", more: " aligned with sales objectives" },
  { text: "SEO-aligned architecture for long-term organic visibility" },
];

const WebShowcase = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();

  const updateScrollState = () => {
    const el = stripRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollStrip = (dir: "left" | "right") => {
    const el = stripRef.current;
    if (!el) return;
    const step = Math.max(160, el.clientWidth * 0.7);
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("resize", updateScrollState);
      clearTimeout(resumeTimer.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || !hasEnteredView) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % showcaseItems.length);
    }, 6000); // Slower autoplay: 6 seconds per slide
    return () => clearInterval(timer);
  }, [isAutoPlaying, hasEnteredView]);

  const goTo = (idx: number) => {
    setCurrent(idx);
    setIsAutoPlaying(false);
    // Autoplay resumes 10 seconds after the last click, not the first
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const next = () => goTo((current + 1) % showcaseItems.length);
  const prev = () => goTo((current - 1 + showcaseItems.length) % showcaseItems.length);

  return (
    <div ref={containerRef} className="mt-12">
      {/* Main showcase container - 16:9 ratio on desktop */}
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            prev();
          }
        }}
        aria-label="Web showcase gallery. Use left and right arrow keys to navigate."
        className="relative w-full aspect-[5/3] sm:aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 glass-card group focus:outline-none focus:ring-[1px] focus:ring-accent-400"
      >
        {showcaseItems.map((item, idx) => {
          const isNear = idx === current ||
            idx === (current + 1) % showcaseItems.length ||
            idx === (current - 1 + showcaseItems.length) % showcaseItems.length;
          return (
            <div
              key={item.src}
              className={`absolute inset-0 transition-opacity duration-300 ${idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
            >
              {item.isFiveFour ? (
                // Centered image using object-contain - keeps natural aspect ratio (e.g. 5:4 or vertical) and fits height
                <div className="relative w-full h-full flex items-center justify-center bg-neutral-950">
                  {/* Small copy, shown until the full picture has loaded */}
                  <Image src={item.src} alt="" aria-hidden fill sizes={THUMB_SIZES} className="object-contain object-center" />
                  <Image
                    src={item.src}
                    alt={`${item.title} ${item.category} web interface showcase`}
                    fill
                    sizes={SHOWCASE_SIZES}
                    className="object-contain object-center"
                    priority={isNear}
                  />
                </div>
              ) : (
                // Full Widescreen Layout
                <div className="relative w-full h-full">
                  {/* Small copy, shown until the full picture has loaded */}
                  <Image src={item.src} alt="" aria-hidden fill sizes={THUMB_SIZES} className="object-cover object-left-top sm:object-top" />
                  <Image
                    src={item.src}
                    alt={`${item.title} ${item.category} web interface showcase`}
                    fill
                    sizes={SHOWCASE_SIZES}
                    className="object-cover object-left-top sm:object-top"
                    priority={isNear}
                  />
                </div>
              )}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none z-10" />

              {/* The whole picture opens the live site */}
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={idx === current ? 0 : -1}
                aria-hidden={idx !== current}
                aria-label={`Visit the ${item.title} website (opens in a new tab)`}
                className="peer absolute inset-0 z-10 rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-400"
              />

              {/* Title overlay - positioned bottom-left. Underlined while the link above is hovered or focused */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 z-10 pointer-events-none underline-offset-4 peer-hover:[&_h3]:underline peer-focus-visible:[&_h3]:underline">
                <div className="max-w-xl">
                  <h3 className="text-base sm:text-2xl lg:text-3xl font-normal text-white tracking-tight">
                    {item.title}
                    <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="ml-1.5 inline-block h-[0.9em] w-[0.9em] align-[-0.08em]" />
                  </h3>
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-3 sm:px-4 z-20 pointer-events-none">
          <button type="button" aria-label="Previous website" onClick={prev} className="pointer-events-auto p-2 sm:p-3 rounded-full bg-black/50 text-white hover:bg-black/80 backdrop-blur-sm transition-all border border-white/10 hover:scale-110">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button type="button" aria-label="Next website" onClick={next} className="pointer-events-auto p-2 sm:p-3 rounded-full bg-black/50 text-white hover:bg-black/80 backdrop-blur-sm transition-all border border-white/10 hover:scale-110">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Counter badge */}
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-xs text-white/80 font-medium z-20">
          {current + 1} / {showcaseItems.length}
        </div>
      </div>

      {/* Thumbnail strip with edge arrows */}
      <div className="mt-4 relative">
        {/* Left arrow — only when scrolled right */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollStrip("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-neutral-900/90 text-white hover:bg-neutral-800 border border-white/10 transition-all"
            aria-label="Scroll thumbnails left"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div
          ref={stripRef}
          onScroll={updateScrollState}
          className="flex gap-2 overflow-x-auto overflow-y-visible py-2 scrollbar-hide lg:overflow-visible"
        >
          {showcaseItems.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => goTo(idx)}
              className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 lg:h-auto lg:w-auto lg:min-w-0 lg:flex-1 lg:aspect-[3/2] rounded-xl overflow-hidden border-2 transition-all duration-300 ${idx === current
                ? "border-accent-400 ring-2 ring-accent-400/30 scale-105"
                : "border-white/10 hover:border-white/30 opacity-60 hover:opacity-100"
                }`}
            >
              <Image src={item.src} alt={`Thumbnail navigation for ${item.title} project`} fill sizes={THUMB_SIZES} className="object-cover object-top" />
            </button>
          ))}
        </div>

        {/* Right arrow — only when more content to the right */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollStrip("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-neutral-900/90 text-white hover:bg-neutral-800 border border-white/10 transition-all"
            aria-label="Scroll thumbnails right"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

const projects = [
  {
    title: "Multi-Outlet Restaurant POS & Franchise Control System",
    link: "https://tablepro.axonstudio.in/",
    industry: "Restaurant & Hospitality",
    tag: "Operations Infrastructure",
    mobileTag: "Restaurant Operations Infrastructure",
    description:
      "Centralized POS and operations system for restaurant franchises covering billing, table flow, kitchen coordination, self-ordering and performance across outlets.",


    results: [
      "Unified billing and kitchen operations across outlets",
      "Self-ordering kiosks reduced front-of-house dependency",
      "Centralized reporting for franchise-level decision making",
    ],
    images: [
      "/assets/projects/tablepro/admin-panel.webp",
      "/assets/projects/tablepro/pos.webp",
      "/assets/projects/tablepro/booking.webp",
      "/assets/projects/tablepro/kitchen-display.webp",
      "/assets/projects/tablepro/analytics.webp",
      "/assets/projects/tablepro/inventory.webp"
    ]
  },
  {
    id: "agentic-crm",
    title: "Agentic CRM for Sales\u00a0Teams",
    industry: "Sales & Business Development",
    tag: "AI Sales CRM",
    mobileTag: "AI Sales CRM",
    description:
      "AI agents find and qualify companies that fit your profile, run omnichannel outreach across platforms and log every reply. Your team approves each lead and message.",
    results: [
      "Prospecting by industry, region and buying signal",
      "Omnichannel outreach and response tracking for every lead",
      "AI-drafted messages with approval before sending",
    ],
    images: [
      "/assets/projects/agentic-crm/workflow.webp",
      "/assets/projects/agentic-crm/leads.webp",
      "/assets/projects/agentic-crm/outreach.webp",
      "/assets/projects/agentic-crm/engagement.webp"
    ]
  },
  {
    id: "salon-booking",
    title: "Salon Chain Appointment & Workforce\u00a0Management",
    industry: "Salon & Wellness",
    tag: "Franchise Operations System",
    mobileTag: "Salon Franchise Operations System",
    description:
      "End-to-end management platform for salon franchises covering appointments, staff allocation, inventory tracking, and customer retention workflows across branches.",

    results: [
      "Single dashboard for multi-location franchise control",
      "Dynamic staff scheduling aligned to appointment load",
      "Staff performance and payroll tracking in one system",
    ],
    images: [
      "/assets/projects/salon/appointments.webp",
      "/assets/projects/salon/customers.webp",
      "/assets/projects/salon/memberships.webp",
      "/assets/projects/salon/billing.webp",
      "/assets/projects/salon/inventory.webp",
      "/assets/projects/salon/phones.webp",
      "/assets/projects/salon/desktop-and-phone.webp"
    ]
  },
  {
    id: "opinion-journal",
    // The non-breaking space keeps "Journal Management" on one line
    title: "Journal\u00a0Management System",
    link: "https://journal.wordsmithstrategyhub.com/",
    industry: "Education & Publishing",
    tag: "Journal Management Platform",
    mobileTag: "Journal Management Platform",
    description:
      "Website and editorial system for a peer-reviewed business journal. Authors submit and pay online, editors run review, and issues are archived.",
    results: [
      "Online submission, peer review and tracking",
      "48 papers in two issues, in one public archive",
      "UPI or PayPal fees, confirmed before publishing",
    ],
    images: [
      "/assets/projects/journal/home.webp",
      "/assets/projects/journal/editor-dashboard.webp",
      "/assets/projects/journal/editor-review.webp",
      "/assets/projects/journal/special-issue.webp",
      "/assets/projects/journal/article.webp",
      "/assets/projects/journal/system-chart.webp",
      "/assets/projects/journal/process-chart.webp"
    ]
  },
  {
    title: "Software Supply Chain Security & SBOM Platform",
    industry: "Cybersecurity & Compliance",
    tag: "Software Supply Chain Security",
    mobileTag: "Software Supply Chain Security",
    description:
      "Security platform that lists every software component in a codebase, checks for known vulnerabilities and tracks risk across the software supply chain.",
    results: [
      "SPDX, CycloneDX, Cryptographic and AI inventories",
      "Vulnerabilities listed with any fix versions",
      "Compares scans, scores risk and exports PDFs",
    ],
    images: [
      "/assets/projects/sbom/components.webp",
      "/assets/projects/sbom/vulnerabilities.webp",
      "/assets/projects/sbom/compare.webp",
      "/assets/projects/sbom/cryptography.webp",
      "/assets/projects/sbom/trend.webp"
    ]
  },
  {
    title: "Manufacturing CRM & Supply Chain Suite",
    industry: "Manufacturing & Industrial",
    tag: "Enterprise Workflow System",
    mobileTag: "Manufacturing Workflow System",
    description:
      "CRM and supply chain platform enabling manufacturers to manage leads, vendor coordination, procurement cycles, inventory movement, and order fulfillment.",

    results: [
      "Purchase orders, approvals and vendor alerts",
      "Material and product stock, with low-stock flags",
      "Reporting across sales, procurement, and logistics teams",
    ],
    images: [
      "/assets/projects/manufacturing/crm.webp",
      "/assets/projects/manufacturing/vendors.webp",
      "/assets/projects/manufacturing/inventory.webp",
      "/assets/projects/manufacturing/logistics.webp"
    ]
  },
  {
    id: "diagnostic-centre",
    title: "Diagnostic Centre Booking & Home Sample Collection App",
    industry: "Healthcare & Diagnostics",
    tag: "Healthcare Operations Platform",
    mobileTag: "Healthcare Operations Platform",
    description:
      "Booking and payment system for diagnostic centres, covering lab tests, home sample collection, digital reports and staff coordination.",
    results: [
      "Online lab test booking with secure payments",
      "Field staff update sample collections in real time",
      "Lab panel to manage technicians, routes and reports",
    ],
    images: [
      "/assets/projects/diagnostics/customer-app.webp",
      "/assets/projects/diagnostics/patient-records.webp",
      "/assets/projects/diagnostics/staff-phones.webp",
      "/assets/projects/diagnostics/staff-directory.webp"
    ]
  },
  // {
  //   title: "Automotive Dealership Service Records & Workshop Automation System",
  //   industry: "Automotive",
  //   tag: "Dealership Operations Platform",
  //   mobileTag: "Automotive Dealership Operations Platform",
  //   description:
  //     "Centralized dealership system designed to manage vehicle records, service history, workshop scheduling, automated reminders, and customer communication through integrated workflows.",
  //   results: [
  //     "Complete digital service history tracking for every vehicle",
  //     "Automated service reminders with WhatsApp integration",
  //     "Workshop job allocation and status tracking in one dashboard",
  //   ],
  //   images: ["placeholder-1", "placeholder-2"]
  // },

];

const ProjectTitle = ({ title, link }: { title: string; link?: string }) =>
  link ? (
    <a href={link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
      {title}
      <ArrowUpRight size={24} strokeWidth={1.75} aria-label="Opens in a new tab" className="ml-1 inline-block align-[-0.1em]" />
    </a>
  ) : (
    <>{title}</>
  );

export default function PortfolioPage() {
  const workRef = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const scrollToWork = () => workRef.current?.scrollIntoView({ behavior: "smooth" });

  // if the URL contains a hash when the page loads, scroll to the section
  useEffect(() => {
    if (window.location.hash === "#work") {
      scrollToWork();
      // clear the hash from url without scrolling again
      router.replace("/portfolio", { scroll: false });
    }
  }, [router]);

  return (
    <div className="bg-neutral-950 text-white">
      <Navbar />

      <PortfolioHero />

      <Capabilities />

      <section id="work" ref={workRef} className="scroll-mt-8 bg-neutral-925 py-12 text-white sm:py-32">
        <div className="site-container">
          <h2 className="display-lg">Software projects</h2>
          <div className="mt-12 flex flex-col gap-16 sm:mt-16 lg:gap-24">
            {projects.map((project) => (
              <article key={project.title} id={project.id} className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-12 lg:gap-x-16">
                <div className="lg:col-span-7">
                  <ProjectGallery title={project.title} images={project.images} />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base text-neutral-400">{project.industry}</p>
                  <h3 className="mt-2 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] max-[359px]:text-[26px] sm:text-4xl">
                    <ProjectTitle title={project.title} link={project.link} />
                  </h3>
                  <p className="mt-4 text-lg leading-7 text-neutral-400">{project.description}</p>
                  <ProjectResults results={project.results} className="mt-8" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="websites" className="scroll-mt-8 py-12 sm:py-32">
        <div className="site-container">
          <h2 className="display-lg">Websites</h2>
          <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2">
            {websitePoints.map(({ text, more }) => (
              <p key={text} className="text-balance border-t border-white/[0.12] pt-6 text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                <span className="block max-w-lg">
                  <Unbroken>{text}</Unbroken>
                  {more && <span className="max-sm:hidden">{more}</span>}
                </span>
              </p>
            ))}
          </div>
          <WebShowcase />
        </div>
      </section>

      <Process />
      <CaseStudiesSection />
      <Reviews />
      <Cta1 />
      <Footer />
    </div>
  );
}
