import classNames from "classnames";

type BlockHeadingProps = {
  heading: string;
  subheading?: string;
  cssClasses?: string;
};

export default function BlockHeading({
  heading,
  subheading,
  cssClasses,
}: BlockHeadingProps) {
  return (
    <div
      className={classNames(
        "bg-teal flex w-full flex-col gap-3 rounded-xs p-5 pb-6",
        cssClasses,
      )}
    >
      <h2 className="text-white uppercase -mb-1">{heading}</h2>
      {subheading && <h3 className="text-white">{subheading}</h3>}
    </div>
  );
}
