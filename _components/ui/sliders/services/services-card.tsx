import classNames from "classnames";

interface ServicesCardProps {
  heading: string;
  paragraph: string;
  index: number;
  cssClasses?: string;
}

export default function ServicesCard({
  heading,
  paragraph,
  index,
  cssClasses,
}: ServicesCardProps) {
  return (
    <div
      className={classNames(
        "flex h-full flex-col gap-5 rounded-[2px] p-7",
        index % 2 === 0 ? "bg-grey" : "bg-teal",
        cssClasses,
      )}
    >
      <div className="border-b-2 border-white pb-3">
        <h5 className="text-[20px] break-words text-white uppercase">
          {heading}
        </h5>
      </div>
      <p className="text-white">{paragraph}</p>
    </div>
  );
}
