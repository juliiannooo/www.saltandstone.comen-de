import { CategoryCard } from "@/sections/CategorySection/components/CategoryCard";

export const CategoryCarousel = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] -mr-4 mt-5 md:text-base md:leading-[19.2px] md:-mr-8 md:mt-10">
      <div className="relative text-[13px] box-border caret-transparent leading-[15.6px] list-none outline-[3px] z-[1] overflow-hidden mx-auto pb-[77px] md:text-base md:leading-[19.2px]">
        <div className="relative text-[13px] caret-transparent flex h-full leading-[15.6px] outline-[3px] w-full z-[1] mx-auto md:text-base md:leading-[19.2px]">
          <CategoryCard
            groupLabel="1 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/147.jpg"
            imageClassName="object-[34.082%_52.93%]"
            title="Deodorant"
            href="/collections/deodorants"
            shopNowAriaLabel="Shop Now - Deodorant"
          />
          <CategoryCard
            groupLabel="2 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/169.jpg"
            imageClassName="object-[49.121%_95.605%]"
            title="Body Wash"
            href="/collections/body-wash"
            shopNowAriaLabel="Shop Now - Body Wash"
          />
          <CategoryCard
            groupLabel="3 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/173.jpg"
            imageClassName="object-[49.121%_49.121%]"
            title="Body Mist"
            href="/collections/body-mist"
            shopNowAriaLabel="Shop Now - Body Mist"
          />
          <CategoryCard
            groupLabel="4 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/184.jpg"
            imageClassName="object-[50%_98.633%]"
            title="Body Cream"
            href="/collections/body-cream"
            shopNowAriaLabel="Shop Now - Body Cream"
          />
          <CategoryCard
            groupLabel="5 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/205.jpg"
            imageClassName="object-[50%_94.824%]"
            title="Body Lotion"
            href="/collections/body-lotion"
            shopNowAriaLabel="Shop Now - Body Lotion"
          />
          <CategoryCard
            groupLabel="6 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/196.jpg"
            imageClassName="object-[49.414%_92.09%]"
            title="Hand Cream"
            href="/collections/hand-cream"
            shopNowAriaLabel="Shop Now - Hand Cream"
          />
          <CategoryCard
            groupLabel="7 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/214.jpg"
            imageClassName="object-[45.508%_41.406%]"
            title="Candles"
            href="/collections/candles"
            shopNowAriaLabel="Shop Now - Candles"
          />
          <CategoryCard
            groupLabel="8 / 8"
            imageUrl="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/220.jpg"
            imageClassName="object-[49.121%_50%]"
            title="Body Oil"
            href="/collections/body-oil"
            shopNowAriaLabel="Shop Now - Body Oil"
          />
        </div>
        <div className="absolute text-[13px] bg-black/10 box-border caret-transparent hidden h-4 leading-[15.6px] max-w-[420px] outline-[3px] transform-none w-[98%] z-50 left-2/4 bottom-0 md:text-base md:block md:leading-[19.2px] md:translate-x-[-50.0%] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-black before:block before:text-[13px] before:not-italic before:normal-nums before:font-normal before:h-[7px] before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-none before:outline-[3px] before:pointer-events-auto before:absolute before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:w-full before:border-separate before:left-0 before:top-0 before:font-oracle before:md:text-base before:md:leading-[19.2px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-[7px] after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-full after:z-[-1] after:border-separate after:left-0 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-[19.2px]">
          <div className="relative text-[13px] bg-black box-border caret-transparent h-full leading-[15.6px] outline-[3px] w-[85px] left-0 top-0 md:text-base md:leading-[19.2px] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-black before:block before:text-[13px] before:not-italic before:normal-nums before:font-normal before:h-[7px] before:tracking-[normal] before:leading-[15.6px] before:list-outside before:list-none before:outline-[3px] before:pointer-events-auto before:absolute before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:w-[calc(100%_+_4px)] before:border-separate before:-left-0.5 before:top-0 before:font-oracle before:md:text-base before:md:leading-[19.2px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-black after:block after:text-[13px] after:not-italic after:normal-nums after:font-normal after:h-[7px] after:tracking-[normal] after:leading-[15.6px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-[calc(100%_+_4px)] after:border-separate after:-left-0.5 after:bottom-0 after:font-oracle after:md:text-base after:md:leading-[19.2px]"></div>
        </div>
      </div>
    </div>
  );
};
