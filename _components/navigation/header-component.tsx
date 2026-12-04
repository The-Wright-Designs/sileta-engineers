import HeaderDesktop from "./desktop/header-desktop";
import { HeaderMobile } from "./mobile/header-mobile";

const HeaderComponent = () => {
  return (
    <header className="top-0 sticky z-20 bg-white px-5 pt-4 pb-4.5 border-b-2 border-teal min-[1100px]:px-0 min-[1100px]:pt-5 min-[1100px]:pb-6">
      <HeaderDesktop cssClasses="hidden min-[1100px]:flex px-5 max-w-[1280px] mx-auto" />
      <HeaderMobile cssClasses="min-[1100px]:hidden" />
    </header>
  );
};

export default HeaderComponent;
