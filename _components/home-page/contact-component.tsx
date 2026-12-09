import Image from "next/image";
import BlockHeading from "@/_components/ui/section-headings/block-heading";
import ContactInfoComponent from "@/_components/home-page/contact/contact-info-component";
import ContactFormComponent from "@/_components/home-page/contact/contact-form-component";
import PageWrapper from "@/_lib/utils/page-wrapper";

export default function ContactComponent() {
  return (
    <div id="contact" className="scroll-mt-15 desktop:scroll-mt-23">
      <PageWrapper cssClasses="py-[60px] min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-10">
        <div className="flex flex-col gap-10">
          <BlockHeading
            heading="Contact"
            subheading="Let's engineer together"
          />
          <ContactInfoComponent />
          <ContactFormComponent />
        </div>
        <div className="hidden min-[900px]:flex min-[900px]:flex-col min-[900px]:gap-10">
          {["contact-1", "contact-2"].map((image) => (
            <div key={image} className="relative flex-1">
              <Image
                src={`/images/${image}.jpg`}
                alt=""
                fill
                sizes="50vw"
                className="rounded-xs object-cover"
              />
            </div>
          ))}
        </div>
      </PageWrapper>
    </div>
  );
}
