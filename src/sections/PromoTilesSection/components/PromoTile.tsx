export type PromoTileProps = {
  containerVariant: string;
  imageSrc: string;
  imageVariant: string;
  href: string;
  title: string;
  ctaText: string;
  ariaLabel?: string;
};

export const PromoTile = (props: PromoTileProps) => {
  return (
    <div
      className={`relative text-white text-[13px] aspect-[0.700715_/_1] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] overflow-hidden rounded-xl md:text-base md:leading-[19.2px] ${props.containerVariant}`}
    >
      <picture className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
        <img
          src={props.imageSrc}
          sizes="100vw"
          alt=""
          className={`absolute text-[13px] box-border caret-transparent h-full leading-[15.6px] object-cover outline-[3px] align-baseline w-full inset-0 md:text-base md:leading-[19.2px] ${props.imageVariant}`}
        />
      </picture>
      <a
        href={props.href}
        role="presentation"
        className="absolute text-[13px] box-border caret-transparent block h-full leading-[15.6px] object-cover outline-[3px] underline w-full inset-0 md:text-base md:leading-[19.2px]"
      ></a>
      <div className="absolute text-[13px] box-border caret-transparent grid h-full leading-[15.6px] outline-[3px] pointer-events-none w-full p-[18px] left-0 top-0 md:text-base md:leading-[19.2px] md:px-[34px] md:py-[30px]">
        <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
          <p className="text-xl box-border caret-transparent tracking-[0.4px] leading-[21.2px] outline-[3px] md:text-[26px] md:tracking-[0.52px] md:leading-[27.56px]">
            {props.title}
          </p>
        </div>
        <div className="text-[13px] self-end box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] md:text-base md:leading-[19.2px]">
          <a
            href={props.href}
            aria-label={props.ariaLabel}
            className="relative text-black text-sm bg-white box-border caret-transparent inline-block tracking-[normal] leading-[14px] min-w-[103px] outline-[3px] pointer-events-auto text-center uppercase align-middle pt-[11px] pb-2.5 px-[17px] rounded-[25px] md:text-base md:tracking-[0.32px] md:leading-4 md:pt-[17.5px] md:pb-[16.5px] md:px-6"
          >
            {props.ctaText}
            <img
              src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-14.svg"
              alt="Icon"
              className="absolute text-sm box-border caret-transparent hidden h-[8.68px] tracking-[normal] leading-[14px] outline-[3px] align-baseline w-[10.36px] right-4 top-2/4 md:text-base md:tracking-[0.32px] md:leading-4"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
