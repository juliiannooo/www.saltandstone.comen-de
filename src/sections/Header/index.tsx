import { MobileNavigationDrawer } from "@/sections/Header/components/MobileNavigationDrawer";
import { AccountNavigationDrawer } from "@/sections/Header/components/AccountNavigationDrawer";
import { Navbar } from "@/sections/Header/components/Navbar";

export const Header = () => {
  return (
    <div className="sticky text-[13px] bg-white box-border caret-transparent leading-[15.6px] min-h-[66px] outline-[3px] z-[100] top-9 md:text-base md:leading-[19.2px] md:top-11">
      <MobileNavigationDrawer />
      <AccountNavigationDrawer />
      <Navbar />
    </div>
  );
};
