export const LoginModal = () => {
  return (
    <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <div className="fixed text-[13px] items-center bg-black/20 box-border caret-transparent flex justify-center leading-[15.6px] outline-[3px] z-[2147483647] inset-0 md:text-base md:leading-[19.2px]">
        <div
          role="dialog"
          className="fixed text-[13px] bg-white box-border caret-transparent flex flex-col h-full leading-[15.6px] max-h-[1000px] max-w-[450px] outline-[3px] w-full overflow-auto m-0 rounded-none right-0 top-10 md:text-base md:h-[calc(100%_-_128px)] md:leading-[19.2px] md:max-w-2xl md:m-8 md:rounded-2xl md:top-0"
        >
          <header className="text-[13px] items-center box-border caret-transparent flex h-[70px] justify-start leading-[15.6px] outline-[3px] text-left mt-[3px] px-6 py-7 md:text-base md:leading-[19.2px]">
            <a
              href="#rivo"
              aria-label="Go to home"
              className="text-[13px] self-center box-border caret-transparent flex h-3.5 leading-[15.6px] outline-[3px] w-4/5 md:text-base md:leading-[19.2px] md:w-auto"
            >
              <img
                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-22.svg"
                alt="Icon"
                className="text-[13px] box-border caret-transparent h-4 leading-[15.6px] outline-[3px] align-baseline md:text-base md:leading-[19.2px]"
              />
            </a>
            <div className="text-[13px] items-center box-border caret-transparent gap-x-4 hidden leading-[15.6px] outline-[3px] gap-y-4 w-[90%] px-4 md:text-base md:leading-[19.2px]">
              <div
                role="progressbar"
                aria-label="Survey progress"
                className="text-[13px] bg-gray-200 box-border caret-transparent basis-[0%] grow h-2.5 leading-[15.6px] outline-[3px] overflow-hidden rounded-[3px] md:text-base md:leading-[19.2px]"
              >
                <div className="text-[13px] bg-black box-border caret-transparent flex h-full leading-[15.6px] outline-[3px] w-full md:text-base md:leading-[19.2px]"></div>
              </div>
              <button
                aria-label="Skip current survey question"
                className="appearance-none text-[13px] bg-transparent caret-transparent leading-[normal] outline-[3px] text-center p-2"
              >
                Skip
              </button>
            </div>
            <button
              aria-label="Close modal"
              className="absolute appearance-none text-zinc-800 text-xl font-extrabold bg-transparent caret-transparent block h-[18px] leading-[15.6px] outline-[3px] text-center w-[18px] z-[2147483647] p-0 rounded-[25px] right-[22px] top-5 md:leading-[19.2px] before:accent-auto before:items-center before:box-border before:caret-transparent before:text-zinc-800 before:flex before:text-xl before:not-italic before:normal-nums before:font-extrabold before:h-[35px] before:justify-center before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-disc before:outline-[3px] before:pointer-events-auto before:text-center before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-oracle before:md:leading-[19.2px]"
            ></button>
          </header>
          <main
            role="presentation"
            className="relative text-[13px] box-border caret-transparent h-full leading-[19.5px] order-2 outline-[3px] text-left overflow-scroll pt-[25px] pb-[60px] px-[25px] md:text-base md:leading-6"
          >
            <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
              <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] mb-[50px] md:text-4xl md:leading-[46.8px]">
                      Log in or create a free account
                    </div>
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] mb-[15px] md:text-base md:leading-6">
                      Get an instant 10% off, earn rewards on every order and
                      unlock member exclusives.
                    </p>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <form className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] text-center md:text-base md:leading-6">
                        <div className="absolute text-[13px] items-center bg-white/70 box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] z-[100] inset-0 md:text-base md:leading-6">
                          <div className="text-[13px] border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent flex h-10 leading-[19.5px] outline-[3px] w-10 rounded-[50%] border-4 border-solid md:text-base md:leading-6"></div>
                        </div>
                        <input
                          type="email"
                          name="otc_login[email]"
                          placeholder="Email"
                          aria-label="Email"
                          className="appearance-none text-neutral-400 text-base bg-neutral-100 box-border caret-transparent block leading-[25.008px] max-w-full outline-[3px] text-start border border-zinc-100 p-[15px] rounded-[25px] border-solid"
                        />
                        <div className="text-red-600 text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] text-left pt-[5px] md:text-base md:leading-6"></div>
                        <label className="text-[13px] items-center box-border caret-transparent gap-x-[3px] flex leading-[19.5px] outline-[3px] gap-y-[3px] ml-[3px] mt-5 md:text-base md:leading-6">
                          <input
                            type="checkbox"
                            name="accepts_marketing"
                            className="appearance-none text-base accent-black bg-black shadow-[rgb(255,255,255)_0px_0px_0px_2px_inset] box-border caret-transparent block shrink-0 h-3 leading-[25.008px] max-w-full outline-[3px] text-start w-3 border overflow-visible mr-2 p-0 rounded-[50%] border-solid border-black"
                          />
                          <span className="text-xs box-border caret-transparent block leading-[18px] outline-[3px]">
                            Email me with updates and offers
                          </span>
                        </label>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                        <input
                          type="hidden"
                          name="return_url"
                          value="https://www.saltandstone.com/#rivo"
                          className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] text-start border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
                        />
                        <input
                          type="submit"
                          value="Sign In or Sign Up"
                          className="relative appearance-none text-white text-xs bg-black box-border caret-transparent block tracking-[0.72px] leading-3 max-w-full min-w-[120px] outline-[3px] uppercase align-middle border mt-5 px-[30px] py-5 rounded-[50px] border-solid border-black"
                        />
                        <div className="text-red-600 text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] pt-[5px] md:text-base md:leading-6"></div>
                      </form>
                      <div className="text-[13px] box-border caret-transparent flex flex-col justify-center leading-[19.5px] outline-[3px] text-center md:text-base md:leading-6">
                        <span className="text-xs box-border caret-transparent block leading-[18px] outline-[3px] my-2.5">
                          OR
                        </span>
                        <div className="text-[13px] box-border caret-transparent gap-x-[15px] flex justify-center leading-[19.5px] outline-[3px] gap-y-[15px] md:text-base md:leading-6">
                          <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                          <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                          <div className="text-[13px] box-border caret-transparent flex flex-col justify-center leading-[19.5px] outline-[3px] w-full md:text-base md:leading-6">
                            <button className="relative appearance-none text-xs items-center bg-white caret-transparent gap-x-[5px] flex justify-center tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] gap-y-[5px] uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                              <span className="box-border caret-transparent block outline-[3px]">
                                Sign in with
                              </span>
                              <span className="box-border caret-transparent flex outline-[3px]">
                                <img
                                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-23.svg"
                                  alt="Icon"
                                  className="box-border caret-transparent h-[17px] outline-[3px] align-baseline"
                                />
                              </span>
                              <span className="border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent hidden h-5 outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid"></span>
                            </button>
                          </div>
                          <div className="text-[13px] box-border caret-transparent hidden flex-col justify-center leading-[19.5px] outline-[3px] w-full md:text-base md:leading-6">
                            <button className="relative appearance-none text-white text-xs items-center bg-black caret-transparent gap-x-2.5 flex justify-center tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] gap-y-2.5 uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                              <span className="box-border caret-transparent flex outline-[3px]">
                                <img
                                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-24.svg"
                                  alt="Icon"
                                  className="box-border caret-transparent h-5 outline-[3px] align-baseline w-5"
                                />
                              </span>
                              <span className="box-border caret-transparent block outline-[3px]">
                                Sign in with Google
                              </span>
                              <span className="border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent hidden h-5 outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid"></span>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <label className="text-neutral-400 text-xs box-border caret-transparent block leading-[18px] outline-[3px] py-[15px]">
                          By signing in, you agree to our{" "}
                          <a
                            href="/policies/privacy-policy"
                            className="box-border caret-transparent outline-[3px] underline"
                          >
                            privacy policy
                          </a>
                          and{" "}
                          <a
                            href="/policies/terms-of-service"
                            className="box-border caret-transparent outline-[3px] underline"
                          >
                            terms of service
                          </a>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Having issues signing in?
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Use one of the following methods below to sign in.
                    </div>
                    <ul className="text-[13px] border-t-zinc-100 box-border caret-transparent gap-x-5 flex flex-col leading-[19.5px] outline-[3px] gap-y-5 ml-5 mt-2.5 mb-[15px] pl-[15px] pt-5 border-t md:text-base md:leading-6">
                      <li className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <a
                          href="#rivo"
                          className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                        >
                          <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                            Try sending another code
                          </span>
                          <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                            <img
                              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                              alt="Icon"
                              className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                            />
                          </span>
                        </a>
                      </li>
                      <li className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <a
                          href="/account/login?skip_rivo_redirect=true"
                          className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                        >
                          <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                            Sign in with an email and password
                          </span>
                          <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                            <img
                              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                              alt="Icon"
                              className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                            />
                          </span>
                        </a>
                      </li>
                      <li className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <a
                          href="#rivo"
                          className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                        >
                          <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                            Sign in with Google
                          </span>
                          <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                            <img
                              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                              alt="Icon"
                              className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                            />
                          </span>
                        </a>
                      </li>
                      <li className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <a
                          href="#"
                          className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                        >
                          <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                            Sign in to an existing account with Shop Pay
                          </span>
                          <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                            <img
                              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                              alt="Icon"
                              className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                            />
                          </span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Gift Card Balance
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Enter the code below to redeem your gift card
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] mt-[15px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent gap-x-5 flex flex-col leading-[19.5px] outline-[3px] gap-y-5 md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] md:text-base md:leading-6">
                        <input
                          type="text"
                          placeholder="Enter Gift Card Code"
                          aria-label="Gift card code"
                          className="appearance-none text-neutral-400 text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start border border-zinc-100 p-[15px] rounded-[25px] border-solid"
                        />
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] md:text-base md:leading-6">
                        <button className="relative appearance-none text-white text-xs bg-black caret-transparent block tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                          <span className="box-border caret-transparent outline-[3px]">
                            Lookup Gift Card
                          </span>
                          <span className="border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent hidden h-5 outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid"></span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl items-center box-border caret-transparent flex justify-between leading-[26px] outline-[3px] w-full md:text-2xl md:leading-[31.2px]"
                    >
                      <span className="text-xl box-border caret-transparent block leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                        Ways to earn
                      </span>
                      <a
                        href="#rivo-transactions"
                        className="text-[13px] font-medium box-border caret-transparent block leading-[15.6px] outline-[3px] underline text-nowrap ml-auto"
                      >
                        <span className="box-border caret-transparent outline-[3px] text-nowrap">
                          View activity
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] mt-2 md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="relative text-[13px] items-center box-border caret-transparent gap-x-3 grid grid-cols-[40px_minmax(0px,1fr)_auto] leading-[19.5px] min-h-[88px] outline-[3px] md:text-base md:gap-x-[18px] md:grid-cols-[48px_minmax(0px,1fr)_auto] md:leading-6 after:accent-auto after:border-b-zinc-100 after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-none after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:border-b after:border-separate after:left-[66px] after:right-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-6">
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] min-w-12 outline-[3px] w-12 md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-27.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-8 leading-[19.5px] object-contain outline-[3px] align-baseline w-8 md:text-base md:leading-6"
                        />
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-1.5 flex basis-[0%] flex-col grow justify-center leading-[19.5px] min-h-[88px] outline-[3px] gap-y-1.5 py-3.5 md:text-base md:leading-6">
                        <div className="text-[13px] font-medium box-border caret-transparent leading-[16.9px] outline-[3px] md:text-base md:leading-[20.8px]">
                          Place an order
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                          $ spent = Credit
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <button
                        type="button"
                        className="relative appearance-none text-white text-xs self-center bg-black caret-transparent block tracking-[0.72px] leading-3 max-w-[120px] min-h-14 min-w-24 outline-[3px] text-center uppercase align-middle w-[120px] border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black md:min-h-0 md:min-w-[120px]"
                      >
                        Place an order
                      </button>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                    <div className="relative text-[13px] items-center box-border caret-transparent gap-x-3 grid grid-cols-[40px_minmax(0px,1fr)_auto] leading-[19.5px] min-h-[88px] outline-[3px] md:text-base md:gap-x-[18px] md:grid-cols-[48px_minmax(0px,1fr)_auto] md:leading-6 after:accent-auto after:border-b-zinc-100 after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-none after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:border-b after:border-separate after:left-[66px] after:right-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-6">
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] min-w-12 outline-[3px] w-12 md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-28.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-8 leading-[19.5px] object-contain outline-[3px] align-baseline w-8 md:text-base md:leading-6"
                        />
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-1.5 flex basis-[0%] flex-col grow justify-center leading-[19.5px] min-h-[88px] outline-[3px] gap-y-1.5 py-3.5 md:text-base md:leading-6">
                        <div className="text-[13px] font-medium box-border caret-transparent leading-[16.9px] outline-[3px] md:text-base md:leading-[20.8px]">
                          Get a birthday gift
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                          Add your birthdate and celebrate with a gift from us.
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <button
                        type="button"
                        className="relative appearance-none text-white text-xs self-center bg-black caret-transparent block tracking-[0.72px] leading-3 max-w-[120px] min-h-14 min-w-24 outline-[3px] text-center uppercase align-middle w-[120px] border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black md:min-h-0 md:min-w-[120px]"
                      >
                        Edit Date
                      </button>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl items-center box-border caret-transparent flex justify-between leading-[26px] outline-[3px] w-full md:text-2xl md:leading-[31.2px]"
                    >
                      <span className="text-xl box-border caret-transparent block leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                        Refer a Friend &amp; Earn
                      </span>
                      <a
                        href="#rivo-referral-transactions"
                        aria-label="View referral activity"
                        className="text-xl items-center box-border caret-transparent flex shrink-0 justify-center leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                      >
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-29.svg"
                          alt="Icon"
                          className="text-xl box-border caret-transparent h-[22px] leading-[26px] outline-[3px] align-baseline w-[22px] md:text-2xl md:leading-[31.2px]"
                        />
                      </a>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] -mt-2 md:text-base md:leading-6">
                    Refer a friend who makes a purchase and both of you will
                    claim rewards.
                  </div>
                  <div className="text-[13px] box-border caret-transparent gap-x-3 grid grid-cols-[1fr] leading-[19.5px] outline-[3px] gap-y-3 mt-6 md:text-base md:grid-cols-[repeat(2,minmax(0px,1fr))] md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] text-center border border-zinc-100 px-3 py-4 rounded-lg border-solid md:text-base md:leading-6">
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] outline-[3px] mb-2.5 md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/0oz6ogo56wumqtlhtc7x8a9wtnn3.png"
                          alt="$10 off coupon"
                          className="text-[13px] box-border caret-transparent h-9 leading-[19.5px] object-cover outline-[3px] align-baseline w-9 rounded-2xl md:text-base md:leading-6"
                        />
                      </div>
                      <div className="text-[13px] font-semibold box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                        They will get
                      </div>
                      <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                        $10 off coupon
                      </div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] text-center border border-zinc-100 px-3 py-4 rounded-lg border-solid md:text-base md:leading-6">
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] outline-[3px] mb-2.5 md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/m60h825o32z6zt0nclyvxk56kh3u.png"
                          alt="$10 off coupon"
                          className="text-[13px] box-border caret-transparent h-9 leading-[19.5px] object-cover outline-[3px] align-baseline w-9 rounded-2xl md:text-base md:leading-6"
                        />
                      </div>
                      <div className="text-[13px] font-semibold box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                        You will get
                      </div>
                      <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                        $10 off coupon
                      </div>
                    </div>
                  </div>
                  <div className="text-[13px] border-t-zinc-100 box-border caret-transparent leading-[19.5px] outline-[3px] mt-7 pt-7 border-t md:text-base md:leading-6">
                    <div
                      role="heading"
                      className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]"
                    >
                      Your referral link to share
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] mb-3 md:text-base md:leading-6">
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                      referrals completed so far
                    </div>
                    <div className="relative text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] md:text-base md:leading-6">
                      <input
                        type="text"
                        aria-label="Referral URL"
                        className="appearance-none text-neutral-400 text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start border border-zinc-100 pl-[15px] pr-[50px] py-[15px] rounded-[25px] border-solid"
                      />
                      <button
                        aria-label="Copy referral code"
                        className="absolute appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex h-[30px] justify-center leading-[normal] outline-[3px] text-center w-[30px] rounded-bl rounded-br rounded-tl rounded-tr right-2.5 top-2/4"
                      >
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-30.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 outline-[3px] align-baseline w-6"
                        />
                      </button>
                    </div>
                    <div className="text-[13px] items-center box-border caret-transparent gap-x-[18px] flex justify-start leading-[19.5px] outline-[3px] gap-y-[18px] mt-[22px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <a
                        href="sms://?&body=%0A%0A"
                        aria-label="Share"
                        className="text-[13px] items-center box-border caret-transparent flex h-8 justify-center leading-[19.5px] outline-[3px] underline w-8 md:text-base md:leading-6"
                      >
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-31.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-7 leading-[19.5px] outline-[3px] align-baseline w-7 md:text-base md:leading-6"
                        />
                      </a>
                      <a
                        href="mailto://?subject=A%20%2410%20credit%20from%20your%20friend%20%7B%7Badvocate_name%7D%7D&body="
                        aria-label="Share"
                        className="text-[13px] items-center box-border caret-transparent flex h-8 justify-center leading-[19.5px] outline-[3px] underline w-8 md:text-base md:leading-6"
                      >
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-32.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-7 leading-[19.5px] outline-[3px] align-baseline w-7 md:text-base md:leading-6"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      Your referrals
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6">
                      .
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent hidden flex-col leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] my-5 md:text-base md:leading-6">
                      <button className="relative appearance-none text-xs bg-neutral-100 caret-transparent tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                        <span className="box-border caret-transparent outline-[3px]">
                          Show more
                        </span>
                        <div className="box-border caret-transparent outline-[3px]"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      VIP Status
                    </div>
                  </div>
                </div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="relative text-[13px] border-t-zinc-100 box-border caret-transparent leading-[19.5px] outline-[3px] mt-2.5 pt-[25px] border-t md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      VIP Tiers
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Gain access to exclusive rewards
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] mt-2 md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <a
                      href="#rivo-vip-tier--377356"
                      className="relative text-[13px] items-center box-border caret-transparent gap-x-3 grid grid-cols-[40px_minmax(0px,1fr)_auto] leading-[19.5px] min-h-[88px] outline-[3px] md:text-base md:gap-x-[18px] md:grid-cols-[48px_minmax(0px,1fr)_auto] md:leading-6 after:accent-auto after:border-b-zinc-100 after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-none after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:border-b after:border-separate after:left-[66px] after:right-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-6"
                    >
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] min-w-12 outline-[3px] w-12 md:text-base md:leading-6">
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          <img
                            src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-33.svg"
                            alt="Icon"
                            className="text-[13px] box-border caret-transparent inline h-8 leading-[19.5px] object-contain outline-[3px] align-baseline w-8 md:text-base md:leading-6"
                          />
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-1.5 flex basis-[0%] flex-col grow justify-center leading-[19.5px] min-h-[88px] outline-[3px] gap-y-1.5 py-3.5 md:text-base md:leading-6">
                        <div className="text-[13px] font-medium box-border caret-transparent leading-[16.9px] outline-[3px] md:text-base md:leading-[20.8px]">
                          Level 1
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                          <span className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                            Place 0 Orders{" "}
                          </span>
                        </div>
                      </div>
                      <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="#rivo-vip-tier--377357"
                      className="relative text-[13px] items-center box-border caret-transparent gap-x-3 grid grid-cols-[40px_minmax(0px,1fr)_auto] leading-[19.5px] min-h-[88px] outline-[3px] md:text-base md:gap-x-[18px] md:grid-cols-[48px_minmax(0px,1fr)_auto] md:leading-6 after:accent-auto after:border-b-zinc-100 after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-none after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:border-b after:border-separate after:left-[66px] after:right-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-6"
                    >
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] min-w-12 outline-[3px] w-12 md:text-base md:leading-6">
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          <img
                            src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-33.svg"
                            alt="Icon"
                            className="text-[13px] box-border caret-transparent inline h-8 leading-[19.5px] object-contain outline-[3px] align-baseline w-8 md:text-base md:leading-6"
                          />
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-1.5 flex basis-[0%] flex-col grow justify-center leading-[19.5px] min-h-[88px] outline-[3px] gap-y-1.5 py-3.5 md:text-base md:leading-6">
                        <div className="text-[13px] font-medium box-border caret-transparent leading-[16.9px] outline-[3px] md:text-base md:leading-[20.8px]">
                          Level 2
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                          <span className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                            Place 3 Orders{" "}
                          </span>
                        </div>
                      </div>
                      <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="#rivo-vip-tier--377358"
                      className="relative text-[13px] items-center box-border caret-transparent gap-x-3 grid grid-cols-[40px_minmax(0px,1fr)_auto] leading-[19.5px] min-h-[88px] outline-[3px] md:text-base md:gap-x-[18px] md:grid-cols-[48px_minmax(0px,1fr)_auto] md:leading-6 after:accent-auto after:border-b-zinc-100 after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-none after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:border-b after:border-separate after:left-[66px] after:right-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-6"
                    >
                      <div className="text-[13px] items-center box-border caret-transparent flex justify-center leading-[19.5px] min-w-12 outline-[3px] w-12 md:text-base md:leading-6">
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          <img
                            src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-33.svg"
                            alt="Icon"
                            className="text-[13px] box-border caret-transparent inline h-8 leading-[19.5px] object-contain outline-[3px] align-baseline w-8 md:text-base md:leading-6"
                          />
                        </div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent gap-x-1.5 flex basis-[0%] flex-col grow justify-center leading-[19.5px] min-h-[88px] outline-[3px] gap-y-1.5 py-3.5 md:text-base md:leading-6">
                        <div className="text-[13px] font-medium box-border caret-transparent leading-[16.9px] outline-[3px] md:text-base md:leading-[20.8px]">
                          Level 3
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                          <span className="text-[13px] box-border caret-transparent leading-[17.55px] outline-[3px] md:text-base md:leading-[21.6px]">
                            Place 5 Orders{" "}
                          </span>
                        </div>
                      </div>
                      <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div
                        role="presentation"
                        className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                      ></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                  </div>
                </div>
                <div className="relative text-[13px] border-t-zinc-100 box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-2.5 pt-[25px] border-t md:text-base md:leading-6">
                  <div
                    role="heading"
                    className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]"
                  >
                    Rewards
                  </div>
                  <div className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] mt-2 md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      Redeemed rewards
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent hidden flex-col leading-[19.5px] outline-[3px] mt-2 md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      Points activity
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6">
                      .
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent hidden flex-col leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] my-5 md:text-base md:leading-6">
                      <button className="relative appearance-none text-xs bg-neutral-100 caret-transparent tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                        <span className="box-border caret-transparent outline-[3px]">
                          Show more
                        </span>
                        <div className="box-border caret-transparent outline-[3px]"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="region"
                aria-label="Send Store Credit"
                className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
              >
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      Send Store Credit
                    </div>
                  </div>
                  <div
                    role="form"
                    aria-label="Credit transfer form"
                    className="text-[13px] box-border caret-transparent gap-x-5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-5 mt-2.5 md:text-base md:leading-6"
                  >
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          Your balance:{" "}
                          <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                        </p>
                        <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          Transfer credit to a friend or family member.
                          They&#39;ll receive an email or SMS with a link to
                          redeem the credit. The credit will be instantly
                          deducted from your account and refunded to you if not
                          claimed within 30 days.
                        </p>
                      </div>
                    </div>
                    <div className="relative text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] w-full mt-2.5 md:text-base md:leading-6">
                      <input
                        type="number"
                        placeholder="Amount"
                        aria-label="Amount"
                        className="appearance-none text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start w-full pl-0 pr-[15px] pt-[25px] pb-2.5 border-t-0 border-x-0 border-b border-black"
                      />
                      <label className="absolute text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] pointer-events-none left-0 top-2/4 md:text-base md:leading-6">
                        Amount
                      </label>
                    </div>
                    <div className="relative text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] w-full mt-2.5 md:text-base md:leading-6">
                      <textarea
                        placeholder="Message (optional)"
                        aria-label="Message (optional)"
                        className="appearance-none text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start w-full pl-0 pr-[15px] pt-[25px] pb-2.5 border-t-0 border-x-0 border-black"
                      ></textarea>
                      <label className="absolute text-[12.5px] box-border caret-transparent block leading-[18.75px] outline-[3px] pointer-events-none left-0 top-2/4">
                        Message (optional)
                      </label>
                    </div>
                    <div className="text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] md:text-base md:leading-6">
                      <button
                        type="submit"
                        aria-label="Generate Gift URL"
                        className="relative appearance-none text-white text-xs bg-black caret-transparent block tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black"
                      >
                        <span className="box-border caret-transparent outline-[3px]">
                          Generate Gift URL
                        </span>
                        <span className="border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent hidden h-5 outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid"></span>
                      </button>
                    </div>
                  </div>
                  <div
                    role="status"
                    className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-[30px] md:text-base md:leading-6"
                  >
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Share this link with your friend:
                    </p>
                    <div className="relative text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] md:text-base md:leading-6">
                      <input
                        type="text"
                        aria-label="Gift URL"
                        className="appearance-none text-neutral-400 text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start border border-zinc-100 pl-[15px] pr-[50px] py-[15px] rounded-[25px] border-solid"
                      />
                      <button
                        aria-label="Copy URL"
                        className="absolute appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex h-[30px] justify-center leading-[normal] outline-[3px] text-center w-[30px] rounded-bl rounded-br rounded-tl rounded-tr right-2.5 top-2/4"
                      >
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-30.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 outline-[3px] align-baseline w-6"
                        />
                      </button>
                    </div>
                    <a
                      href="#"
                      className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] underline md:text-base md:leading-6"
                    >
                      Send another credit
                    </a>
                  </div>
                  <p className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Your balance:{" "}
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                    </p>
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      Sorry, you don&#39;t have enough credit right now to send.
                    </p>
                  </p>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-[30px] md:text-base md:leading-6">
                    <h4 className="text-lg box-border caret-transparent leading-[21.25px] outline-[3px] mb-[5px] md:leading-[23.75px]">
                      Transfer History
                    </h4>
                    <table className="text-[13px] caret-transparent leading-[19.5px] outline-[3px] border-collapse md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <tbody className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6">
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                        <tr className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                          <td className="text-[13px] box-border caret-transparent leading-[19.5px] max-w-[200px] outline-[3px] break-all p-0 md:text-base md:leading-6">
                            <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full break-all overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:break-all after:border-collapse after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6">
                              .
                            </div>
                          </td>
                        </tr>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      </tbody>
                    </table>
                    <div className="text-[13px] box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] my-5 md:text-base md:leading-6">
                      <button className="relative appearance-none text-xs bg-neutral-100 caret-transparent tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                        <span className="box-border caret-transparent outline-[3px]">
                          Show more
                        </span>
                        <div className="box-border caret-transparent outline-[3px]"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="region"
                aria-label="Claim Store Credit"
                className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
              >
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="heading"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    >
                      Claim Store Credit
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <span className="text-[13px] border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent flex h-5 leading-[19.5px] outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid md:text-base md:leading-6"></span>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></p>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      You received{" "}
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                      !
                    </p>
                    <p className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      undefined sent you store credit
                    </p>
                    <p className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      &quot;
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                      &quot;
                    </p>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        Someone sent
                      </span>
                      you{" "}
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                    </p>
                    <p className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      &quot;
                      <span className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></span>
                      &quot;
                    </p>
                    <p className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6"></p>
                    <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <button
                        type="button"
                        aria-label="Claim Store Credit"
                        className="relative appearance-none text-white text-xs bg-black caret-transparent tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black"
                      >
                        <span className="box-border caret-transparent outline-[3px]">
                          Claim Store Credit
                        </span>
                        <span className="border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent hidden h-5 outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid"></span>
                      </button>
                    </div>
                    <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="relative text-[13px] box-border caret-transparent gap-x-[25px] flex justify-between leading-[19.5px] outline-[3px] gap-y-[25px] w-full md:text-base md:leading-6">
                        <input
                          type="email"
                          placeholder="youremail@example.com"
                          aria-label="Email address"
                          className="appearance-none text-neutral-400 text-base bg-transparent box-border caret-transparent block grow leading-[25.008px] max-w-full outline-[3px] text-start w-full border-neutral-400 pl-0 pr-[15px] pt-[25px] pb-2.5 border-t-0 border-x-0 border-b"
                        />
                        <label className="absolute text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] pointer-events-none left-0 top-2/4 md:text-base md:leading-6">
                          Email
                        </label>
                      </div>
                      <button
                        type="button"
                        aria-label="Sign in to claim your gift"
                        className="relative appearance-none text-white text-xs bg-black caret-transparent tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black"
                      >
                        Sign in to claim your gift
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Buy Gift Card
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-zinc-800 box-border caret-transparent flex h-5 leading-[19.5px] outline-[3px] w-5 mx-auto rounded-[50%] border-2 border-solid md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent gap-x-5 hidden flex-col justify-normal leading-[19.5px] outline-[3px] gap-y-5 pt-2.5 md:text-base md:flex-row md:justify-between md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      <div className="text-xl items-start box-border caret-transparent gap-x-3 flex leading-[26px] outline-[3px] gap-y-3 pb-5 md:text-2xl md:leading-[31.2px]">
                        <div className="text-lg font-semibold items-center bg-zinc-100 box-border caret-transparent flex shrink-0 h-[60px] justify-center leading-[23.4px] outline-[3px] uppercase w-[60px] rounded-[50%]">
                          U
                        </div>
                        <div className="text-xl box-border caret-transparent gap-x-px flex flex-col leading-[26px] outline-[3px] gap-y-px pt-0.5 md:text-2xl md:leading-[31.2px]">
                          <p className="text-xl box-border caret-transparent leading-7 outline-[3px] font-oracle"></p>
                          <p className="text-neutral-400 text-sm box-border caret-transparent leading-[19.6px] outline-[3px]"></p>
                          <a
                            href="/account"
                            className="text-[10px] box-border caret-transparent block tracking-[1px] leading-[13px] outline-[3px] underline decoration-1 uppercase underline-offset-[3px] mt-1.5"
                          >
                            Complete your profile
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                      <a
                        href="/pages/loyalty-program"
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      >
                        View Rewards
                      </a>
                      <a
                        href=""
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      >
                        Manage Subscriptions
                      </a>
                      <a
                        href=""
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      ></a>
                    </div>
                    <div className="text-[13px] bg-zinc-100 box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 p-5 rounded-[10px] md:text-base md:leading-6">
                      <a
                        href="/pages/loyalty-program"
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden flex-col tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border px-2.5 rounded-[50px] border-solid"
                      >
                        <div className="items-start box-border caret-transparent flex flex-col justify-between outline-[3px] text-left w-full p-4">
                          <div className="items-center box-border caret-transparent flex outline-[3px]">
                            <span className="text-sm box-border caret-transparent block h-2.5 leading-[14px] mt-[-5px] outline-[3px] align-middle w-2.5 mx-[5px] md:text-[50px] md:leading-[50px] after:accent-auto after:border-b-stone-300 after:border-l-stone-300 after:border-r-stone-300 after:border-t-zinc-800 after:box-border after:caret-transparent after:text-white after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[11px] after:tracking-[0.72px] after:leading-[14px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-left after:no-underline after:indent-[0px] after:uppercase after:visible after:w-[11px] after:border after:rounded-[50%] after:border-separate after:border-solid after:font-oracle after:md:text-[50px] after:md:leading-[50px]"></span>
                            <span className="text-sm box-border caret-transparent block leading-[14px] outline-[3px] md:text-base md:leading-4"></span>
                          </div>
                          <div className="items-center box-border caret-transparent gap-x-[5px] flex outline-[3px] gap-y-[5px] normal-case">
                            <span className="text-sm box-border caret-transparent block leading-[14px] outline-[3px] uppercase md:text-base md:leading-4">
                              Shop Now
                            </span>
                            <span className="items-center box-border caret-transparent flex outline-[3px]">
                              <img
                                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-34.svg"
                                alt="Icon"
                                className="box-border caret-transparent flex h-1.5 outline-[3px] align-baseline mt-0.5"
                              />
                            </span>
                          </div>
                        </div>
                      </a>
                      <a
                        href=""
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      >
                        <div className="box-border caret-transparent inline-block h-2.5 mt-[-5px] outline-[3px] align-middle w-2.5 mx-[5px] after:accent-auto after:border-b-stone-300 after:border-l-stone-300 after:border-r-stone-300 after:border-t-zinc-800 after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-[11px] after:tracking-[0.72px] after:leading-3 after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-center after:no-underline after:indent-[0px] after:uppercase after:visible after:w-[11px] after:border after:rounded-[50%] after:border-separate after:border-solid after:font-oracle"></div>
                        <div className="items-start box-border caret-transparent hidden flex-col justify-between outline-[3px] text-left w-full p-4">
                          <div className="items-center box-border caret-transparent hidden outline-[3px]">
                            <span className="text-sm box-border caret-transparent inline-block h-2.5 leading-[14px] mt-[-5px] outline-[3px] align-middle w-2.5 mx-[5px] md:text-[50px] md:leading-[50px] after:accent-auto after:border-b-stone-300 after:border-l-stone-300 after:border-r-stone-300 after:border-t-zinc-800 after:box-border after:caret-transparent after:text-white after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[11px] after:tracking-[0.72px] after:leading-[14px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-left after:no-underline after:indent-[0px] after:uppercase after:visible after:w-[11px] after:border after:rounded-[50%] after:border-separate after:border-solid after:font-oracle after:md:text-[50px] after:md:leading-[50px]"></span>
                            <span className="text-sm box-border caret-transparent leading-[14px] outline-[3px] md:text-base md:leading-4">
                              Credit
                            </span>
                          </div>
                          <div className="items-center box-border caret-transparent gap-x-[5px] flex outline-[3px] gap-y-[5px] normal-case">
                            <span className="text-sm box-border caret-transparent block leading-[14px] outline-[3px] uppercase md:text-base md:leading-4">
                              Join our Membership
                            </span>
                            <span className="items-center box-border caret-transparent flex outline-[3px]">
                              <img
                                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-34.svg"
                                alt="Icon"
                                className="box-border caret-transparent flex h-1.5 outline-[3px] align-baseline mt-0.5"
                              />
                            </span>
                          </div>
                        </div>
                      </a>
                      <button className="relative appearance-none text-white text-xs bg-black caret-transparent hidden flex-col tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-black">
                        <div className="items-center box-border caret-transparent flex justify-between outline-[3px] w-full p-4">
                          <div className="items-center box-border caret-transparent flex outline-[3px]">
                            <span className="text-sm box-border caret-transparent block h-2.5 leading-[14px] mt-[-5px] outline-[3px] align-middle w-2.5 mx-[5px] md:text-[50px] md:leading-[50px] after:accent-auto after:border-b-stone-300 after:border-l-stone-300 after:border-r-stone-300 after:border-t-zinc-800 after:box-border after:caret-transparent after:text-white after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[11px] after:tracking-[0.72px] after:leading-[14px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-center after:no-underline after:indent-[0px] after:uppercase after:visible after:w-[11px] after:border after:rounded-[50%] after:border-separate after:border-solid after:font-oracle after:md:text-[50px] after:md:leading-[50px]"></span>
                          </div>
                          <div className="items-center box-border caret-transparent gap-x-[5px] flex outline-[3px] gap-y-[5px] normal-case">
                            <span className="text-sm box-border caret-transparent block leading-[14px] outline-[3px] uppercase md:text-base md:leading-4">
                              My Credit
                            </span>
                            <span className="items-center box-border caret-transparent flex outline-[3px]">
                              <img
                                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-34.svg"
                                alt="Icon"
                                className="box-border caret-transparent flex h-1.5 outline-[3px] align-baseline mt-0.5"
                              />
                            </span>
                          </div>
                        </div>
                        <div className="items-center border-t-zinc-800 box-border caret-transparent hidden outline-[3px] w-full border-b-white border-x-white border-t">
                          <div className="relative items-center box-border caret-transparent flex justify-center outline-[3px] w-6/12 p-4">
                            <span className="box-border caret-transparent block outline-[3px]">
                              ID:{" "}
                            </span>
                            <span className="box-border caret-transparent block outline-[3px]"></span>
                          </div>
                          <div className="relative items-center border-l-zinc-800 box-border caret-transparent gap-x-2.5 flex justify-center outline-[3px] gap-y-2.5 w-6/12 p-4 border-r-white border-y-white border-l">
                            <span className="box-border caret-transparent flex outline-[3px]">
                              <img
                                src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-35.svg"
                                alt="Icon"
                                className="box-border caret-transparent h-5 outline-[3px] align-baseline w-6"
                              />
                            </span>
                            <span className="box-border caret-transparent block outline-[3px]">
                              Copy ID
                            </span>
                          </div>
                        </div>
                      </button>
                      <a
                        href=""
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      >
                        Membership Store Credit
                      </a>
                      <a
                        href="/logout"
                        className="relative text-white text-xs bg-black box-border caret-transparent hidden tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle w-full border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                      >
                        Logout
                      </a>
                    </div>
                    <div className="text-[13px] box-border caret-transparent hidden leading-[16.9px] outline-[3px]">
                      <span className="box-border caret-transparent outline-[3px]">
                        Credits expire{" "}
                      </span>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="relative text-[13px] border-t-zinc-100 box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-2.5 pt-[25px] border-t md:text-base md:leading-6">
                  <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                    Recently Viewed
                  </div>
                  <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] w-full overflow-auto md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-neutral-900 text-[13px] items-center bg-zinc-100 box-border caret-transparent gap-x-2.5 flex flex-col justify-center leading-[19.5px] min-h-[100px] outline-[3px] gap-y-2.5 text-center w-full border border-zinc-100 mt-2.5 p-[30px] rounded-[10px] border-solid md:text-base md:leading-6">
                        No recently viewed products
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] pt-[15px] md:text-base md:leading-6">
                  <a
                    href="#rivo-saved"
                    className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                  >
                    <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                      Saved from Cart
                    </div>
                    <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                      />
                    </span>
                  </a>
                  <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] w-full overflow-auto md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent gap-x-5 flex h-[100px] justify-start leading-[19.5px] outline-[3px] gap-y-5 w-full mt-2.5 md:text-base md:leading-6">
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      </div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                  </div>
                </div>
                <div className="relative text-[13px] box-border caret-transparent hidden leading-[19.5px] order-3 outline-[3px] pt-[15px] md:text-base md:leading-6">
                  <a
                    href="#rivo-favorites"
                    className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                  >
                    <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                      Favorites
                    </div>
                    <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                      />
                    </span>
                  </a>
                  <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] w-full overflow-auto md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-neutral-900 text-[13px] items-center bg-zinc-100 box-border caret-transparent gap-x-2.5 flex flex-col justify-center leading-[19.5px] min-h-[100px] outline-[3px] gap-y-2.5 text-center w-full border border-zinc-100 mt-2.5 p-[30px] rounded-[10px] border-solid md:text-base md:leading-6">
                        Sign in to access your favorites
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] pt-[15px] md:text-base md:leading-6">
                  <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                    Popular Today
                  </div>
                  <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] w-full overflow-auto md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent gap-x-5 flex h-[100px] justify-start leading-[19.5px] outline-[3px] gap-y-5 w-full mt-2.5 md:text-base md:leading-6">
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                        <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="relative text-[13px] border-t-zinc-300 box-border caret-transparent flex-col leading-[19.5px] order-2 outline-[3px] mt-5 pt-5 border-t md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent flex-col leading-[19.5px] order-1 outline-[3px] w-full md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <a
                      href="https://www.saltandstone.com/account"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Account
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/en-au#rivo-orders"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Orders
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/en-au#rivo-orders"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Profile
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/pages/membership"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Membership
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/tools/recurring/login/"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Subscriptions
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/pages/refer-a-friend"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Give $10, Get $10
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                    <a
                      href="https://www.saltandstone.com/#rivo-favorites"
                      className="text-[13px] items-center box-border caret-transparent gap-x-2 flex justify-start leading-[19.5px] outline-[3px] gap-y-2 w-full py-[5px] md:text-base md:leading-6"
                    >
                      <span className="relative text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] md:text-base md:leading-6 after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:text-base after:md:leading-6">
                        Favorites
                      </span>
                      <span className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-37.svg"
                          alt="Icon"
                          className="text-[13px] box-border caret-transparent inline h-[11px] leading-[19.5px] outline-[3px] align-baseline md:text-base md:leading-6"
                        />
                      </span>
                    </a>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] order-2 outline-[3px] mt-[15px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                        <h3 className="text-[17px] box-border caret-transparent leading-[21.25px] outline-[3px] mt-8 mb-4 md:text-[19px] md:leading-[23.75px]">
                          Latest order
                        </h3>
                        <div className="text-[13px] items-start box-border caret-transparent gap-x-3 flex flex-col leading-[19.5px] outline-[3px] gap-y-3 md:text-base md:leading-6">
                          <p className="text-neutral-900 text-[13px] items-center bg-zinc-100 box-border caret-transparent gap-x-2.5 flex flex-col justify-center leading-[19.5px] min-h-[100px] outline-[3px] gap-y-2.5 text-center w-full rounded-[10px] md:text-base md:leading-6">
                            You currently don&#39;t have any purchases.
                          </p>
                          <a
                            href="/collections/all"
                            className="text-[11px] box-border caret-transparent block tracking-[1.1px] leading-[16.5px] outline-[3px] underline decoration-1 uppercase underline-offset-4"
                          >
                            Start shopping
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <a
                        href=""
                        className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] md:text-base md:leading-6"
                      >
                        <div className="relative text-[13px] box-border caret-transparent h-[280px] leading-[19.5px] outline-[3px] w-full z-[1] overflow-hidden mb-[5px] rounded-2xl md:text-base md:leading-6">
                          <img
                            src=""
                            alt=""
                            role="presentation"
                            className="text-[13px] box-border caret-transparent inline h-full leading-[19.5px] object-cover object-[50%_100%] outline-[3px] align-baseline w-full rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-6"
                          />
                        </div>
                        <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                          Latest order
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                  <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                    Your Orders
                  </div>
                </div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
                <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                <div className="text-[13px] box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] my-5 md:text-base md:leading-6">
                  <button className="appearance-none text-white text-sm bg-black caret-transparent leading-[normal] outline-[3px] text-center px-5 py-2.5 rounded-bl rounded-br rounded-tl rounded-tr">
                    <span className="box-border caret-transparent outline-[3px]">
                      Load More
                    </span>
                    <div className="box-border caret-transparent outline-[3px]"></div>
                  </button>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] text-center pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      undefined
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] mt-[25px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"></div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="absolute text-[13px] items-center bg-white/70 box-border caret-transparent hidden justify-center leading-[19.5px] outline-[3px] z-[100] inset-0 md:text-base md:leading-6">
                    .
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent h-[50px] leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                    <div className="relative text-[13px] box-border caret-transparent h-[50px] leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <a
                    href="#rivo-preferences"
                    className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                  >
                    <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                      My Preferences
                    </div>
                    <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                      />
                    </span>
                  </a>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] border-b-zinc-100 border-t-zinc-100 box-border caret-transparent leading-[19.5px] outline-[3px] overflow-hidden mt-[15px] mb-[30px] rounded-[10px] border-b border-t md:text-base md:leading-6">
                    <a
                      href="#rivo-preferences"
                      className="text-[13px] box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] py-5 md:text-base md:leading-6"
                    >
                      <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px]">
                        Email
                      </span>
                      <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] break-words md:text-base md:leading-6"></span>
                    </a>
                    <a
                      href="#rivo-preferences"
                      className="text-[13px] border-t-zinc-100 box-border caret-transparent flex flex-col leading-[19.5px] outline-[3px] py-5 border-t md:text-base md:leading-6"
                    >
                      <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px]">
                        Name
                      </span>
                      <span className="text-[13px] box-border caret-transparent block leading-[19.5px] outline-[3px] break-words md:text-base md:leading-6"></span>
                    </a>
                  </div>
                  <a
                    href="#rivo-shipping-addresses"
                    className="text-[13px] items-center box-border caret-transparent gap-x-2.5 hidden leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6"
                  >
                    <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                      My Addresses
                    </div>
                    <span className="text-[13px] items-center box-border caret-transparent flex h-[18px] justify-center leading-[19.5px] outline-[3px] w-[18px] rounded-[50%] md:text-base md:leading-6">
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-25.svg"
                        alt="Icon"
                        className="text-[13px] box-border caret-transparent h-3/4 leading-[19.5px] outline-[3px] align-baseline w-[30px] md:text-base md:leading-6"
                      />
                    </span>
                  </a>
                  <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent gap-x-5 flex leading-[19.5px] outline-[3px] gap-y-5 w-full overflow-auto mt-[15px] md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-[30px] md:text-base md:leading-6">
                    <div className="text-lg box-border caret-transparent leading-[23.4px] outline-[3px]">
                      In-Store Sign-In
                    </div>
                    <p className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] mt-2.5 md:text-base md:leading-6">
                      Show this code to a store associate at checkout to sign in
                      to your account from a retail store.
                    </p>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div
                      role="img"
                      aria-label="POS sign in QR code"
                      className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] w-[220px] mt-[15px] md:text-base md:leading-6"
                    ></div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-[25px] md:text-base md:leading-6">
                    <a
                      href="#rivo-logout"
                      className="relative text-white text-xs bg-black box-border caret-transparent inline-block tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                    >
                      <span className="box-border caret-transparent outline-[3px]">
                        Log out
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      My Preferences
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Saved from Cart
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent gap-x-5 flex h-[100px] justify-start leading-[19.5px] outline-[3px] gap-y-5 w-full mt-2.5 md:text-base md:leading-6">
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Favorites
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <h3 className="text-[17px] box-border caret-transparent leading-[22.1px] outline-[3px] md:text-[19px] md:leading-[24.7px]">
                      Collections
                    </h3>
                    <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                      <div className="relative text-[13px] box-border caret-transparent flex leading-[19.5px] outline-[3px] w-full overflow-auto mb-10 md:text-base md:leading-6">
                        <div className="relative text-[13px] box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mt-2.5 md:text-base md:leading-6">
                          <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                        <div className="text-[13px] box-border caret-transparent gap-x-5 flex h-[100px] justify-start leading-[19.5px] outline-[3px] gap-y-5 w-full mt-2.5 md:text-base md:leading-6">
                          <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                          <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                          <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                        </div>
                        <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <h3 className="text-[17px] box-border caret-transparent leading-[22.1px] outline-[3px] md:text-[19px] md:leading-[24.7px]">
                      All Favorites
                    </h3>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent gap-x-5 flex h-[100px] justify-start leading-[19.5px] outline-[3px] gap-y-5 w-full mt-2.5 md:text-base md:leading-6">
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-[100px] overflow-hidden md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                    </div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Shipping Addresses
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                    <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent hidden leading-[19.5px] outline-[3px] mt-5 md:text-base md:leading-6">
                    <a
                      href="#rivo-add-shipping-address"
                      className="relative text-white text-xs bg-black box-border caret-transparent inline-block tracking-[0.72px] leading-3 min-w-[120px] outline-[3px] text-center uppercase align-middle border pt-[19px] pb-[18px] px-[30px] rounded-[50px] border-solid"
                    >
                      Add Shipping Address
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Add Shipping Address
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Edit Shipping Address
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div
                      role="presentation"
                      className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]"
                    ></div>
                    <button
                      aria-label="Share collection"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent hidden leading-[normal] outline-[3px] text-center ml-auto p-0"
                    >
                      <span className="box-border caret-transparent outline-[3px]">
                        Share
                      </span>
                      <span className="box-border caret-transparent outline-[3px]">
                        <img
                          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-38.svg"
                          alt="Icon"
                          className="box-border caret-transparent inline h-5 outline-[3px] align-baseline w-5 ml-[5px]"
                        />
                      </span>
                    </button>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6">
                    <div className="relative text-[13px] box-border caret-transparent gap-x-[50px] flex flex-col leading-[19.5px] outline-[3px] gap-y-[50px] mt-2.5 md:text-base md:leading-6">
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                      <div className="relative text-[13px] box-border caret-transparent h-5 leading-[19.5px] outline-[3px] w-full overflow-hidden mx-auto md:text-base md:leading-6 after:accent-auto after:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.8)_50%,rgba(255,255,255,0)),linear-gradient(rgb(236,234,234)_25px,rgba(0,0,0,0)_0px),linear-gradient(rgb(255,255,255)_100%,rgba(0,0,0,0)_0px)] after:bg-[position:0%_0%,0%_0%,0%_0%] after:bg-size-[187.5px_100%,100%_25px,100%_100%] after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:border-separate after:left-0 after:top-0 after:font-oracle after:md:bg-size-[640px_100%,100%_25px,100%_100%] after:md:text-base after:md:leading-6"></div>
                      <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Manage Membership
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Community
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
              <div className="text-[13px] box-border caret-transparent gap-x-2.5 hidden flex-col leading-[19.5px] outline-[3px] gap-y-2.5 md:text-base md:leading-6">
                <div className="relative text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] pt-2.5 md:text-base md:leading-6">
                  <div className="text-[13px] items-center box-border caret-transparent gap-x-2.5 flex leading-[19.5px] outline-[3px] gap-y-2.5 mb-5 md:text-base md:leading-6">
                    <button
                      type="button"
                      aria-label="Back to Previous Page"
                      className="appearance-none text-[13.3333px] items-center bg-transparent caret-transparent flex leading-[normal] outline-[3px] text-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-26.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-2 outline-[3px] align-baseline"
                      />
                    </button>
                    <div className="text-xl box-border caret-transparent leading-[26px] outline-[3px] md:text-2xl md:leading-[31.2px]">
                      Manage Membership
                    </div>
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                  <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
                </div>
              </div>
            </div>
            <div className="text-[13px] box-border caret-transparent leading-[19.5px] outline-[3px] md:text-base md:leading-6"></div>
          </main>
          <footer className="relative text-[13px] border-b-zinc-100 border-t-zinc-100 box-border caret-transparent hidden leading-[15.6px] order-1 outline-[3px] text-left w-full z-[999999999] border-b border-t bottom-0 md:text-base md:leading-[19.2px]">
            <div className="text-[13px] box-border caret-transparent gap-x-2.5 flex justify-between leading-[15.6px] outline-[3px] gap-y-2.5 px-[30px] py-5 md:text-base md:leading-[19.2px]">
              <a
                href="#rivo"
                aria-label="Navigate to home"
                className="text-[13px] items-center box-border caret-transparent flex flex-col leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
              >
                <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                  <img
                    src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-39.svg"
                    alt="Icon"
                    className="text-[13px] box-border caret-transparent inline h-5 leading-[15.6px] outline-[3px] align-baseline w-5 md:text-base md:leading-[19.2px]"
                  />
                </div>
                <div className="relative text-xs box-border caret-transparent tracking-[0.7px] leading-[15.6px] outline-[3px] uppercase md:leading-[19.2px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[19.2px]">
                  For You
                </div>
              </a>
              <a
                href="#rivo-orders"
                aria-label="Navigate to orders"
                className="text-[13px] items-center box-border caret-transparent flex flex-col leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
              >
                <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                  <img
                    src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-40.svg"
                    alt="Icon"
                    className="text-[13px] box-border caret-transparent inline h-5 leading-[15.6px] outline-[3px] align-baseline w-5 md:text-base md:leading-[19.2px]"
                  />
                </div>
                <div className="relative text-xs box-border caret-transparent tracking-[0.7px] leading-[15.6px] outline-[3px] uppercase md:leading-[19.2px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[19.2px]">
                  Orders
                </div>
              </a>
              <a
                href="#rivo-profile"
                aria-label="Navigate to profile"
                className="text-[13px] items-center box-border caret-transparent flex flex-col leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
              >
                <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                  <img
                    src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-41.svg"
                    alt="Icon"
                    className="text-[13px] box-border caret-transparent inline h-5 leading-[15.6px] outline-[3px] align-baseline w-5 md:text-base md:leading-[19.2px]"
                  />
                </div>
                <div className="relative text-xs box-border caret-transparent tracking-[0.7px] leading-[15.6px] outline-[3px] uppercase md:leading-[19.2px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[0.7px] after:leading-[15.6px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-left after:no-underline after:indent-[0px] after:uppercase after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle after:md:leading-[19.2px]">
                  Profile
                </div>
              </a>
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
            </div>
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
          </footer>
          <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] z-[2147483647] md:text-base md:leading-[19.2px]">
            <div className="fixed text-[13px] items-center bg-black/30 box-border caret-transparent flex justify-center leading-[15.6px] outline-[3px] z-[2147483645] inset-0 md:text-base md:leading-[19.2px]">
              <div
                role="dialog"
                className="absolute text-[13px] bg-white shadow-[rgba(0,0,0,0.1)_0px_-4px_6px_-1px] box-border caret-transparent leading-[15.6px] max-h-[800px] outline-[3px] w-full overflow-auto pt-2.5 pb-20 px-5 rounded-t-[10px] bottom-0 md:text-base md:leading-[19.2px] md:pb-10"
              >
                <button
                  aria-label="Close modal"
                  className="absolute appearance-none text-zinc-800 text-[15px] font-extrabold bg-transparent caret-transparent block h-[25px] leading-[15.6px] outline-[3px] text-center w-[25px] z-[2147483647] p-0 rounded-[25px] right-[22px] top-5 md:leading-[19.2px] before:accent-auto before:items-center before:box-border before:caret-transparent before:text-zinc-800 before:flex before:text-[15px] before:not-italic before:normal-nums before:font-extrabold before:h-[25px] before:justify-center before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-disc before:outline-[3px] before:pointer-events-auto before:text-center before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-oracle before:md:leading-[19.2px]"
                ></button>
                <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
