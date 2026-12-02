import Image from "next/image";
import classNames from "classnames";

interface LogoProps {
  cssClasses?: string;
}

const Logo = ({ cssClasses }: LogoProps) => {
  return (
    <div
      className={classNames("flex flex-wrap gap-x-3 gap-y-2 items-center", cssClasses)}
    >
      <Image src="/logo/logo.svg" alt="Sileta Engineers logo" width={66} height={57} />
      <p className="text-[18px] min-[400px]:text-[28px] font-semibold flex flex-col">
        Sileta Engineers
        <span className="text-[12px] font-extralight">South Africa</span>
      </p>
    </div>
  );
};

export default Logo;
