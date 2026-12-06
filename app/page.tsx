import HeroComponent from "@/_components/home-page/hero-component";
import OurApproachComponent from "@/_components/home-page/our-approach-component";
import ServicesComponent from "@/_components/home-page/services-component";
import WorkingMethodComponent from "@/_components/home-page/working-method";

export default function HomePage() {
  return (
    <div>
      <HeroComponent />
      <OurApproachComponent />
      <ServicesComponent />
      <WorkingMethodComponent />
    </div>
  );
}
