export const DesktopNavigation = () => {
  return (
    <ul className="box-border caret-transparent hidden leading-[15.6px] list-none min-h-0 min-w-0 outline-[3px] pl-0 md:flex md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto]">
      <button
        type="button"
        className="absolute appearance-none text-[13.3333px] bg-transparent caret-transparent block h-px left-[-9999px] tracking-[normal] leading-[normal] outline-[3px] text-center normal-case w-px z-[50000] overflow-hidden"
      >
        Accessible Menu - Main Menu
      </button>
      <li className="box-border caret-transparent leading-[15.6px] min-h-0 min-w-0 outline-[3px] md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto]">
        <a
          href="/collections/all"
          role="button"
          className="relative box-border caret-transparent inline leading-[15.6px] outline-[3px] px-0 md:block md:leading-[72px] md:px-2.5"
        >
          <span className="relative box-border caret-transparent leading-[15.6px] outline-[3px] md:leading-[72px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[72px]">
            Shop
          </span>
        </a>
      </li>
      <li className="box-border caret-transparent leading-[15.6px] min-h-0 min-w-0 outline-[3px] md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto]">
        <a
          href="/collections/best-sellers"
          role="button"
          className="relative box-border caret-transparent inline leading-[15.6px] outline-[3px] px-0 md:block md:leading-[72px] md:px-2.5"
        >
          <span className="relative box-border caret-transparent leading-[15.6px] outline-[3px] md:leading-[72px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[72px]">
            Best Sellers
          </span>
        </a>
      </li>
      <li className="box-border caret-transparent leading-[15.6px] min-h-0 min-w-0 outline-[3px] md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto]">
        <a
          href="/collections/by-scent"
          role="button"
          className="relative box-border caret-transparent inline leading-[15.6px] outline-[3px] px-0 md:block md:leading-[72px] md:px-2.5"
        >
          <span className="relative box-border caret-transparent leading-[15.6px] outline-[3px] md:leading-[72px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[72px]">
            By Scent
          </span>
        </a>
      </li>
      <li className="box-border caret-transparent leading-[15.6px] min-h-0 min-w-0 outline-[3px] md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto]">
        <a
          href="/collections/sets"
          role="button"
          className="relative box-border caret-transparent inline leading-[15.6px] outline-[3px] px-0 md:block md:leading-[72px] md:px-2.5"
        >
          <span className="relative box-border caret-transparent leading-[15.6px] outline-[3px] md:leading-[72px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[72px]">
            Gifts &amp; Sets
          </span>
        </a>
      </li>
    </ul>
  );
};
