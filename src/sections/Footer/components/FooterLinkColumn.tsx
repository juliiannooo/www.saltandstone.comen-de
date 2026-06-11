export type FooterLinkColumnItem = {
  text: string;
  href?: string;
  title: string;
  prefix?: string;
  suffix?: string;
};

export type FooterLinkColumnProps = {
  items: FooterLinkColumnItem[];
};

export const FooterLinkColumn = (props: FooterLinkColumnProps) => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] mt-6 md:text-base md:leading-[19.2px] md:mt-0">
      <ul className="text-sm box-border caret-transparent leading-7 list-none outline-[3px] pl-0">
        {props.items.map((item) => (
          <li
            className="box-border caret-transparent outline-[3px]"
            key={`${item.prefix ?? ""}${item.text}${item.href ?? ""}${item.suffix ?? ""}`}
          >
            {item.href ? (
              <a
                href={item.href}
                title={item.title}
                className="relative box-border caret-transparent outline-[3px] after:accent-auto after:bg-black after:box-border after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-px after:tracking-[normal] after:leading-7 after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-0 after:border-separate after:left-0 after:-bottom-0.5 after:font-oracle"
              >
                {item.text}
              </a>
            ) : (
              <>
                {item.prefix}
                <span className="box-border caret-transparent outline-[3px]">
                  {item.text}
                </span>
                {item.suffix}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
