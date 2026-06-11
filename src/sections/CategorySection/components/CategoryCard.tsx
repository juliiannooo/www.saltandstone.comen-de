export type CategoryCardProps = {
  groupLabel: string;
  imageUrl: string;
  imageClassName: string;
  title: string;
  href: string;
  shopNowAriaLabel: string;
};

export const CategoryCard = (props: CategoryCardProps) => {
  return (
    <div
      role="group"
      aria-label={props.groupLabel}
      className="relative text-[13px] box-border caret-transparent shrink-0 h-full leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-[262.5px] mr-4 md:text-base md:leading-[19.2px] md:w-64 md:mr-8"
    >
      <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <div className="relative text-[13px] aspect-[0.693333_/_1] bg-neutral-100 box-border caret-transparent leading-[15.6px] outline-[3px] overflow-hidden rounded-lg md:text-base md:leading-[19.2px] md:rounded-2xl">
          <picture className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
            <img
              src={props.imageUrl}
              sizes="100vw"
              alt=""
              className={`absolute text-[13px] aspect-[auto_2000_/_2889] box-border caret-transparent h-full leading-[15.6px] object-cover outline-[3px] align-baseline w-full inset-0 md:text-base md:leading-[19.2px] ${props.imageClassName}`}
            />
          </picture>
          <h3 className="absolute text-white text-[17px] box-border caret-transparent leading-[17px] outline-[3px] w-full z-[1] p-4 top-0 md:text-2xl md:leading-6 md:p-6">
            {props.title}
          </h3>
          <a
            href={props.href}
            role="presentation"
            className="absolute text-[13px] box-border caret-transparent block h-full leading-[15.6px] object-cover outline-[3px] underline w-full inset-0 md:text-base md:leading-[19.2px]"
          ></a>
          <a
            href={props.href}
            aria-label={props.shopNowAriaLabel}
            className="absolute text-xs bg-white box-border caret-transparent flex leading-3 min-w-[84px] outline-[3px] text-center uppercase align-middle pt-[9px] pb-[7px] px-4 rounded-3xl left-4 bottom-4 md:left-6 md:bottom-6"
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
};
