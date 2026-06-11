export type ProductCardProps = {
  groupLabel: string;
  productHref: string;
  imageSrc: string;
  productId: string;
  title: string;
  subtitle?: string;
  statusText: string;
  price: string;
  originalPrice?: string;
  detailHref: string;
  detailAriaLabel: string;
  promoText?: string;
  promoClassName?: string;
  badgeText?: string;
};

export const ProductCard = (props: ProductCardProps) => {
  return (
    <div
      role="group"
      aria-label={props.groupLabel}
      className="relative text-[13px] box-border caret-transparent shrink-0 h-full leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-[213.75px] mr-1 md:text-base md:leading-[19.2px] md:w-[295px]"
    >
      <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="relative text-[13px] bg-neutral-100 box-border caret-transparent leading-[15.6px] outline-[3px] overflow-hidden pt-[100%] md:text-base md:leading-[19.2px]">
            <a
              href={props.productHref}
              role="presentation"
              className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] underline md:text-base md:leading-[19.2px]"
            >
              <img
                src={props.imageSrc}
                alt=""
                sizes="100vw"
                className="absolute text-[13px] aspect-[auto_1630_/_1630] box-border caret-transparent h-full leading-[15.6px] object-cover outline-[3px] align-baseline w-full inset-0 md:text-base md:leading-[19.2px]"
              />
            </a>
            <form className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] z-[3] md:text-base md:leading-[19.2px]">
              <input
                type="hidden"
                name="form_type"
                value="product"
                className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
              />
              <input
                type="hidden"
                name="id"
                value={props.productId}
                className="appearance-none text-base bg-transparent box-border caret-transparent hidden leading-[25.008px] max-w-full outline-[3px] border pt-0 pb-1 px-0 border-solid border-transparent md:pb-1.5"
              />
              <button
                aria-label="Adds Item to Cart"
                className="absolute appearance-none text-[13.3333px] bg-transparent caret-transparent block h-6 leading-[normal] outline-[3px] text-center w-6 p-0 rounded-[100%] right-2 bottom-2 md:h-8 md:w-8 md:right-[12.8px] md:bottom-[12.8px]"
              >
                <img
                  src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-13.svg"
                  alt="Icon"
                  className="box-border caret-transparent inline h-6 outline-[3px] align-baseline w-6 md:h-8 md:w-8"
                />
              </button>
            </form>
            {props.promoText ? (
              <div
                className={`absolute box-border caret-transparent outline-[3px] uppercase z-[1] md:text-xs ${props.promoClassName ?? ""}`}
              >
                {props.promoText}
              </div>
            ) : null}
            {props.badgeText ? (
              <div className="absolute text-[8px] bg-white box-border caret-transparent tracking-[0.7px] leading-[8px] max-w-[calc(100%_-_80px)] outline-[3px] uppercase z-[1] pl-[5px] pr-1 pt-1 pb-0.5 rounded-sm left-2 top-2 md:text-xs md:leading-[13.2px] md:pl-1 md:left-2.5 md:top-2.5">
                {props.badgeText}
              </div>
            ) : null}
          </div>
          <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] pt-[9px] px-2 md:text-base md:leading-[19.2px] md:pt-[11px] md:px-2.5">
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
              <p
                role="heading"
                className="relative text-[11px] box-border caret-transparent tracking-[0.22px] leading-[14.3px] outline-[3px] uppercase md:text-base md:tracking-[0.32px] md:leading-[19.2px]"
              >
                {props.title}
                {props.subtitle ? (
                  <span className="text-neutral-400 text-[10px] box-border caret-transparent block tracking-[0.2px] leading-[13px] outline-[3px] mt-1 md:text-[13px] md:tracking-[0.26px] md:leading-[15.6px] md:mt-[7px]">
                    {props.subtitle}
                  </span>
                ) : null}
              </p>
            </div>
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
              <p className="text-neutral-400 text-[10px] box-border caret-transparent hidden tracking-[0.2px] leading-[13px] outline-[3px] uppercase mt-1 md:text-[13px] md:tracking-[0.26px] md:leading-[15.6px] md:mt-[7px]">
                {props.statusText}
              </p>
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                <p className="text-[11px] box-border caret-transparent tracking-[0.22px] leading-[14.3px] outline-[3px] mt-1 md:text-base md:tracking-[0.28px] md:leading-[19.2px] md:mt-2">
                  {props.originalPrice ? (
                    <>
                      <span className="text-[11px] box-border caret-transparent tracking-[0.22px] leading-[14.3px] outline-[3px] md:text-base md:tracking-[0.28px] md:leading-[19.2px]">
                        {props.price}
                      </span>
                      <span className="text-neutral-400 text-[11px] box-border caret-transparent inline-block tracking-[0.22px] leading-[14.3px] outline-[3px] line-through ml-px pl-0.5 md:text-base md:tracking-[0.28px] md:leading-[19.2px] md:ml-1">
                        {props.originalPrice}
                      </span>
                    </>
                  ) : (
                    props.price
                  )}
                </p>
              </div>
            </div>
            <a
              href={props.detailHref}
              aria-label={props.detailAriaLabel}
              className="absolute text-[13px] box-border caret-transparent block h-full leading-[15.6px] object-cover outline-[3px] underline w-full inset-0 md:text-base md:leading-[19.2px]"
            ></a>
          </div>
        </div>
      </div>
    </div>
  );
};
