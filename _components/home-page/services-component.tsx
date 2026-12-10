import Image from "next/image";
import generalData from "@/_data/general-data.json";
import LineHeading from "@/_components/ui/section-headings/line-heading";
import ButtonLink from "@/_components/ui/buttons/button-link";
import ServicesCard from "@/_components/ui/sliders/services/services-card";
import ServicesSlider from "@/_components/ui/sliders/services/services-slider";
import PageWrapper from "@/_lib/utils/page-wrapper";

export default function ServicesComponent() {
  const { cards } = generalData.homePage.services;

  return (
    <div id="services" className="overflow-x-clip bg-navy scroll-mt-15 desktop:scroll-mt-23">
      <PageWrapper cssClasses="py-15 flex flex-col gap-10 desktop:flex-row">
        <div className="contents desktop:flex desktop:flex-1 desktop:flex-col desktop:gap-10">
          <LineHeading
            heading="Services"
            cssClasses="order-1 desktop:order-none"
          />
          <div className="order-3 flex min-w-0 flex-col gap-10 desktop:order-none">
            <div className="flex flex-col gap-5">
              <h3 className="text-[24px] font-normal text-white">
                Engineering capabilities
              </h3>
              <p className="text-subheading text-white font-light">
                Integrated mechanical and electrical engineering, from design
                and coordination through to delivery.
              </p>
            </div>
            <div className="-mx-8 overflow-hidden tablet:-mx-10 desktop:hidden">
              <ServicesSlider data={cards} />
            </div>
            <div className="hidden grid-cols-2 gap-8 desktop:grid">
              {cards.map((card, index) => (
                <ServicesCard
                  key={index}
                  heading={card.heading}
                  paragraph={card.paragraph}
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="contents desktop:flex desktop:flex-1 desktop:flex-col desktop:gap-10">
          <div className="contents tablet:order-2 tablet:grid tablet:grid-cols-2 tablet:gap-10 desktop:order-none desktop:flex desktop:min-h-0 desktop:flex-1 desktop:flex-col">
            <div className="relative order-2 -mx-8 aspect-[4/3] w-[calc(100%+56px)] overflow-hidden min-[600px]:mx-0 min-[600px]:w-full min-[600px]:rounded-[2px] tablet:aspect-[4/3] desktop:order-none desktop:aspect-auto desktop:min-h-0 desktop:flex-1">
              <Image
                src="/images/services-1.png"
                alt="Engineer standing beside mechanical piping"
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 800px) 50vw, 100vw"
                className="object-cover object-[50%_28%] desktop:object-[50%_21%]"
              />
            </div>
            <div className="relative order-4 -mx-8 aspect-video w-[calc(100%+56px)] overflow-hidden min-[600px]:mx-0 min-[600px]:w-full min-[600px]:rounded-[2px] tablet:aspect-[4/3] desktop:order-none desktop:aspect-auto desktop:min-h-0 desktop:flex-1">
              <Image
                src="/images/services-2.png"
                alt="Rooftop air-conditioning units and piping"
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 800px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-5 flex flex-col gap-10 desktop:order-none desktop:gap-5">
            <p className="text-subheading text-white">
              <span className="text-subheading font-bold text-white">
                Specialist installations{" "}
              </span>
              including air-conditioning, artificial ventilation, hot water
              supply, medical gas, boilers, industrial kitchens, fire pumps,
              water tanks, standby generators and solar PV.
            </p>
            <ButtonLink
              variant="teal"
              href="/portfolio"
              cssClasses="w-full min-[600px]:w-auto min-[600px]:self-start"
            >
              Portfolio
            </ButtonLink>
          </div>
        </div>
      </PageWrapper>
    </div>
  );
}
