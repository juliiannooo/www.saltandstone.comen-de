export const CartFooter = () => {
  return (
    <div className="text-[13px] bg-white box-border caret-transparent hidden shrink-0 leading-[15.6px] outline-[3px] pt-0 pb-[26px] border-t-black/30 border-t md:text-base md:leading-[19.2px] md:py-8 md:border-t-black md:border-t-0">
      <div className="text-neutral-800 text-[13px] content-center items-center border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-zinc-300 box-border caret-transparent hidden justify-between tracking-[normal] leading-[15.6px] outline-[3px] uppercase w-[calc(100%_-_48px)] mx-6 pt-8 pb-3 border-t md:text-[19px] md:flex md:tracking-[0.57px] md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent tracking-[normal] leading-[15.6px] outline-[3px] text-left md:text-[19px] md:tracking-[0.57px] md:leading-[19.2px]">
          Subtotal
        </div>
        <div className="text-[13px] box-border caret-transparent flex tracking-[normal] leading-[15.6px] outline-[3px] text-right md:text-[19px] md:tracking-[0.57px] md:leading-[19.2px]">
          $0.00
        </div>
      </div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      </div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="text-[13px] content-center items-center box-border caret-transparent flex flex-wrap justify-between leading-[15.6px] outline-[3px] pt-4 px-4 md:text-base md:leading-[19.2px] md:pt-5 md:px-6">
        <button
          type="button"
          className="appearance-none text-white text-[11px] bg-black caret-transparent flex justify-center tracking-[0.66px] leading-[normal] outline-[3px] text-center uppercase w-full border pt-3.5 pb-[13px] px-[15px] rounded-full border-black md:text-xs md:tracking-[0.72px] md:pt-[19px] md:pb-[18px]"
        >
          <span className="text-[11px] box-border caret-transparent block tracking-[0.66px] outline-[3px] md:text-xs md:tracking-[0.72px]">
            <i
              role="presentation"
              className="text-xs font-black box-border caret-transparent inline-block tracking-[0.66px] leading-3 outline-[3px] align-middle mr-[5px] md:tracking-[0.72px]"
            ></i>
            Checkout
            <i
              role="presentation"
              className="text-[11px] box-border caret-transparent tracking-[0.66px] outline-[3px] md:text-xs md:tracking-[0.72px]"
            ></i>
          </span>
          <span className="text-[11px] box-border caret-transparent block tracking-[0.66px] outline-[3px] md:text-xs md:hidden md:tracking-[0.72px]">
             - 
          </span>
          <span className="text-[11px] box-border caret-transparent block tracking-[0.66px] outline-[3px] md:text-xs md:hidden md:tracking-[0.72px]">
            $0
          </span>
        </button>
        <div className="text-[13px] box-border caret-transparent gap-x-0 grid leading-[15.6px] outline-[3px] gap-y-0 w-full md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent hidden h-[42px] leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <div>
              <button>
                <div>
                  <img
                    src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-20.svg"
                    alt="Icon"
                    className="inline-block align-top"
                  />
                </div>
              </button>
            </div>
             
          </div>
          <div className="text-[13px] box-border caret-transparent hidden h-[42px] leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <div>
              <div className="text-[13px] box-border caret-transparent flex h-full justify-center leading-[15.6px] min-w-[100px] outline-[3px] w-full md:text-base md:leading-[19.2px]">
                <div className="relative text-[0px] box-border caret-transparent h-0 leading-[15.6px] min-h-[25px] min-w-[150px] outline-[3px] w-full md:leading-[19.2px]">
                  <iframe
                    title="PayPal-paypal"
                    role="presentation"
                    className="absolute box-border caret-transparent h-full leading-[15.6px] outline-[3px] align-baseline w-full left-0 top-0 md:leading-[19.2px]"
                  ></iframe>
                  <div className="absolute box-border caret-transparent leading-[15.6px] outline-[3px] w-full z-[300] left-0 top-0 md:leading-[19.2px]"></div>
                  <div className="box-border caret-transparent leading-[15.6px] outline-[3px] md:leading-[19.2px]"></div>
                  <iframe
                    name="__detect_close_uid_0be31ead7b_mty6ndq6ndm__"
                    className="absolute box-border caret-transparent hidden h-full leading-[15.6px] outline-[3px] align-baseline w-full left-0 top-0 md:leading-[19.2px]"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <p className="text-[11px] box-border caret-transparent col-start-[span_2] leading-[14.3px] outline-[3px] text-center mt-[25px] mx-auto md:mt-8">
        Unlock 10% off and endless rewards on every order
        <br className="box-border caret-transparent outline-[3px]" />
        <a
          href="/account/login"
          className="box-border caret-transparent outline-[3px] underline"
        >
          SIGN IN
        </a>
        or{" "}
        <a
          href="/account/register"
          className="box-border caret-transparent outline-[3px] underline"
        >
          JOIN MEMBERSHIP
        </a>
      </p>
    </div>
  );
};
