import { FooterLinkColumn } from "@/sections/Footer/components/FooterLinkColumn";

export const FooterLinks = () => {
  return (
    <div className="text-[13px] box-border caret-transparent block justify-normal leading-[15.6px] min-h-[auto] min-w-[auto] outline-[3px] w-auto mt-6 px-0 md:text-base md:flex md:justify-end md:leading-[19.2px] md:w-[calc(66.6667%_+_21.3333px)] md:mt-0 md:pl-24 md:pr-[25.6px]">
      <div className="text-[13px] box-border caret-transparent gap-x-[normal] flex flex-col flex-nowrap justify-normal leading-[15.6px] min-h-0 min-w-0 outline-[3px] gap-y-[normal] w-auto md:text-base md:gap-x-5 md:flex-row md:flex-wrap md:justify-between md:leading-[19.2px] md:min-h-[auto] md:min-w-[auto] md:gap-y-5 md:w-full">
        <FooterLinkColumn
          items={[
            { text: "Gift Card", href: "/products/gift-card", title: "" },
            { text: "Subscribe", href: "/collections/subscription", title: "" },
            { text: "Become a Member", href: "/pages/membership", title: "" },
            {
              text: "Refer a Friend",
              href: "/pages/refer-a-friend",
              title: "",
            },
            { text: "Take the Scent Quiz", href: "/pages/quiz", title: "" },
            { text: "Find a Store", href: "/pages/stockists", title: "" },
          ]}
        />
        <FooterLinkColumn
          items={[
            {
              text: "Help Center",
              href: "https://saltandstone.customerdesk.io/#rp-customer-widget-home",
              title: "",
            },
            {
              text: "FAQs",
              href: "/pages/faqs",
              title: "",
            },
            {
              text: "Returns",
              href: "https://returns.saltandstone.com/",
              title: "",
            },
            {
              text: "Contact",
              href: "/pages/contact",
              title: "",
            },
          ]}
        />
        <FooterLinkColumn
          items={[
            {
              prefix: "Shipping: ",
              text: "United States",
              title: "United States",
            },
            { prefix: "Language: ", text: "English", title: "English" },
          ]}
        />
      </div>
    </div>
  );
};
