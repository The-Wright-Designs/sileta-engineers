import Link from "next/link";
import Image from "next/image";
import navData from "@/_data/nav-data.json";

const FooterComponent = () => {
  return (
    <footer className="bg-white w-full mt-15 border-t border-teal">
      <div className="px-5 pt-10 pb-5 flex flex-col gap-5 min-[1000px]:max-w-[1280px] min-[1000px]:mx-auto">
        <div className="flex flex-col gap-10 items-center min-[1000px]:flex-row min-[1000px]:justify-between min-[1000px]:items-start min-[1000px]:gap-0">
          <nav className="hidden min-[1000px]:block">
            <ul className="grid">
              {navData.map(({ title, url }) => (
                <li key={title} className="leading-[18px]">
                  <Link
                    href={url}
                    className="text-[14px] font-light text-navy min-[1000px]:hover:text-teal"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-5 items-center min-[1000px]:items-end min-[1000px]:gap-3">
            <Link
              href="/"
              className="flex items-center gap-3 desktop:hover:opacity-90"
            >
              <Image
                src="/logo/sileta-engineers-logo.png"
                alt="Sileta Engineers logo"
                width={142}
                height={100}
                className="h-[38px] w-auto"
              />
              <span className="text-[20px] font-black text-teal">
                Sileta Engineers
              </span>
            </Link>
            <p className="text-center flex flex-col gap-1 text-[14px] tracking-[-0.02em] min-[1000px]:text-right">
              Designed &amp; developed by
              <Link
                href="https://thewrightdesigns.co.za"
                className="text-navy desktop:hover:opacity-80"
                target="_blank"
                rel="noopener noreferrer"
              >
                The Wright Designs
              </Link>
            </p>
            <hr className="border-navy/25 w-[70px] min-[1000px]:hidden" />
          </div>
        </div>
        <p className="text-center w-full flex flex-col gap-1 items-center text-[14px] tracking-[-0.02em] min-[1000px]:flex-row min-[1000px]:justify-center">
          © {new Date().getFullYear()} Sileta Engineers
          <span className="hidden min-[1000px]:block">|</span>
          <Link href="/" className="text-navy desktop:hover:opacity-80">
            www.sileta.co.za
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default FooterComponent;
