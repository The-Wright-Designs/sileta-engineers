import Link from "next/link";
import Image from "next/image";
import navData from "@/_data/nav-data.json";
import classNames from "classnames";

interface DesktopHeaderProps {
  cssClasses?: string;
}

const HeaderDesktop = ({ cssClasses }: DesktopHeaderProps) => {
  return (
    <div className={classNames("flex items-end justify-between", cssClasses)}>
      <Link
        href="/"
        className="flex items-center gap-3 min-[1100px]:hover:opacity-90"
      >
        <Image
          src="/logo/sileta-engineers-logo.png"
          alt="Sileta Engineers logo"
          width={142}
          height={100}
          className="h-[50px] w-auto"
        />
        <h1 className="text-[20px] text-teal">Sileta Engineers</h1>
      </Link>
      <nav className="flex gap-4 items-center">
        {navData.map((item) => (
          <Link
            key={item.title}
            className="text-paragraph text-navy min-[1100px]:hover:text-teal"
            href={item.url}
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default HeaderDesktop;
