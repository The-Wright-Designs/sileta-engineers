import type { Metadata } from "next";
import generalData from "@/_data/general-data.json";
import LineHeading from "@/_components/ui/section-headings/line-heading";
import ButtonLink from "@/_components/ui/buttons/button-link";
import PortfolioCard from "@/_components/ui/sliders/portfolio/portfolio-card";
import PortfolioSlider from "@/_components/ui/sliders/portfolio/portfolio-slider";
import PageWrapper from "@/_lib/utils/page-wrapper";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected Sileta Engineers projects including chilled water systems, data centres, hospital infrastructure, high pressure gas, fuel handling and waste water treatment for clients such as the CSIR, Paratus and the South African Reserve Bank.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const { portfolio } = generalData;
  const rows = portfolio.filter((_, index) => index % 2 === 0);

  return (
    <div className="bg-navy overflow-hidden">
      <PageWrapper cssClasses="py-15 flex flex-col gap-10">
        <LineHeading heading="Portfolio" />
        <div className="-mx-8 tablet:-mx-10 min-[1000px]:hidden">
          <PortfolioSlider data={portfolio} />
        </div>
        <div className="hidden flex-col gap-10 min-[1000px]:flex">
          {rows.map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-2 gap-10 border-b border-white/50 pb-10 last:border-b-0 last:pb-0"
            >
              {portfolio
                .slice(rowIndex * 2, rowIndex * 2 + 2)
                .map((item, index) => (
                  <PortfolioCard
                    key={item.image}
                    category={item.category}
                    client={item.client}
                    description={item.description}
                    image={item.image}
                    imageAlt={`${item.client} - ${item.category}`}
                    reverse={index === 1}
                    priority={rowIndex === 0}
                  />
                ))}
            </div>
          ))}
        </div>
        <ButtonLink href="/#contact" cssClasses="w-full min-[600px]:hidden">
          Contact
        </ButtonLink>
      </PageWrapper>
    </div>
  );
}
