"use client";
import React from "react";
import Hero from "@/components/ui/home/hero";
import Navbar from "@/components/ui/layout/header";
import Services from "../components/ui/home/services";
import Process from "@/components/ui/home/process";
import Footer from "../components/ui/layout/footer";
import Cta1 from "../components/ui/cta/cta1";
import Reviews from "@/components/ui/home/reviews";
import Faq from "@/components/ui/about/faq";
import Work from "@/components/ui/home/work";
import Playbook from "@/components/ui/home/playbook";
import Results from "@/components/ui/home/results";
import CaseStudiesSection from "@/components/ui/portfolio/case-studies-section";

export default function Main() {
  React.useEffect(() => {
    const target = sessionStorage.getItem("scrollTarget");
    if (target) {
      sessionStorage.removeItem("scrollTarget");
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="bg-neutral-950 relative">
      <Navbar />
      <Hero />
      <Results />
      <Services />
      <Work />
      <Process />
      <CaseStudiesSection />
      <Playbook />
      <Reviews />
      <Faq />
      <Cta1 />
      <Footer />
    </div>
  );
}
