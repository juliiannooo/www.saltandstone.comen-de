import { DesktopNavigation } from "@/sections/Header/components/DesktopNavigation";
import { NavbarLogo } from "@/sections/Header/components/NavbarLogo";
import { NavbarActions } from "@/sections/Header/components/NavbarActions";

export const Navbar = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] w-full z-[2] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <header
            role="banner"
            className="text-xs box-border caret-transparent tracking-[0.7px] leading-[15.6px] outline-[3px] uppercase md:leading-[19.2px]"
          >
            <div className="box-border caret-transparent leading-[15.6px] outline-[3px] px-4 md:leading-[19.2px] md:px-8">
              <div className="items-center box-border caret-transparent grid grid-cols-[1fr_auto_1fr] justify-between leading-[15.6px] outline-[3px] mx-0 md:leading-[19.2px] md:-mx-3">
                <div className="items-center box-border caret-transparent flex basis-[0%] grow leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:leading-[19.2px]">
                  <button
                    type="button"
                    className="absolute appearance-none text-[10.5px] bg-transparent caret-transparent block h-full tracking-[1.05px] leading-[10.5px] outline-[3px] text-center text-nowrap w-[50px] p-0 left-0 top-0 md:hidden"
                  >
                    <img
                      src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-5.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline h-[18px] outline-[3px] text-nowrap align-baseline w-[18px] mt-px md:mt-0"
                    />
                  </button>
                  <a
                    href="#"
                    className="absolute items-center box-border caret-transparent flex h-full leading-[0px] outline-[3px] underline pl-[5px] pr-[17px] pt-[17px] pb-[18px] left-[50px] top-0 md:hidden"
                  >
                    <img
                      src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-6.svg"
                      alt="Icon"
                      className="box-border caret-transparent block h-[18px] outline-[3px] align-baseline w-[18px] -mt-px md:inline md:h-auto md:w-[14.5px] md:mt-0"
                    />
                  </a>
                  <DesktopNavigation />
                </div>
                <NavbarLogo />
                <NavbarActions />
              </div>
            </div>
          </header>
        </div>
      </div>
    </div>
  );
};
