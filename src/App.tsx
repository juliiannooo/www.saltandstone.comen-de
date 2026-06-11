import { AnnouncementBar } from "@/sections/AnnouncementBar";
import { Header } from "@/sections/Header";
import { MainContent } from "@/sections/MainContent";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { LoginModal } from "@/components/LoginModal";
import { CartDrawer } from "@/components/CartDrawer";

export const App = () => {
  return (
    <body className="text-black text-[13px] not-italic normal-nums font-normal accent-auto box-border caret-transparent block tracking-[normal] leading-[15.6px] list-outside list-disc outline-[3px] pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-assistant md:text-base md:leading-[19.2px]">
      <img
        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-1.svg"
        alt="Icon"
        className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] align-baseline md:text-base md:leading-[19.2px]"
      />
      <AnnouncementBar />
      <Header />
      <MainContent />
      <ul className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] ml-5 mb-[15px] pl-0 md:text-base md:leading-[19.2px]">
        <li className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          Choosing a selection results in a full page refresh.
        </li>
        <li className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          Opens in a new window.
        </li>
      </ul>
      <NewsletterPopup />
      <input
        type="hidden"
        name="free-shipping-canada-threshold"
        value="75"
        className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
      />
      <input
        type="hidden"
        name="free-shipping-us-threshold"
        value="50"
        className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
      />
      <input
        type="hidden"
        name="free-shipping-uk-threshold"
        value="50"
        className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
      />
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="relative text-[13px] bg-transparent box-border caret-transparent leading-[15.6px] outline-[3px] text-center md:text-base md:leading-[19.2px]"></div>
        </div>
      </div>
      <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] w-full md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <div>
              <h2>Express checkout</h2>
              <div>
                <div>
                  <div>
                    <div className="text-[13px] box-border caret-transparent block h-full leading-[15.6px] list-none outline-[3px] text-center md:text-base md:leading-[19.2px]">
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
                  </div>
                </div>
                <div>
                  <div>
                    <div className="text-[13px] box-border caret-transparent block h-full leading-[15.6px] list-none outline-[3px] text-center md:text-base md:leading-[19.2px]">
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
                              name="__detect_close_uid_ce55e2efef_mty6ndq6ndq__"
                              className="absolute box-border caret-transparent hidden h-full leading-[15.6px] outline-[3px] align-baseline w-full left-0 top-0 md:leading-[19.2px]"
                            ></iframe>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2>Express checkout</h2>
              <div>
                <div>
                  <div></div>
                </div>
                <div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] font-assistant md:text-base md:leading-6">
            <button
              type="button"
              className="relative text-[13px] items-center bg-indigo-600 caret-transparent flex leading-[19.5px] outline-[3px] text-center m-auto p-0 md:text-base md:leading-6"
            >
              <span className="text-white text-base font-medium items-center box-border caret-transparent gap-x-1 flex justify-center tracking-[-0.5px] leading-[22px] outline-[3px] gap-y-1 text-nowrap mx-auto px-11 py-4">
                Sign in with{" "}
                <img
                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-21.svg"
                  alt="Icon"
                  className="self-center aspect-[60_/_25] box-border caret-transparent flex h-4 outline-[3px] text-nowrap"
                />
              </span>
            </button>
          </div>
        </div>
        <LoginModal />
      </div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="fixed text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="fixed text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <CartDrawer />
      <div className="fixed text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] top-0 md:text-base md:leading-[19.2px]"></div>
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
      <div className="fixed text-[13px] box-border caret-transparent h-full leading-[15.6px] outline-[3px] z-[2147483646] md:text-base md:leading-[19.2px]">
        <div className="relative text-[13px] box-border caret-transparent hidden leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base"></div>
        <div className="relative text-[13px] box-border caret-transparent hidden leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            Opens in new window
          </div>
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            PDF Download
          </div>
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            Word Download
          </div>
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            Excel Download
          </div>
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            PowerPoint Download
          </div>
          <div className="relative text-[13px] box-border caret-transparent hidden [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base">
            Document Download
          </div>
        </div>
        <span className="relative text-[13px] box-border caret-transparent hidden leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base"></span>
        <span className="relative text-[13px] box-border caret-transparent hidden leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base"></span>
        <span className="relative text-[13px] box-border caret-transparent hidden leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] bg-[position:0px_0px] md:text-base"></span>
        <div className="absolute text-[13px] box-border caret-transparent h-px left-[-10000px] leading-[normal] [mask-repeat:no-repeat] outline-[3px] [mask-composite:source-over] overflow-hidden bg-[position:0px_0px] md:text-base"></div>
        <img
          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-49.svg"
          alt="Icon"
          className="absolute text-[13px] box-border caret-transparent h-0 leading-[normal] [mask-repeat:no-repeat] outline-[3px] align-baseline w-0 [mask-composite:source-over] bg-[position:0px_0px] md:text-base"
        />
      </div>
    </body>
  );
};
