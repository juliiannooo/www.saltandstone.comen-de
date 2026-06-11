export type CartRecommendationsProduct = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  titleAriaLabel: string;
  subtitle: string;
  price: string;
  productClassName: string;
  imageWrapperClassName: string;
  linkClassName: string;
  contentClassName: string;
  titleClassName: string;
  addClassName: string;
  separatorClassName: string;
  priceClassName: string;
  role?: string;
};

export type CartRecommendationsProps = {
  variant: string;
  title: string;
  titleClassName: string;
  titleRole?: string;
  regionAriaLabel: string;
  regionClassName: string;
  products: CartRecommendationsProduct[];
  showIntro: boolean;
  introText: string;
  introHref: string;
  introAriaLabel: string;
  introLinkText: string;
};

export const CartRecommendations = (props: CartRecommendationsProps) => {
  return (
    <div
      className={`text-[13px] box-border caret-transparent h-full leading-[15.6px] outline-[3px] w-full md:text-base md:leading-[19.2px] ${props.variant}`}
    >
      {props.showIntro ? (
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] border-b-zinc-300 flex min-h-[auto] min-w-[auto] mx-6 pt-[76px] pb-[34px] border-b">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] min-h-[auto] min-w-[auto]">
            <p className="text-[26px] box-border caret-transparent leading-[27.56px] outline-[3px] md:text-4xl md:leading-[38.16px]">
              {props.introText}
            </p>
            <a
              href={props.introHref}
              aria-label={props.introAriaLabel}
              className="text-[11px] box-border caret-transparent block tracking-[0.7px] leading-[11px] outline-[3px] text-center underline uppercase w-fit mt-4 rounded-md md:text-xs md:leading-[14.4px] md:mt-6"
            >
              {props.introLinkText}
            </a>
          </div>
        </div>
      ) : null}
      {props.showIntro ? (
        <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] min-h-[auto] min-w-[auto]">
          <div className="absolute text-[13px] box-border caret-transparent h-full leading-[15.6px] outline-[3px] w-full overflow-scroll px-6 left-0 top-0 md:text-base md:leading-[19.2px]">
            <div className="relative text-[13px] bg-transparent box-border caret-transparent leading-[15.6px] outline-[3px] text-center py-[30px] md:text-base md:leading-[19.2px]">
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                  <div
                    aria-label="close modal"
                    className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
                  >
                    <i className="text-[13px] font-black box-border caret-transparent inline-block leading-[13px] outline-[3px] md:text-base md:leading-4"></i>
                  </div>
                  <h4 role={props.titleRole} className={props.titleClassName}>
                    {props.title}
                  </h4>
                  <div
                    role="region"
                    aria-label={props.regionAriaLabel}
                    className={props.regionClassName}
                  >
                    <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] z-0 overflow-hidden md:text-base md:leading-[19.2px]">
                      <div className="text-[13px] box-border caret-transparent flex flex-wrap h-full leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                        {props.products.map((product) => (
                          <div
                            key={product.href}
                            aria-label="product"
                            role={product.role}
                            className={product.productClassName}
                          >
                            <div className={product.imageWrapperClassName}>
                              <a
                                href={product.href}
                                className={product.linkClassName}
                              >
                                <img
                                  src={product.imageSrc}
                                  alt={product.imageAlt}
                                  className="box-border caret-transparent max-h-full max-w-full object-contain outline-[3px] align-bottom ml-auto"
                                />
                              </a>
                            </div>
                            <div className={product.contentClassName}>
                              <a
                                role="heading"
                                href={product.href}
                                aria-label={product.titleAriaLabel}
                                className={product.titleClassName}
                              >
                                {product.title}
                              </a>
                              <p className="text-neutral-400 text-[11px] box-border caret-transparent tracking-[0.22px] leading-[12.1px] outline-[3px] uppercase mt-[5px]">
                                {product.subtitle}
                              </p>
                              <button
                                type="button"
                                className="appearance-none text-[10px] items-center bg-transparent caret-transparent flex justify-center tracking-[0.72px] leading-[10px] min-w-[110px] outline-[3px] text-center uppercase w-fit border mt-3 p-2.5 rounded-[17px] border-black md:tracking-[0.2px] md:min-w-[100px] md:py-2"
                              >
                                <span className={product.addClassName}>
                                  Add
                                </span>
                                <span className={product.separatorClassName}>
                                   – 
                                </span>
                                <span className={product.priceClassName}>
                                  {product.price}
                                </span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px] relative bg-transparent text-center">
            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                <div
                  aria-label="close modal"
                  className="text-[13px] box-border caret-transparent hidden leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
                >
                  <i className="text-[13px] font-black box-border caret-transparent inline-block leading-[13px] outline-[3px] md:text-base md:leading-4"></i>
                </div>
                <h4 className={props.titleClassName}>{props.title}</h4>
                <div
                  role="region"
                  aria-label={props.regionAriaLabel}
                  className={props.regionClassName}
                >
                  <div className="static text-base box-content caret-black h-auto leading-[normal] outline-0 w-auto right-auto top-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md:h-6 md:leading-[19.2px] md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[60px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:right-6 md:-top-5">
                    <button
                      type="button"
                      aria-label="Go to last slide"
                      className="static text-[13.3333px] [align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal leading-[normal] outline-0 w-auto z-auto rounded-none left-auto top-auto md:absolute md:appearance-none md:items-center md:aspect-auto md:bg-transparent md:caret-transparent md:flex md:h-6 md:justify-center md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-6 md:z-[1] md:[mask-position:0%] md:bg-left-top md:p-0 md:scroll-m-0 md:scroll-p-[auto] md:rounded-[50%] md:left-0 md:top-2/4"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-48.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto outline-0 align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-6 md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-6 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </button>
                    <button
                      type="button"
                      aria-label="Next slide"
                      className="static text-[13.3333px] [align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal leading-[normal] outline-0 w-auto z-auto rounded-none right-auto top-auto md:absolute md:appearance-none md:items-center md:aspect-auto md:bg-transparent md:caret-transparent md:flex md:h-6 md:justify-center md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-6 md:z-[1] md:[mask-position:0%] md:bg-left-top md:p-0 md:scroll-m-0 md:scroll-p-[auto] md:rounded-[50%] md:right-0 md:top-2/4"
                    >
                      <img
                        src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-48.svg"
                        alt="Icon"
                        className="box-content caret-black h-auto outline-0 align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-6 md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-6 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </button>
                  </div>
                  <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] z-0 overflow-hidden md:text-base md:leading-[19.2px]">
                    <div
                      role="presentation"
                      className="text-[13px] box-border caret-transparent flex h-full leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]"
                    >
                      {props.products.map((product) => (
                        <div
                          key={product.href}
                          aria-label="product"
                          role={product.role}
                          className={product.productClassName}
                        >
                          <div className={product.imageWrapperClassName}>
                            <a
                              href={product.href}
                              className={product.linkClassName}
                            >
                              <img
                                src={product.imageSrc}
                                alt={product.imageAlt}
                                className="box-border caret-transparent max-h-full max-w-full object-contain outline-[3px] align-bottom ml-auto"
                              />
                            </a>
                          </div>
                          <div className={product.contentClassName}>
                            <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
                              <a
                                role="heading"
                                href={product.href}
                                aria-label={product.titleAriaLabel}
                                className={product.titleClassName}
                              >
                                {product.title}
                              </a>
                              <p className="text-neutral-400 text-[11px] box-border caret-transparent tracking-[0.22px] leading-[12.1px] outline-[3px] uppercase mt-[5px]">
                                {product.subtitle}
                              </p>
                            </div>
                            <button
                              type="button"
                              className="appearance-none text-[10px] items-center bg-transparent caret-transparent flex justify-center tracking-[0.72px] leading-[10px] min-w-[110px] outline-[3px] text-center uppercase w-fit border mt-3 p-2.5 rounded-[17px] border-black md:tracking-[0.2px] md:min-w-[100px] md:py-2"
                            >
                              <span className={product.addClassName}>Add</span>
                              <span className={product.separatorClassName}>
                                 – 
                              </span>
                              <span className={product.priceClassName}>
                                {product.price}
                              </span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
