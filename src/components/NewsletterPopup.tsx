export const NewsletterPopup = () => {
  return (
    <div className="fixed text-xs bg-white box-border caret-transparent hidden leading-[15.6px] max-w-[343px] outline-[3px] w-[calc(100%_-_32px)] z-[9999] border border-neutral-400 overflow-hidden rounded-xl border-solid right-4 bottom-4 md:w-[343px] md:right-8 md:bottom-8">
      <img
        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/32.svg"
        alt=""
        className="absolute box-border caret-transparent outline-[3px] align-baseline right-6 top-6"
      />
      <div className="box-border caret-transparent outline-[3px] p-6">
        <p className="box-border caret-transparent tracking-[0.72px] outline-[3px] uppercase">
          Unlock 10% off your order
        </p>
        <p className="box-border caret-transparent max-w-[260px] outline-[3px] mt-3">
          We&#39;ll send you occasional emails with product launches, skincare
          tips, events and promotions. Don’t worry, you can unsubscribe anytime.
        </p>
        <form className="relative box-border caret-transparent outline-[3px] mt-[15px]">
          <input
            type="hidden"
            name="g"
            value="PaLRvy"
            role="presentation"
            className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
          />
          <div className="box-border caret-transparent outline-[3px]">
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              role="presentation"
              className="appearance-none bg-transparent box-border caret-transparent leading-[18.756px] max-w-full outline-[3px] w-full border pl-3 pr-[35px] pt-[11px] pb-[9px] rounded-md border-solid border-black"
            />
          </div>
          <div className="absolute box-border caret-transparent outline-[3px] pt-[5px]">
            <div className="text-red-600 box-border caret-transparent hidden outline-[3px]"></div>
          </div>
          <div className="box-border caret-transparent outline-[3px]">
            <input
              type="image"
              aria-label="Sign up"
              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/34.svg"
              role="presentation"
              className="absolute appearance-none text-base bg-transparent box-border caret-transparent block leading-[25.008px] max-w-full outline-[3px] z-[1] border overflow-visible px-3.5 py-2 border-solid border-transparent right-0 top-2/4"
            />
          </div>
        </form>
      </div>
    </div>
  );
};
