import FeaturedProjectComponent from "@/_components/home-page/featured-project";
import HeroComponent from "@/_components/home-page/hero-component";
import OurApproachComponent from "@/_components/home-page/our-approach-component";
import ServicesComponent from "@/_components/home-page/services-component";
import WhatWeValueComponent from "@/_components/home-page/what-we-value";
import WorkingMethodComponent from "@/_components/home-page/working-method";

export default function HomePage() {
  return (
    <div>
      <HeroComponent />
      <OurApproachComponent />
      <ServicesComponent />
      <WorkingMethodComponent />
      <WhatWeValueComponent />
      <FeaturedProjectComponent />
    </div>
  );
}
