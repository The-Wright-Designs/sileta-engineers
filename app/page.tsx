import ContactComponent from "@/_components/home-page/contact-component";
import FeaturedProjectComponent from "@/_components/home-page/featured-project-component";
import HeroComponent from "@/_components/home-page/hero-component";
import OurApproachComponent from "@/_components/home-page/our-approach-component";
import PartnershipsComponent from "@/_components/home-page/partnerships-component";
import ServicesComponent from "@/_components/home-page/services-component";
import WhatWeValueComponent from "@/_components/home-page/what-we-value-component";
import WorkingMethodComponent from "@/_components/home-page/working-method-component";

export default function HomePage() {
  return (
    <div>
      <HeroComponent />
      <OurApproachComponent />
      <ServicesComponent />
      <WorkingMethodComponent />
      <WhatWeValueComponent />
      <FeaturedProjectComponent />
      <PartnershipsComponent />
      <ContactComponent />
    </div>
  );
}
