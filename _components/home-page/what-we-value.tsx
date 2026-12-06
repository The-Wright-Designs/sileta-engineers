import classNames from "classnames";
import Image from "next/image";
import generalData from "@/_data/general-data.json";
import ButtonLink from "@/_components/ui/buttons/button-link";
import LineHeading from "@/_components/ui/section-headings/line-heading";
import PageWrapper from "@/_lib/utils/page-wrapper";

const WhatWeValueImage = ({ cssClasses }: { cssClasses?: string }) => (
  <div className={classNames("relative", cssClasses)}>
    <Image
      src="/images/what-we-value.png"
      alt="Engineer in a hard hat and hi-vis vest holding plans on site"
      fill
      sizes="(min-width: 900px) 50vw, 100vw"
      className="object-cover min-[600px]:rounded-xs min-[600px]:object-[50%_40%] min-[900px]:object-center"
    />
  </div>
);

export default function WhatWeValueComponent() {
  const { items } = generalData.homePage.whatWeValue;

  return (
    <>
      <div className="bg-navy">
        <PageWrapper cssClasses="pt-[60px] flex flex-col gap-10 min-[600px]:pb-15 min-[900px]:flex-row">
          <div className="flex flex-col gap-10 min-[900px]:flex-1">
            <LineHeading
              heading="What We Value"
              subheading="Precision with purpose"
            />
            <div className="flex flex-col gap-5">
              {items.map(({ title, text }, index) => (
                <div key={title} className="flex flex-col gap-5">
                  {index > 0 && <hr className="border-white/25" />}
                  <h3 className="text-white">{title}</h3>
                  <p className="text-white">{text}</p>
                </div>
              ))}
            </div>
            <ButtonLink
              variant="teal"
              href="/#contact"
              cssClasses="w-full min-[600px]:w-auto min-[600px]:self-start"
            >
              Contact
            </ButtonLink>
          </div>
          <WhatWeValueImage cssClasses="-mx-8 aspect-[320/254] w-[calc(100%+64px)] min-[600px]:mx-0 min-[600px]:w-full min-[600px]:max-[900px]:hidden min-[900px]:aspect-auto min-[900px]:flex-1 min-[900px]:self-stretch" />
        </PageWrapper>
      </div>
      <PageWrapper cssClasses="hidden min-[600px]:max-[900px]:block pt-10">
        <WhatWeValueImage cssClasses="aspect-[4/3] w-full min-[600px]:aspect-video" />
      </PageWrapper>
    </>
  );
}
