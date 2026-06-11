import { NewsletterSignup } from "@/sections/Footer/components/NewsletterSignup";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";
import { FooterBottom } from "@/sections/Footer/components/FooterBottom";

export const Footer = () => {
  return (
    <div className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] md:text-base md:leading-[19.2px]">
      <footer
        role="contentinfo"
        className="text-[13px] box-border caret-transparent leading-[15.6px] outline-[3px] pt-6 pb-8 md:text-base md:leading-[19.2px] md:pt-8"
      >
        <div className="text-[13px] box-border caret-transparent flex flex-col flex-nowrap leading-[15.6px] outline-[3px] md:text-base md:flex-row md:flex-wrap md:leading-[19.2px]">
          <NewsletterSignup />
          <FooterLinks />
        </div>
        <FooterBottom />
      </footer>
    </div>
  );
};
