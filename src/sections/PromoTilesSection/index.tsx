import { PromoTile } from "@/sections/PromoTilesSection/components/PromoTile";

export const PromoTilesSection = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] mt-[50px] md:text-base md:leading-[19.2px] md:mt-[100px]">
      <section className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
          <div className="text-[13px] box-border caret-transparent gap-x-4 grid grid-cols-none leading-[15.6px] outline-[3px] gap-y-4 md:text-base md:gap-x-8 md:grid-cols-[repeat(2,1fr)] md:leading-[19.2px] md:gap-y-8">
            <PromoTile
              containerVariant="md:aspect-[1.33598_/_1]"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/89.jpg"
              imageVariant="aspect-[auto_2000_/_1497] object-[70.312%_66.113%]"
              href="/collections/discovery-sets"
              title="Explore Discovery Sets"
              ctaText="Shop Now"
              ariaLabel="shop now - Explore Discovery Sets"
            />
            <PromoTile
              containerVariant="md:aspect-[1.33333_/_1]"
              imageSrc="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/109.jpg"
              imageVariant="aspect-[auto_2000_/_1500] object-[50%_49.121%]"
              href="/pages/byscent-quiz"
              title="Find Your Signature Scent"
              ctaText="Take the quiz"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
