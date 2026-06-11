export const AnnouncementBar = () => {
  return (
    <div className="sticky text-[13px] bg-white box-border caret-transparent leading-[15.6px] outline-[3px] z-[100] top-0 md:text-base md:leading-[19.2px] md:z-[101]">
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-white text-xs items-center bg-black box-border caret-transparent flex h-9 tracking-[0.36px] leading-[14.4px] outline-[3px] text-center w-full md:text-sm md:h-11">
          <div className="text-xs box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] w-full overflow-hidden md:text-sm">
            <span className="absolute text-xs box-border caret-transparent block opacity-0 outline-[3px] pointer-events-none translate-y-[-50.0%] w-full px-4 left-0 top-2/4 md:text-sm md:opacity-100 md:pointer-events-auto">
              <a
                href="/collections/all"
                aria-label="Free shipping on orders 50"
                className="text-xs box-border caret-transparent outline-[3px] pointer-events-none md:text-sm md:pointer-events-auto"
              >
                Free shipping on orders $
                <span className="text-xs box-border caret-transparent outline-[3px] pointer-events-none md:text-sm md:pointer-events-auto">
                  50
                </span>
                +
              </a>
            </span>
            <span className="absolute text-xs box-border caret-transparent block opacity-100 outline-[3px] pointer-events-auto translate-y-[-50.0%] w-full px-4 left-0 top-2/4 md:text-sm md:opacity-0 md:pointer-events-none">
              <a
                href="/collections/subscription"
                aria-label="Subscribe  save 15"
                className="text-xs box-border caret-transparent outline-[3px] pointer-events-auto md:text-sm md:pointer-events-none"
              >
                Subscribe &amp; save 15%
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
