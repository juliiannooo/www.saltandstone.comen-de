import { HeroCta } from "@/sections/HeroSection/components/HeroCta";

export const HeroSection = () => {
  return (
    <section className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] overflow-hidden -mx-4 md:text-base md:leading-[19.2px] md:-mx-8">
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="relative text-[13px] aspect-[0.71028_/_1] box-border caret-transparent h-auto leading-[15.6px] outline-[3px] md:text-base md:aspect-auto md:h-[852px] md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <div className="absolute text-[13px] bg-neutral-100 box-border caret-transparent h-full leading-[15.6px] object-cover outline-[3px] w-full overflow-hidden inset-0 md:text-base md:leading-[19.2px]">
              <picture className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                <img
                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/58.jpg"
                  sizes="100vw"
                  alt=""
                  className="absolute text-[13px] aspect-[auto_11520_/_1596] box-border caret-transparent h-full leading-[15.6px] object-cover outline-[3px] align-baseline w-full inset-0 md:text-base md:leading-[19.2px]"
                />
              </picture>
              <img
                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/33.svg"
                alt=""
                className="absolute text-[13px] box-border caret-transparent h-full leading-[15.6px] mix-blend-multiply object-cover object-[50%_0%] outline-[3px] align-baseline w-full inset-0 md:text-base md:leading-[19.2px]"
              />
            </div>
          </div>
          <a
            href="/collections/best-sellers"
            aria-label="Button Url"
            role="presentation"
            className="absolute text-[13px] box-border caret-transparent block h-full leading-[15.6px] object-cover outline-[3px] underline w-full inset-0 md:text-base md:leading-[19.2px]"
          ></a>
          <div className="absolute text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] pointer-events-none text-center transform-none w-full z-[1] px-3 py-10 left-0 top-0 md:text-base md:leading-[19.2px] md:text-start md:translate-y-[-50.0%] md:pl-32 md:pr-8 md:py-0 md:top-2/4">
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] text-center md:text-base md:leading-[19.2px] md:text-start">
              <p className="text-[32px] box-border caret-transparent leading-[33.6px] outline-[3px] text-center md:text-[50px] md:leading-[53px] md:text-start">
                World-class defense
              </p>
              <p className="text-sm box-border caret-transparent leading-[14.84px] max-w-[210px] outline-[3px] text-center mt-2.5 mx-auto md:text-[19px] md:leading-[22px] md:max-w-none md:text-start md:mx-0">
                The Deodorant blends 48-hour protection
                <br className="text-sm box-border caret-transparent hidden leading-[14.84px] outline-[3px] text-center md:text-[19px] md:block md:leading-[22px] md:text-start" />
                with iconic scent.
              </p>
              <HeroCta />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
