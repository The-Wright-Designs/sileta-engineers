import Link from "next/link";
import Logo from "@/_components/ui/logo";
import navData from "@/_data/nav-data.json";

const FooterComponent = () => {
  return (
    <footer className="bg-white w-full mt-15">
      <div className="px-7 pt-15 pb-7 flex flex-col gap-5 tablet:max-w-[1280px] tablet:mx-auto tablet:px-15 tablet:pb-5">
        <div className="flex flex-col gap-10 items-center tablet:flex-row tablet:justify-between tablet:items-start tablet:gap-0">
          <nav className="hidden tablet:block">
            <ul className="grid">
              {navData.map(({ title, url }) => (
                <li key={title}>
                  <Link
                    href={url}
                    className="text-[14px] font-light desktop:hover:text-navy"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-5 items-center tablet:items-end">
            <Link href="/" className="desktop:hover:opacity-90">
              <Logo />
            </Link>
            <hr className="border-navy/25 w-[125px] tablet:hidden" />
            <p className="text-center flex flex-col gap-1 tablet:text-right tablet:text-[14px]">
              Designed &amp; developed by
              <Link
                href="https://thewrightdesigns.co.za"
                className="desktop:hover:opacity-80"
                target="_blank"
                rel="noopener noreferrer"
              >
                The Wright Designs
              </Link>
            </p>
          </div>
        </div>
        <p className="text-center w-full flex flex-col gap-1 items-center tablet:flex-row tablet:text-[14px] tablet:justify-center">
          © {new Date().getFullYear()} Sileta Engineers
          <span className="hidden tablet:block">|</span>
          <Link href="/" className="desktop:hover:opacity-80">
            www.sileta.co.za
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default FooterComponent;
