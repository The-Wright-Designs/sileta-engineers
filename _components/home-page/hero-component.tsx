import Image from "next/image";
import ButtonLink from "@/_components/ui/buttons/button-link";

export default function HeroComponent() {
  return (
    <div className="bg-navy tablet:flex tablet:justify-center tablet:px-10 tablet:py-10 desktop:px-0">
      <div className="flex flex-col tablet:w-full tablet:flex-row tablet:items-stretch tablet:gap-10 desktop:items-center desktop:w-[1280px]">
        <div className="relative h-[380px] w-full tablet:h-auto tablet:flex-1 tablet:overflow-hidden tablet:rounded-[2px] desktop:h-[534px] desktop:w-[876px] desktop:flex-none">
          <Image
            src="/images/hero.jpg"
            alt="Building engineered by Sileta Engineers"
            fill
            sizes="(min-width: 1280px) 876px, 100vw"
            priority
            className="object-cover"
          />
          <div className="from-navy to-navy/0 absolute inset-0 hidden bg-linear-to-r to-[19.412%] tablet:block" />
        </div>
        <div className="flex flex-col items-center gap-10 px-8 py-15 tablet:flex-1 min-[600px]:items-start tablet:gap-5 tablet:p-0">
          <div className="flex w-full flex-col gap-5">
            <div className="border-teal border-b-4 pb-3">
              <h2 className="text-white uppercase">
                Integrated Engineering Services
              </h2>
            </div>
            <h3 className="text-white">
              Unlock value from mechanical and electrical engineering synergies
            </h3>
            <p className="text-white">Design / Coordination / Delivery</p>
          </div>
          <div className="bg-teal w-full rounded-[2px] p-5">
            <p className="text-white">
              With over 15 years of experience in mechanical and electrical
              engineering, Sileta Engineers delivers integrated services that are
              safe, functional and energy-efficient. We combine practical
              engineering knowledge with a solutions-driven approach, supporting
              every stage of a project from planning and design through to
              commissioning, so that our solutions perform as intended for years to
              come.
            </p>
          </div>
          <ButtonLink
            variant="white"
            href="/#services"
            cssClasses="w-full min-[600px]:w-auto"
          >
            Services
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
