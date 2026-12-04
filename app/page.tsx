import HeroComponent from "@/_components/home-page/hero-component";
import OurApproachComponent from "@/_components/home-page/our-approach-component";
import ServicesComponent from "@/_components/home-page/services-component";

export default function HomePage() {
  return (
    <div>
      <HeroComponent />
      <OurApproachComponent />
      <ServicesComponent />
    </div>
  );
}
