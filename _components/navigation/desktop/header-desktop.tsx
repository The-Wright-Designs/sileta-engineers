import Link from "next/link";
import Logo from "@/_components/ui/logo";
import navData from "@/_data/nav-data.json";
import classNames from "classnames";

interface DesktopHeaderProps {
  cssClasses?: string;
}

const HeaderDesktop = ({ cssClasses }: DesktopHeaderProps) => {
  return (
    <div
      className={classNames("flex items-end justify-between", cssClasses)}
    >
      <Link href="/" className="desktop:hover:opacity-90">
        <Logo />
      </Link>
      <nav className="flex gap-3 items-center">
        {navData.map((item) => (
          <Link
            key={item.title}
            className={classNames(
              "text-paragraph",
              item.title === "Contact"
                ? "px-1.5 py-1 bg-navy text-white border-4 border-navy font-normal rounded-sm desktop:hover:bg-white desktop:hover:text-navy"
                : "font-extralight desktop:hover:text-navy",
            )}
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
