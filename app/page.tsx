import type { Metadata } from "next";

import ContactComponent from "@/_components/home-page/contact-component";
import FeaturedProjectComponent from "@/_components/home-page/featured-project-component";
import HeroComponent from "@/_components/home-page/hero-component";
import OurApproachComponent from "@/_components/home-page/our-approach-component";
import PartnershipsComponent from "@/_components/home-page/partnerships-component";
import ServicesComponent from "@/_components/home-page/services-component";
import WhatWeValueComponent from "@/_components/home-page/what-we-value-component";
import WorkingMethodComponent from "@/_components/home-page/working-method-component";

export const metadata: Metadata = {
  title: {
    absolute: "Sileta Engineers | Mechanical & Electrical Engineering",
  },
  description:
    "Experienced engineers delivering mechanical and electrical engineering, waste water treatment and multidisciplinary project management for buildings, infrastructure and communities across South Africa.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div>
      <HeroComponent />
      <div id="our-approach" className="scroll-mt-15 desktop:scroll-mt-23">
        <OurApproachComponent />
      </div>
      <ServicesComponent />
      <div id="working-method" className="scroll-mt-15 desktop:scroll-mt-23">
        <WorkingMethodComponent />
      </div>
      <WhatWeValueComponent />
      <FeaturedProjectComponent />
      <PartnershipsComponent />
      <ContactComponent />
    </div>
  );
}
