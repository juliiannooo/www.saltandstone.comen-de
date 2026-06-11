export const NewsletterSignup = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-auto md:text-base md:leading-[19.2px] md:w-[calc(33.3333%_-_21.3333px)]">
      <h3 className="text-lg box-border caret-transparent leading-[21.25px] outline-[3px] md:text-[23px] md:leading-[23.75px]">
        Sign up &amp; save 10%
      </h3>
      <form className="relative text-[13px] box-border caret-transparent leading-[15.6px] max-w-none outline-[3px] mt-[15px] md:text-base md:leading-[19.2px] md:max-w-[450px]">
        <input
          type="hidden"
          name="g"
          value="PaLRvy"
          className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
        />
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            aria-label="Enter email address"
            className="appearance-none text-sm bg-neutral-100 box-border caret-transparent leading-[21.882px] max-w-full min-h-[60px] outline-[3px] w-full pl-[22px] pr-[35px] pt-[11px] pb-[9px] rounded-[30px] md:text-base md:leading-[25.008px] md:min-h-[54px] md:pl-7 md:rounded-[27px]"
          />
        </div>
        <div className="absolute text-sm box-border caret-transparent leading-[15.6px] outline-[3px] pt-2.5 md:leading-[19.2px]">
          <div className="text-red-600 box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:leading-[19.2px]"></div>
        </div>
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <input
            type="submit"
            value="Sign up"
            aria-label="Sign up"
            className="absolute appearance-none text-white text-sm bg-black box-border caret-transparent block leading-[21.882px] max-w-full outline-[3px] text-center text-nowrap translate-y-[-50.0%] z-[1] border px-[17px] py-2 rounded-[20px] border-solid border-transparent right-[22px] top-2/4 md:text-[13px] md:leading-[20.319px] md:px-3.5 md:py-1.5 md:rounded-[18px] md:right-[15px]"
          />
        </div>
      </form>
    </div>
  );
};
