import classNames from "classnames";
import Image from "next/image";
import generalData from "@/_data/general-data.json";
import BlockHeading from "@/_components/ui/section-headings/block-heading";
import PageWrapper from "@/_lib/utils/page-wrapper";

export default function OurApproachComponent() {
  const { cards } = generalData.homePage.ourApproach;

  return (
    <PageWrapper cssClasses="py-[60px] flex flex-col gap-10 min-[1000px]:flex-row">
      <div className="flex flex-col gap-10 min-[1000px]:flex-1 min-[1000px]:gap-7">
        <BlockHeading heading="Our Approach" />
        <h3>
          Engineering is more than solving obvious problems. It is seeing
          subsequent moves.
        </h3>
        <hr className="border-grey/30" />
        <div className="flex flex-col gap-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className={classNames(
                "border-teal flex flex-col gap-5 min-[1000px]:border-r-0 min-[1000px]:border-l-6 min-[1000px]:pr-0 min-[1000px]:pl-6 min-[1000px]:text-left",
                index % 2 === 0
                  ? "border-l-6 pl-6"
                  : "border-r-6 pr-6 text-right",
              )}
            >
              <h4 className="text-[18px] uppercase">{card.title}</h4>
              <p className="text-grey">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-10 min-[1000px]:flex-1">
        <Image
          src="/images/our-approach.png"
          alt="Gold chess king on a chess board"
          priority
          width={1280}
          height={720}
          className="-mx-8 aspect-[4/3] h-auto w-[calc(100%+56px)] max-w-none object-cover min-[600px]:mx-0 min-[600px]:w-full min-[1000px]:aspect-auto min-[1000px]:min-h-0 min-[1000px]:flex-1 min-[1000px]:rounded-xs"
        />
        <div className="border-grey flex flex-col gap-4 border-y-2 py-5 text-center min-[1000px]:gap-0.5 min-[1000px]:border-y-0 min-[1000px]:py-0">
          <p className="text-[20px] min-[600px]:text-[32px]">
            Every project is a series of decisions.
          </p>
          <p className="text-[24px] font-normal min-[600px]:text-[36px]">
            We help make the right ones.
          </p>
        </div>
      </div>
    </PageWrapper>
  );
}
