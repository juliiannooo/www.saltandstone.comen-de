import { ProductCard } from "@/components/ProductCard";

export const ProductCarousel = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] list-none outline-[3px] z-[1] overflow-hidden -mx-4 pb-0 md:text-base md:leading-[19.2px] md:-mx-8 md:pb-[55px]">
          <div className="relative text-[13px] caret-transparent flex h-full leading-[15.6px] outline-[3px] w-full z-[1] mx-auto md:text-base md:leading-[19.2px]">
            <ProductCard
              groupLabel="1 / 11"
              productHref="/products/natural-deodorant?variant=42738010095866"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/59.png"
              productId="42738010095866"
              title="Deodorant"
              subtitle="Santal & Vetiver"
              statusText="Sold Out"
              price="$20"
              detailHref="/products/natural-deodorant"
              detailAriaLabel="DeodorantSantal & Vetiver"
              promoText="Extra Strength"
              promoClassName="text-neutral-400 text-[8px] tracking-[0.7px] leading-[8px] left-2 bottom-2 md:leading-3 md:left-2.5 md:bottom-2.5"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="2 / 11"
              productHref="/products/body-mist-discovery-set"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/70.png"
              productId="46450715459834"
              title="Body Mist Discovery Set"
              statusText="Sold Out"
              price="$40"
              detailHref="/products/body-mist-discovery-set"
              detailAriaLabel="Body Mist Discovery Set"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="3 / 11"
              productHref="/products/body-wash?variant=39446676111409"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/65.png"
              productId="39446676111409"
              title="Body Wash"
              subtitle="Bergamot & Hinoki"
              statusText="Sold Out"
              price="$36"
              detailHref="/products/body-wash"
              detailAriaLabel="Body WashBergamot & Hinoki"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="4 / 11"
              productHref="/products/body-mist?variant=47074988196090"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/55.png"
              productId="47074988196090"
              title="Body Mist"
              subtitle="Saffron & Cedar"
              statusText="Sold Out"
              price="$45"
              detailHref="/products/body-mist"
              detailAriaLabel="Body MistSaffron & Cedar"
              badgeText="Back in stock"
            />
            <ProductCard
              groupLabel="5 / 11"
              productHref="/products/body-wash-discovery-set"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/61.png"
              productId="47410218500346"
              title="Body Wash Discovery Set"
              statusText="Sold Out"
              price="$44"
              detailHref="/products/body-wash-discovery-set"
              detailAriaLabel="Body Wash Discovery Set"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="6 / 11"
              productHref="/products/mini-deodorant-discovery-set"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/60.png"
              productId="48316554936570"
              title="Mini Deodorant Discovery Set"
              statusText="Sold Out"
              price="$40"
              detailHref="/products/mini-deodorant-discovery-set"
              detailAriaLabel="Mini Deodorant Discovery Set"
              promoText="Extra Strength"
              promoClassName="text-neutral-400 text-[8px] tracking-[0.7px] leading-[8px] left-2 bottom-2 md:text-xs md:leading-3 md:left-2.5 md:bottom-2.5"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="7 / 11"
              productHref="/products/best-sellers-set?variant=46544599646458"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/127.png"
              productId="46544599646458"
              title="Best Sellers Set"
              subtitle="Santal & Vetiver"
              statusText="Sold Out"
              price="$90"
              originalPrice="$101"
              detailHref="/products/best-sellers-set"
              detailAriaLabel="Best Sellers SetSantal & Vetiver"
              promoText="Save $11"
              promoClassName="text-[9px] bg-white tracking-[0.48px] leading-[9px] pl-[5px] pr-1 pt-1 pb-0.5 rounded-sm right-2 top-2 md:leading-[13.2px] md:pl-1 md:right-2.5 md:top-2.5"
              badgeText="New"
            />
            <ProductCard
              groupLabel="8 / 11"
              productHref="/products/natural-deodorant?variant=46713340854522"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/73.png"
              productId="46713340854522"
              title="Deodorant"
              subtitle="Saffron & Cedar"
              statusText="Sold Out"
              price="$20"
              detailHref="/products/natural-deodorant"
              detailAriaLabel="DeodorantSaffron & Cedar"
              promoText="Extra Strength"
              promoClassName="text-neutral-400 text-[8px] tracking-[0.7px] leading-[8px] left-2 bottom-2 md:leading-3 md:left-2.5 md:bottom-2.5"
              badgeText="Best Seller"
            />
            <ProductCard
              groupLabel="9 / 11"
              productHref="/products/deluxe-body-duo?variant=46747219951866"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/209.png"
              productId="46747219951866"
              title="Deluxe Body Duo"
              subtitle="Bergamot & Hinoki"
              statusText="Sold Out"
              price="$77"
              originalPrice="$85"
              detailHref="/products/deluxe-body-duo"
              detailAriaLabel="Deluxe Body DuoBergamot & Hinoki"
              promoText="Save $8"
              promoClassName="text-[9px] bg-white tracking-[0.48px] leading-[9px] pl-[5px] pr-1 pt-1 pb-0.5 rounded-sm right-2 top-2 md:leading-[13.2px] md:pl-1 md:right-2.5 md:top-2.5"
              badgeText="Top Rated"
            />
            <ProductCard
              groupLabel="10 / 11"
              productHref="/products/body-mist?variant=45052090843386"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/123.png"
              productId="45052090843386"
              title="Body Mist"
              subtitle="Santal & Vetiver"
              statusText="Sold Out"
              price="$45"
              detailHref="/products/body-mist"
              detailAriaLabel="Body MistSantal & Vetiver"
            />
            <ProductCard
              groupLabel="11 / 11"
              productHref="/products/the-minis-collection"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/130.png"
              productId="48316704784634"
              title="The Minis Collection"
              statusText="Sold Out"
              price="$104"
              originalPrice="$124"
              detailHref="/products/the-minis-collection"
              detailAriaLabel="The Minis Collection"
              promoText="Save $20"
              promoClassName="absolute text-[9px] bg-white box-border caret-transparent tracking-[0.48px] leading-[9px] outline-[3px] uppercase z-[1] pl-[5px] pr-1 pt-1 pb-0.5 rounded-sm right-2 top-2 md:text-xs md:leading-[13.2px] md:pl-1 md:right-2.5 md:top-2.5"
            />
          </div>
          <div className="absolute text-[13px] bg-black/10 box-border caret-transparent hidden h-4 leading-[15.6px] max-w-[420px] outline-[3px] transform-none w-[98%] z-50 left-2/4 bottom-0 md:text-base md:block md:leading-[19.2px] md:translate-x-[-50.0%] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-black before:block before:text-[13px] before:not-italic before:normal-nums before:font-normal before:h-[7px] before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-none before:outline-[3px] before:pointer-events-auto before:absolute before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:w-full before:border-separate before:left-0 before:top-0 before:font-oracle before:md:text-base before:md:leading-[19.2px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-[7px] after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:z-[-1] after:border-separate after:left-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-[19.2px]">
            <div className="relative text-[13px] bg-black box-border caret-transparent h-full leading-[15.6px] outline-[3px] w-[85px] left-0 top-0 md:text-base md:leading-[19.2px] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-black before:block before:text-[13px] before:not-italic before:normal-nums before:font-normal before:h-[7px] before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-none before:outline-[3px] before:pointer-events-auto before:absolute before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:w-[calc(100%_+_4px)] before:border-separate before:-left-0.5 before:top-0 before:font-oracle before:md:text-base before:md:leading-[19.2px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-[7px] after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-[calc(100%_+_4px)] after:border-separate after:-left-0.5 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-[19.2px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
