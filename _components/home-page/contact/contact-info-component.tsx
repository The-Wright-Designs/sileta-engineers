import classNames from "classnames";
import generalData from "@/_data/general-data.json";
import ShowEmailAddress from "@/_components/ui/contact/show-email-address";
import ShowPhoneNumber from "@/_components/ui/contact/show-phone-number";

interface ContactInfoComponentProps {
  cssClasses?: string;
}

export default function ContactInfoComponent({
  cssClasses,
}: ContactInfoComponentProps) {
  const { address } = generalData.contact;

  return (
    <div
      className={classNames(
        "flex flex-col gap-7 min-[900px]:gap-5",
        cssClasses,
      )}
    >
      <div className="flex flex-col gap-3 min-[900px]:flex-row min-[900px]:gap-0">
        <p className="font-normal min-[900px]:w-[75px] min-[900px]:shrink-0">
          Phone:
        </p>
        <ShowPhoneNumber />
      </div>
      <div className="flex flex-col gap-3 min-[900px]:flex-row min-[900px]:gap-0">
        <p className="font-normal min-[900px]:w-[75px] min-[900px]:shrink-0">
          Email:
        </p>
        <ShowEmailAddress />
      </div>
      <div className="flex flex-col gap-3 min-[900px]:flex-row min-[900px]:gap-0">
        <p className="font-normal min-[900px]:w-[75px] min-[900px]:shrink-0">
          Address:
        </p>
        <p>{address}</p>
      </div>
    </div>
  );
}
