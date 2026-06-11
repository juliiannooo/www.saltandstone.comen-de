import { CartRecommendations } from "@/components/CartRecommendations";
import { CartFooter } from "@/components/CartFooter";

export const CartDrawer = () => {
  return (
    <div
      role="dialog"
      className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
    >
      <div className="fixed text-[13px] items-stretch box-border caret-transparent flex flex-col justify-start leading-[15.6px] max-w-full outline-[3px] w-[calc(100%_-_32px)] z-[2147483638] overflow-hidden m-4 rounded-xl -right-full inset-y-0 md:text-base md:leading-[19.2px] md:max-w-[calc(100%_-_20px)] md:w-[672px] md:m-8 md:rounded-[15px]">
        <div className="relative text-[13px] bg-white box-border caret-transparent shrink-0 leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] mb-0 p-4 md:text-base md:leading-[19.2px] md:-mb-3 md:px-6 md:py-[27px]">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <h2 className="text-neutral-800 text-[17px] box-border caret-transparent tracking-[normal] leading-[21.25px] outline-[3px] text-left uppercase md:text-[19px] md:tracking-[0.57px] md:leading-[23.75px]">
              Your bag is empty
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close Cart"
            className="absolute appearance-none text-neutral-800 text-lg bg-transparent caret-transparent block h-[30px] leading-[30px] outline-[3px] text-center translate-y-[-50.0%] w-[30px] p-0 right-4 top-2/4"
          >
            <img
              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-44.svg"
              alt="Icon"
              className="box-border caret-transparent inline h-3.5 outline-[3px] align-baseline w-3.5"
            />
          </button>
        </div>
        <div className="text-[13px] items-stretch bg-white box-border caret-transparent flex flex-col grow justify-start leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] overflow-hidden md:text-base md:leading-[19.2px]">
          <div className="relative text-[13px] border-b-zinc-300 box-border caret-transparent hidden leading-[15.6px] outline-[3px] mx-4 pt-5 pb-2.5 border-b md:text-base md:leading-[19.2px] md:mx-6 md:pt-6 md:pb-[22px]">
            <div className="absolute text-[10px] box-border caret-transparent leading-[15.6px] outline-[3px] left-0 top-0 md:text-[13px] md:leading-[19.2px]">
              <span className="text-[10px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-[13px] md:leading-[19.2px]">
                $50
              </span>
              <span className="text-[10px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-[13px] md:leading-[19.2px]">
                {" "}
                away from free shipping
              </span>
            </div>
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
              <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                <div className="relative text-[13px] bg-zinc-300 box-border caret-transparent h-1 leading-[15.6px] outline-[3px] w-full rounded-md md:text-base md:leading-[19.2px]">
                  <div
                    role="progressbar"
                    className="relative text-white text-[13px] bg-black box-border caret-transparent h-1 leading-[15.6px] opacity-0 outline-[3px] text-ellipsis text-nowrap w-[0%] rounded-md left-0 inset-y-0 md:text-base md:leading-[19.2px]"
                  ></div>
                </div>
                <img
                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-45.svg"
                  alt="Icon"
                  className="absolute text-[13px] box-border caret-transparent h-1 leading-[15.6px] outline-[3px] align-baseline w-[7px] left-[76.9231%] top-0 md:text-base md:leading-[19.2px]"
                />
              </div>
              <div className="text-[13px] items-start box-border caret-transparent flex justify-between leading-[15.6px] min-h-[33px] outline-[3px] mt-[7px] md:text-base md:leading-[19.2px]">
                <div className="text-[13px] items-start box-border caret-transparent flex flex-col justify-start leading-[15.6px] outline-[3px] w-[76.9231%] md:text-base md:leading-[19.2px]">
                  <span className="text-[10px] box-border caret-transparent block leading-[16.2px] outline-[3px] text-left text-ellipsis text-wrap overflow-hidden md:text-[13px] md:text-nowrap">
                    Free Shipping
                  </span>
                  <div className="text-zinc-400 text-[9px] box-border caret-transparent leading-[11.2px] outline-[3px] md:text-xs md:leading-[16.2px]">
                    Spend{" "}
                    <span className="text-[9px] box-border caret-transparent leading-[11.2px] outline-[3px] md:text-xs md:leading-[16.2px]">
                      $50
                    </span>
                  </div>
                </div>
                <div className="text-[13px] items-start box-border caret-transparent flex flex-col justify-start leading-[15.6px] outline-[3px] w-[23.0769%] pl-1 md:text-base md:leading-[19.2px]">
                  <span className="text-[10px] box-border caret-transparent block leading-[16.2px] outline-[3px] text-left text-ellipsis text-wrap overflow-hidden md:text-[13px] md:text-nowrap">
                    Free Gift
                  </span>
                  <div className="text-zinc-400 text-[9px] box-border caret-transparent leading-[11.2px] outline-[3px] md:text-xs md:leading-[16.2px]">
                    Spend{" "}
                    <span className="text-[9px] box-border caret-transparent leading-[11.2px] outline-[3px] md:text-xs md:leading-[16.2px]">
                      $65
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative text-[13px] items-start box-border caret-transparent flex flex-col grow justify-start leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] overflow-x-hidden overflow-y-scroll md:text-base md:leading-[19.2px]">
            <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] w-full md:text-base md:leading-[19.2px]">
              <div className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] w-full md:text-base md:leading-[19.2px]">
                <div className="text-[13px] items-center bg-neutral-100 box-border caret-transparent gap-x-2.5 grid grid-cols-[70px_1fr_auto] leading-[15.6px] outline-[3px] gap-y-2.5 mb-4 mx-4 pl-1.5 pr-5 rounded-xl md:text-base md:leading-[19.2px] md:mb-6 md:mx-6">
                  <div className="relative text-[13px] items-center box-border caret-transparent flex justify-center leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                    <img
                      src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/227.png"
                      className="text-[13px] box-border caret-transparent leading-[15.6px] max-w-[60px] outline-[3px] align-baseline md:text-base md:leading-[19.2px]"
                    />
                  </div>
                  <div className="text-[13px] box-border caret-transparent leading-[13px] outline-[3px] uppercase md:text-base md:leading-4">
                    <p className="text-[13px] box-border caret-transparent leading-[13px] outline-[3px] md:text-base md:leading-4">
                      Add Gift Bag for $4
                    </p>
                  </div>
                  <button className="appearance-none text-[13.3333px] bg-transparent caret-transparent block leading-[0px] outline-[3px] text-center p-0">
                    <img
                      src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-46.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline h-[17px] outline-[3px] align-baseline w-[17px]"
                    />
                    <img
                      src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-47.svg"
                      alt="Icon"
                      className="box-border caret-transparent hidden h-[17px] outline-[3px] align-baseline w-[17px]"
                    />
                  </button>
                </div>
              </div>
            </div>
            <CartRecommendations
              variant="hidden mt-[34px] pl-6 md:mt-[58px]"
              title="Complete your routine"
              titleClassName="text-neutral-800 text-[17px] box-border caret-transparent tracking-[normal] leading-4 outline-[3px] text-left uppercase mr-6 md:text-[19px] md:tracking-[0.57px]"
              regionAriaLabel="Complete your routine"
              regionClassName="relative text-[13px] items-stretch box-border caret-transparent flex-wrap justify-center leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] after:accent-auto after:box-border after:caret-transparent after:text-black after:hidden after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-center after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-oracle after:md:text-base after:md:leading-[19.2px]"
              products={[
                {
                  href: "/products/natural-deodorant?variant=42738010095866&_rdiscovery-handle=natural-deodorant&_rdiscovery-widget=102476",
                  imageSrc:
                    "https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/40.png",
                  imageAlt:
                    "slick-48406200549626 slick-42738010095866 slick-47519216632058 slick-47716101980410 slick-47738063487226",
                  title: "Deodorant",
                  titleAriaLabel: "View Deodorant",
                  subtitle: "Santal & Vetiver",
                  price: "$20",
                  productClassName:
                    "relative text-[13px] content-start items-start box-border caret-transparent flex shrink-0 flex-wrap float-left leading-[15.6px] list-none min-h-full outline-[3px] pt-4 pb-[30px] rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-[19.2px] md:pt-[30px] md:pb-0",
                  imageWrapperClassName:
                    "text-[13px] bg-neutral-100 box-border caret-transparent shrink-0 leading-[15.6px] order-1 outline-[3px] text-right w-[84px] overflow-hidden rounded-xl md:text-base md:leading-[19.2px] md:w-[105px]",
                  linkClassName:
                    "text-[0px] box-border caret-transparent block leading-[0px] max-w-full outline-[3px] underline mx-auto",
                  contentClassName:
                    "text-[13px] box-border caret-transparent flex flex-col grow justify-between leading-[15.6px] min-h-full order-2 outline-[3px] text-left w-[calc(100%_-_84px)] pl-4 pr-8 py-0 md:text-base md:leading-[19.2px] md:w-[calc(100%_-_105px)] md:py-2.5",
                  titleClassName:
                    "text-neutral-800 text-[13px] box-border caret-transparent inline-block tracking-[normal] leading-[15.6px] outline-[3px] uppercase md:text-sm md:tracking-[0.28px]",
                  addClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] align-middle md:tracking-[0.2px]",
                  separatorClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  priceClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  role: "group",
                },
                {
                  href: "/products/body-wash?variant=39446676111409&_rdiscovery-handle=body-wash&_rdiscovery-widget=102476",
                  imageSrc:
                    "https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/228.png",
                  imageAlt:
                    "slick-39446676111409 slick-47627005722874 slick-47792804692218 slick-48310993322234 slick-48316790341882 slick-48358547390714 slick-48358552076538 slick-48405583528186",
                  title: "Body Wash",
                  titleAriaLabel: "View Body Wash",
                  subtitle: "Bergamot & Hinoki",
                  price: "$36",
                  productClassName:
                    "relative text-[13px] content-start items-start box-border caret-transparent flex shrink-0 flex-wrap float-left leading-[15.6px] list-none min-h-full outline-[3px] pt-4 pb-[30px] rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-[19.2px] md:pt-[30px] md:pb-0",
                  imageWrapperClassName:
                    "text-[13px] bg-neutral-100 box-border caret-transparent shrink-0 leading-[15.6px] order-1 outline-[3px] text-right w-[84px] overflow-hidden rounded-xl md:text-base md:leading-[19.2px] md:w-[105px]",
                  linkClassName:
                    "text-[0px] box-border caret-transparent block leading-[0px] max-w-full outline-[3px] underline mx-auto",
                  contentClassName:
                    "text-[13px] box-border caret-transparent flex flex-col grow justify-between leading-[15.6px] min-h-full order-2 outline-[3px] text-left w-[calc(100%_-_84px)] pl-4 pr-8 py-0 md:text-base md:leading-[19.2px] md:w-[calc(100%_-_105px)] md:py-2.5",
                  titleClassName:
                    "text-neutral-800 text-[13px] box-border caret-transparent inline-block tracking-[normal] leading-[15.6px] outline-[3px] uppercase md:text-sm md:tracking-[0.28px]",
                  addClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] align-middle md:tracking-[0.2px]",
                  separatorClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  priceClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  role: "group",
                },
                {
                  href: "/products/body-wash-discovery-set?variant=47410218500346&_rdiscovery-handle=body-wash-discovery-set&_rdiscovery-widget=102476",
                  imageSrc:
                    "https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/14.webp",
                  imageAlt: "View Body Wash Discovery Set",
                  title: "Body Wash Discovery Set",
                  titleAriaLabel: "View Body Wash Discovery Set",
                  subtitle: "",
                  price: "$44",
                  productClassName:
                    "relative text-[13px] content-start items-start box-border caret-transparent flex shrink-0 flex-wrap float-left leading-[15.6px] list-none min-h-full outline-[3px] pt-4 pb-[30px] rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-[19.2px] md:pt-[30px] md:pb-0",
                  imageWrapperClassName:
                    "text-[13px] bg-neutral-100 box-border caret-transparent shrink-0 leading-[15.6px] order-1 outline-[3px] text-right w-[84px] overflow-hidden rounded-xl md:text-base md:leading-[19.2px] md:w-[105px]",
                  linkClassName:
                    "text-[0px] box-border caret-transparent block leading-[0px] max-w-full outline-[3px] underline mx-auto",
                  contentClassName:
                    "text-[13px] box-border caret-transparent flex flex-col grow justify-between leading-[15.6px] min-h-full order-2 outline-[3px] text-left w-[calc(100%_-_84px)] pl-4 pr-8 py-0 md:text-base md:leading-[19.2px] md:w-[calc(100%_-_105px)] md:py-2.5",
                  titleClassName:
                    "text-neutral-800 text-[13px] box-border caret-transparent inline-block tracking-[normal] leading-[15.6px] outline-[3px] uppercase md:text-sm md:tracking-[0.28px]",
                  addClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] align-middle md:tracking-[0.2px]",
                  separatorClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  priceClassName:
                    "box-border caret-transparent block tracking-[0.72px] outline-[3px] md:tracking-[0.2px]",
                  role: "group",
                },
              ]}
              showIntro={false}
              introText=""
              introHref=""
              introAriaLabel=""
              introLinkText=""
            />
            <CartRecommendations
              variant="grid grid-rows-[auto_1fr] min-h-[auto] min-w-[auto]"
              title="Featured Products"
              titleClassName="text-neutral-800 text-[17px] box-border caret-transparent leading-[21.25px] outline-[3px] text-left mb-3 md:text-[19px] md:leading-[23.75px]"
              titleRole="heading"
              regionAriaLabel="Featured Products"
              regionClassName="relative text-[13px] items-stretch box-border caret-transparent flex-wrap justify-center leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] after:accent-auto after:box-border after:caret-transparent after:text-black after:text-[13px] after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:text-center after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-oracle after:md:text-base after:md:leading-[19.2px]"
              products={[
                {
                  href: "/products/natural-deodorant?variant=42738010095866&_rdiscovery-handle=natural-deodorant&_rdiscovery-widget=103433",
                  imageSrc:
                    "https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/238.png",
                  imageAlt:
                    "slick-48406200549626 slick-42738010095866 slick-47519216632058 slick-47716101980410 slick-47738063487226",
                  title: "Deodorant",
                  titleAriaLabel: "View Deodorant",
                  subtitle: "Santal & Vetiver",
                  price: "$20",
                  productClassName:
                    "relative text-[13px] content-start items-center box-border caret-transparent flex shrink-0 flex-wrap leading-[15.6px] list-none min-h-[auto] min-w-[auto] outline-[3px] w-full mr-0 py-3 rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-[19.2px] md:mr-[30px]",
                  imageWrapperClassName:
                    "text-[13px] bg-neutral-100 box-border caret-transparent shrink-0 leading-[15.6px] min-h-[auto] min-w-[auto] order-1 outline-[3px] text-right w-[92px] rounded-xl md:text-base md:leading-[19.2px] md:w-[124px]",
                  linkClassName:
                    "text-[0px] box-border caret-transparent block leading-[0px] max-w-full outline-[3px] text-center underline w-fit mx-auto rounded-md",
                  contentClassName:
                    "text-[13px] box-border caret-transparent grow leading-[15.6px] min-h-[auto] min-w-[auto] order-2 outline-[3px] text-left w-[calc(100%_-_124px)] px-4 md:text-base md:leading-[19.2px]",
                  titleClassName:
                    "text-[13px] box-border caret-transparent inline-block tracking-[normal] leading-[15.6px] outline-[3px] text-center uppercase w-fit rounded-md md:text-sm md:tracking-[0.28px]",
                  addClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] align-middle md:tracking-[0.2px]",
                  separatorClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] md:tracking-[0.2px]",
                  priceClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] md:tracking-[0.2px]",
                },
                {
                  href: "/products/body-wash?variant=44179095093498&_rdiscovery-handle=body-wash&_rdiscovery-widget=103433",
                  imageSrc:
                    "https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/239.png",
                  imageAlt:
                    "slick-44179095093498 slick-47627005755642 slick-48358552109306 slick-48405583560954",
                  title: "Body Wash",
                  titleAriaLabel: "View Body Wash",
                  subtitle: "Santal & Vetiver",
                  price: "$36",
                  productClassName:
                    "relative text-[13px] content-start items-center box-border caret-transparent flex shrink-0 flex-wrap leading-[15.6px] list-none min-h-[auto] min-w-[auto] outline-[3px] w-full mr-0 py-3 rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-[19.2px] md:mr-[30px]",
                  imageWrapperClassName:
                    "text-[13px] bg-neutral-100 box-border caret-transparent shrink-0 leading-[15.6px] min-h-[auto] min-w-[auto] order-1 outline-[3px] text-right w-[92px] rounded-xl md:text-base md:leading-[19.2px] md:w-[124px]",
                  linkClassName:
                    "text-[0px] box-border caret-transparent block leading-[0px] max-w-full outline-[3px] text-center underline w-fit mx-auto rounded-md",
                  contentClassName:
                    "text-[13px] box-border caret-transparent grow leading-[15.6px] min-h-[auto] min-w-[auto] order-2 outline-[3px] text-left w-[calc(100%_-_124px)] px-4 md:text-base md:leading-[19.2px]",
                  titleClassName:
                    "text-[13px] box-border caret-transparent inline-block tracking-[normal] leading-[15.6px] outline-[3px] text-center uppercase w-fit rounded-md md:text-sm md:tracking-[0.28px]",
                  addClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] align-middle md:tracking-[0.2px]",
                  separatorClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] md:tracking-[0.2px]",
                  priceClassName:
                    "box-border caret-transparent block tracking-[0.72px] min-h-[auto] min-w-[auto] outline-[3px] md:tracking-[0.2px]",
                },
              ]}
              showIntro={true}
              introText="Not sure where to start?"
              introHref="/collections/best-sellers"
              introAriaLabel="Shop Bestsellers"
              introLinkText="Shop Bestsellers →"
            />
          </div>
          <div className="text-[13px] border-t-zinc-100 box-border caret-transparent hidden leading-[15.6px] outline-[3px] pt-2.5 pb-5 px-6 border-t md:text-base md:leading-[19.2px]"></div>
        </div>
        <CartFooter />
      </div>
    </div>
  );
};
