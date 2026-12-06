import classNames from "classnames";

type LineHeadingProps = {
  heading: string;
  subheading?: string;
  cssClasses?: string;
};

export default function LineHeading({
  heading,
  subheading,
  cssClasses,
}: LineHeadingProps) {
  return (
    <div
      className={classNames(
        "border-teal flex w-full flex-col gap-3 border-b-4 pb-2",
        cssClasses,
      )}
    >
      <h2 className="text-white uppercase">{heading}</h2>
      {subheading && <h3 className="text-white">{subheading}</h3>}
    </div>
  );
}
