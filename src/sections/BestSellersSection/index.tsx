import { ProductCarousel } from "@/sections/BestSellersSection/components/ProductCarousel";

export const BestSellersSection = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <section className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] items-end box-border caret-transparent flex flex-wrap justify-between leading-[15.6px] outline-[3px] mb-5 md:text-base md:leading-[19.2px] md:mb-10">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-[calc(100%_-_60px)] md:text-base md:leading-[19.2px] md:w-[calc(100%_-_80px)]">
            <h2
              role="heading"
              className="text-xl box-border caret-transparent leading-[14px] outline-[3px] md:text-[32px] md:leading-[22.4px]"
            >
              Best Sellers
            </h2>
          </div>
          <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
            <a
              href="/collections/all"
              aria-label="shop all collections"
              className="text-xs box-border caret-transparent tracking-[0.7px] leading-[14.4px] outline-[3px] underline uppercase"
            >
              Shop All
            </a>
          </div>
        </div>
        <ProductCarousel />
      </section>
    </div>
  );
};
