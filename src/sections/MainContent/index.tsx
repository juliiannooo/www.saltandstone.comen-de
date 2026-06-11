import { HeroSection } from "@/sections/HeroSection";
import { BestSellersSection } from "@/sections/BestSellersSection";
import { PromoTilesSection } from "@/sections/PromoTilesSection";
import { CategorySection } from "@/sections/CategorySection";

export const MainContent = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] px-4 md:text-base md:leading-[19.2px] md:px-8">
        <main
          role="main"
          className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
        >
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] mb-[50px] md:text-base md:leading-[19.2px]">
            <HeroSection />
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] mt-5 md:text-base md:leading-[19.2px]"></div>
          </div>
          <BestSellersSection />
          <PromoTilesSection />
          <CategorySection />
        </main>
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <footer
            role="contentinfo"
            className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] pt-6 pb-8 md:text-base md:leading-[19.2px] md:pt-8"
          >
            <div className="text-[13px] box-border caret-transparent flex flex-col flex-nowrap leading-[15.6px] outline-[3px] md:text-base md:flex-row md:flex-wrap md:leading-[19.2px]">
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
              <div className="text-[13px] box-border caret-transparent block justify-normal leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-auto mt-6 px-0 md:text-base md:flex md:justify-end md:leading-[19.2px] md:w-[calc(66.6667%_+_21.3333px)] md:mt-0 md:pl-24 md:pr-[25.6px]">
                <div className="text-[13px] box-border caret-transparent gap-x-[normal] flex flex-col flex-nowrap justify-normal leading-[15.6px] min-h-0 min-w-0 outline-[3px] gap-y-[normal] w-auto md:text-base md:gap-x-5 md:flex-row md:flex-wrap md:justify-between md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto] md:gap-y-5 md:w-full">
                  <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] mt-6 md:text-base md:leading-[19.2px] md:mt-0">
                    <ul className="text-sm box-border caret-transparent leading-7 list-none outline-[3px] pl-0">
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/products/gift-card"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Gift Card
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/collections/subscription"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Subscribe
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/membership"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Become a Member
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/refer-a-friend"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Refer a Friend
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/quiz"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Take the Scent Quiz
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/stockists"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Find a Store
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] mt-6 md:text-base md:leading-[19.2px] md:mt-0">
                    <ul className="text-sm box-border caret-transparent leading-7 list-none outline-[3px] pl-0">
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="https://saltandstone.customerdesk.io/#rp-customer-widget-home"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Help Center
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/faqs"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          FAQs
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="https://returns.saltandstone.com/"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Returns
                        </a>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        <a
                          href="/pages/contact"
                          title=""
                          className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
                        >
                          Contact
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] mt-6 md:text-base md:leading-[19.2px] md:mt-0">
                    <ul className="text-sm box-border caret-transparent leading-7 list-none outline-[3px] pl-0">
                      <li className="box-border caret-transparent outline-[3px]">
                        Shipping:{" "}
                        <span className="box-border caret-transparent outline-[3px]">
                          United States
                        </span>
                      </li>
                      <li className="box-border caret-transparent outline-[3px]">
                        Language: English
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[13px] [align-items:normal] box-border caret-transparent flex flex-col-reverse flex-nowrap justify-normal leading-[15.6px] outline-[3px] mt-12 md:text-base md:items-center md:flex-row md:flex-wrap md:justify-between md:leading-[19.2px] md:mt-[65px]">
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
                <ul className="text-sm box-border caret-transparent flex flex-col leading-[15.6px] list-none outline-[3px] mt-8 pl-0 md:text-[13px] md:flex-row md:leading-[19.2px] md:mt-0">
                  <li className="text-sm box-border caret-transparent leading-7 min-h-[auto] min-w-[auto] outline-[3px] md:text-[13px] md:leading-[19.2px]">
                    <a
                      href="/policies/privacy-policy"
                      title=""
                      className="relative text-sm box-border caret-transparent leading-7 outline-[3px] md:text-[13px] md:leading-[19.2px]"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li className="text-sm box-border caret-transparent leading-7 min-h-[auto] min-w-[auto] outline-[3px] ml-0 md:text-[13px] md:leading-[19.2px] md:ml-3.5">
                    <a
                      href="/policies/terms-of-service"
                      title=""
                      className="relative text-sm box-border caret-transparent leading-7 outline-[3px] md:text-[13px] md:leading-[19.2px]"
                    >
                      Terms &amp; Conditions
                    </a>
                  </li>
                  <li className="text-sm box-border caret-transparent leading-7 min-h-[auto] min-w-[auto] outline-[3px] ml-0 md:text-[13px] md:leading-[19.2px] md:ml-3.5">
                    <button className="appearance-none text-sm bg-transparent caret-transparent leading-[14px] outline-[3px] text-center p-0">
                      Accessibility
                    </button>
                  </li>
                  <li className="text-sm box-border caret-transparent leading-7 min-h-[auto] min-w-[auto] outline-[3px] ml-0 md:text-[13px] md:leading-[19.2px] md:ml-3.5">
                    <a
                      href="#"
                      className="relative text-sm items-center box-border caret-transparent flex leading-7 outline-[3px] md:text-[13px] md:leading-[19.2px]"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-15.svg"
                        alt="Icon"
                        className="text-sm box-border caret-transparent leading-7 outline-[3px] align-baseline w-[30px] mr-[7px] md:text-[13px] md:leading-[19.2px]"
                      />
                      Your Privacy Choices
                    </a>
                  </li>
                </ul>
              </div>
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
                <ul className="text-[13px] items-center box-border caret-transparent flex leading-[15.6px] list-none outline-[3px] pl-0 md:text-base md:leading-[19.2px]">
                  <li className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
                    <a
                      href="https://www.tiktok.com/@saltandstone"
                      aria-label="Salt & Stone tiktok"
                      className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-16.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent inline h-6 leading-[15.6px] outline-[3px] align-baseline w-6 md:text-base md:leading-[19.2px]"
                      />
                    </a>
                  </li>
                  <li className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] ml-6 md:text-base md:leading-[19.2px] md:ml-8">
                    <a
                      href="https://www.instagram.com/saltandstone/?hl=en"
                      aria-label="Salt & Stone instagram"
                      className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-17.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent inline h-6 leading-[15.6px] outline-[3px] align-baseline w-6 md:text-base md:leading-[19.2px]"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
