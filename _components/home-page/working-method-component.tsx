import Image from "next/image";
import generalData from "@/_data/general-data.json";
import Accordion from "@/_components/ui/accordion";
import BlockHeading from "@/_components/ui/section-headings/block-heading";
import PageWrapper from "@/_lib/utils/page-wrapper";

export default function WorkingMethodComponent() {
  const { items } = generalData.homePage.workingMethod;

  return (
    <PageWrapper cssClasses="pt-[60px] flex flex-col gap-10 min-[900px]:flex-row min-[600px]:pb-[60px]">
      <div className="flex flex-col gap-10 min-[900px]:flex-1 min-[900px]:order-2">
        <BlockHeading
          heading="Working Method"
          subheading="From brief to built"
        />
        <Accordion
          name="working-method"
          items={items.map(({ title, content }) => ({
            title,
            content: <p>{content}</p>,
          }))}
        />
      </div>
      <div className="relative -mx-8 aspect-[4/3] w-[calc(100%+64px)] min-[600px]:mx-0 min-[600px]:aspect-video min-[600px]:w-full min-[900px]:aspect-auto min-[900px]:flex-1 min-[900px]:self-stretch">
        <Image
          src="/images/working-method.png"
          alt="Engineers inspecting a project site"
          fill
          sizes="(min-width: 800px) 50vw, 100vw"
          className="object-cover object-left min-[600px]:rounded-xs min-[900px]:object-[30%_50%] desktop:object-left"
        />
      </div>
    </PageWrapper>
  );
}
