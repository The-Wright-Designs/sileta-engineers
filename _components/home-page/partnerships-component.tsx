import Image from "next/image";
import { Handshake, Infinity, Lightbulb } from "lucide-react";
import generalData from "@/_data/general-data.json";
import LineHeading from "@/_components/ui/section-headings/line-heading";
import PageWrapper from "@/_lib/utils/page-wrapper";

const icons = {
  handshake: Handshake,
  lightbulb: Lightbulb,
  infinity: Infinity,
};

export default function PartnershipsComponent() {
  const { cards } = generalData.homePage.partnerships;

  return (
    <div
      id="partnerships"
      className="bg-navy scroll-mt-15 desktop:scroll-mt-23 desktop:scroll-mt-23"
    >
      <PageWrapper cssClasses="pt-[60px] flex flex-col gap-10 min-[600px]:pb-[60px] min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:grid-rows-[1fr_auto]">
        <div className="flex flex-col gap-10 min-[900px]:col-start-1 min-[900px]:row-span-2 min-[900px]:row-start-1">
          <LineHeading
            heading="Partnerships"
            subheading="Partnership behind progress"
            cssClasses="[&>h2]:text-[34px] min-[350px]:[&>h2]:text-[36px]"
          />
          <div className="flex flex-col gap-5">
            {cards.map(({ icon, title, text }) => {
              const Icon = icons[icon as keyof typeof icons];

              return (
                <div
                  key={title}
                  className="bg-teal flex flex-col gap-5 rounded-xs p-5"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={24} color="#ffffff" />
                    <h3 className="text-white">{title}</h3>
                  </div>
                  <p className="text-white">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
        <p className="border-y border-white/50 py-5 text-center text-[32px] font-normal text-white uppercase min-[900px]:col-start-2 min-[900px]:row-start-2 min-[900px]:border-y-0 min-[900px]:py-0 min-[900px]:-mt-5">
          We build enduring partnerships.
        </p>
        <div className="relative -mx-8 aspect-[4/3] w-[calc(100%+64px)] min-[600px]:aspect-video min-[600px]:mx-0 min-[600px]:w-full min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:aspect-auto">
          <Image
            src="/images/partnerships.png"
            alt="Business meeting around a boardroom table"
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </PageWrapper>
    </div>
  );
}
