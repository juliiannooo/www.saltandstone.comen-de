export const NavbarLogo = () => {
  return (
    <div
      role="heading"
      className="text-[0px] box-border caret-transparent leading-[0px] min-h-[auto] min-w-[auto] outline-[3px] py-6 md:py-0"
    >
      <a
        href="/"
        aria-label="Salt and Stone homepage"
        className="box-border caret-transparent outline-[3px] underline"
      >
        <img
          src="https://c.animaapp.com/mq9q9sy8MdZ5wH/assets/icon-8.svg"
          alt="Icon"
          className="box-border caret-transparent inline h-auto outline-[3px] align-baseline w-[156px] md:h-4 md:w-[142px]"
        />
      </a>
    </div>
  );
};
