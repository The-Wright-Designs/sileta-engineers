import Image from "next/image";
import generalData from "@/_data/general-data.json";
import ButtonLink from "@/_components/ui/buttons/button-link";
import BlockHeading from "@/_components/ui/section-headings/block-heading";
import PageWrapper from "@/_lib/utils/page-wrapper";

export default function FeaturedProjectComponent() {
  const { title, description, pdfLink, keySystems } =
    generalData.homePage.featuredProject;

  return (
    <PageWrapper cssClasses="py-[60px] flex flex-col gap-10 min-[1000px]:grid min-[1000px]:grid-cols-[5fr_7fr] min-[1000px]:grid-rows-[auto_1fr] min-[1000px]:items-start">
      <BlockHeading
        heading="Featured Project"
        cssClasses="min-[1000px]:col-start-1 min-[1000px]:row-start-1"
      />
      <div className="flex flex-col gap-5 min-[1000px]:contents">
        <Image
          src="/images/featured-project.jpg"
          alt={title}
          width={699}
          height={466}
          className="aspect-[4/3] h-auto w-full rounded-xs object-cover min-[600px]:aspect-video min-[1000px]:col-start-2 min-[1000px]:row-span-2 min-[1000px]:row-start-1 min-[1000px]:aspect-auto min-[1000px]:h-full min-[1000px]:self-stretch"
        />
        <div className="flex flex-col gap-5 min-[1000px]:col-start-1 min-[1000px]:row-start-2">
          <h3>{title}</h3>
          <p className="text-grey">{description}</p>
          <ButtonLink
            variant="navy"
            href={pdfLink || undefined}
            target="_blank"
            cssClasses="w-full min-[1000px]:w-auto min-[1000px]:self-start"
          >
            View featured project
          </ButtonLink>
          <hr className="border-grey/30" />
          <div className="flex flex-col gap-5">
            <p className="font-normal">Key systems:</p>
            <ul className="flex flex-wrap gap-x-3 gap-y-2 min-[1000px]:gap-2">
              {keySystems.map((system) => (
                <li
                  key={system}
                  className="bg-teal rounded-xs px-1.5 py-[7px] text-[11px] text-white min-[1000px]:p-2 min-[1000px]:text-[12px] desktop:transition-transform desktop:duration-300 desktop:delay-100 desktop:ease-in-out desktop:hover:scale-104 desktop:hover:cursor-default"
                >
                  {system}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink
            variant="navy"
            href="/portfolio"
            cssClasses="mt-5 w-full min-[1000px]:mt-3 min-[1000px]:w-auto min-[1000px]:self-start"
          >
            View our portfolio
          </ButtonLink>
        </div>
      </div>
    </PageWrapper>
  );
}
