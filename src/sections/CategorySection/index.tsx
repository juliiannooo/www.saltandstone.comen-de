import { CategoryCarousel } from "@/sections/CategorySection/components/CategoryCarousel";

export const CategorySection = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] mt-[65px] mb-0 md:text-base md:leading-[19.2px] md:mt-[110px] md:mb-[65px]">
      <section className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <div className="text-[13px] items-end box-border caret-transparent flex justify-between leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
                <h2 className="text-xl box-border caret-transparent leading-5 outline-[3px] md:text-[32px] md:leading-8">
                  Shop by Category
                </h2>
              </div>
              <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
                <a
                  href="/collections/all"
                  aria-label="shop all collections"
                  className="text-xs box-border caret-transparent tracking-[0.7px] leading-[14.4px] outline-[3px] underline uppercase"
                >
                  Shop All
                </a>
              </div>
            </div>
            <CategoryCarousel />
          </div>
        </div>
      </section>
    </div>
  );
};
