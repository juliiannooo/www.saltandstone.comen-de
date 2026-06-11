export const AccountNavigationDrawer = () => {
  return (
    <div className="fixed text-[13px] bg-white box-border caret-transparent hidden leading-[15.6px] max-w-none outline-[3px] right-[-85%] w-[85%] z-[100] overflow-hidden inset-y-0 md:text-base md:leading-[19.2px] md:max-w-[95%]">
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
      <div className="absolute text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] overflow-auto pt-3.5 pb-[30px] px-[30px] top-20 bottom-0 inset-x-0 md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent grid grid-rows-[1fr_auto] h-full leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <ul className="text-xl box-border caret-transparent leading-6 list-none mt-[-12.5px] outline-[3px] pl-0">
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/account"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                My Account
              </a>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/pages/membership"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                Membership
              </a>
            </li>
            <li className="box-border caret-transparent outline-[3px]">
              <a
                href="/account/logout"
                className="relative box-border caret-transparent block outline-[3px] py-[12.5px]"
              >
                Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
