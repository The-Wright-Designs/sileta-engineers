import Image from "next/image";
import classNames from "classnames";

interface PortfolioCardProps {
  category: string;
  client: string;
  description: string;
  image: string;
  imageAlt?: string;
  reverse?: boolean;
  priority?: boolean;
  cssClasses?: string;
}

const PortfolioCard = ({
  category,
  client,
  description,
  image,
  imageAlt = "",
  reverse,
  priority,
  cssClasses,
}: PortfolioCardProps) => {
  return (
    <div
      className={classNames(
        "bg-navy flex flex-col gap-5 rounded-xs border-y border-white/50 py-7 min-[1000px]:flex-row min-[1000px]:border-y-0 min-[1000px]:py-0",
        cssClasses,
      )}
    >
      <div className="flex flex-col gap-5 min-[1000px]:flex-1">
        <h3
          className={classNames(
            "text-white uppercase min-[1000px]:border-b-2 min-[1000px]:border-teal min-[1000px]:pb-2",
            reverse && "min-[1000px]:text-right",
          )}
        >
          {category}
        </h3>
        <p
          className={classNames(
            "font-bold text-white",
            reverse && "min-[1000px]:text-right",
          )}
        >
          {client}
        </p>
        <p
          className={classNames(
            "text-white",
            reverse && "min-[1000px]:text-right",
          )}
        >
          {description}
        </p>
      </div>
      <div
        className={classNames(
          "relative mt-auto aspect-[4/3] w-full min-[1000px]:mt-0 min-[1000px]:aspect-auto min-[1000px]:min-h-[270px] min-[1000px]:flex-1",
          !reverse && "min-[1000px]:order-first",
        )}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1000px) 25vw, 100vw"
          className="rounded-xs object-cover"
        />
      </div>
    </div>
  );
};

export default PortfolioCard;
