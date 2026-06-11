export const MobileNavigationDrawer = () => {
  return (
    <div className="fixed text-[13px] bg-white box-border caret-transparent hidden left-[-85%] leading-[15.6px] max-w-none outline-[3px] w-[85%] z-[100] overflow-hidden inset-y-0 md:text-base md:leading-[19.2px] md:max-w-[95%]">
      <div className="relative text-[13px] bg-white box-border caret-transparent h-[82px] leading-[15.6px] outline-[3px] z-[2] md:text-base md:leading-[19.2px]">
        <button
          type="button"
          aria-label="Close"
          className="absolute appearance-none text-[13.3333px] bg-transparent caret-transparent block leading-[0px] outline-[3px] text-center z-[1] p-[30px] right-0 top-0"
        >
          <img
            src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-3.svg"
            alt="Icon"
            className="box-border caret-transparent inline h-[18px] outline-[3px] align-baseline w-[17px]"
          />
        </button>
      </div>
      <div className="absolute text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] overflow-auto pt-[90px] pb-[30px] px-[30px] inset-0 md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent grid grid-rows-[1fr_auto] h-full leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <ul className="text-xl box-border caret-transparent leading-6 list-none mt-[-12.5px] outline-[3px] uppercase pl-0">
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/collections/all"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                Shop
              </a>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/collections/best-sellers"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                Best Sellers
              </a>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/collections/by-scent"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                By Scent
              </a>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/collections/sets"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                Gifts &amp; Sets
              </a>
            </li>
          </ul>
          <ul className="text-[13px] box-border caret-transparent tracking-[0.78px] leading-[15.6px] list-none outline-[3px] uppercase pl-0">
            <li className="items-center box-border caret-transparent flex outline-[3px] mb-[15px]">
              <a
                href="/collections/subscription"
                role="button"
                className="relative box-border caret-transparent block outline-[3px]"
              >
                Subscribe
              </a>
              <span className="text-[7px] bg-white box-border caret-transparent block tracking-[0.07px] leading-[7px] mt-[-3px] outline-[3px] border ml-[5px] pt-[3px] pb-px px-1.5 rounded-[5.86px] border-solid">
                Save 15%
              </span>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/pages/stockists"
                role="button"
                className="relative box-border caret-transparent block outline-[3px]"
              >
                Find a Store
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
