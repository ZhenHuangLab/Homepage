const DevelopedBy = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="mb-8 font-mono text-neutral-11 text-xs text-center">
      <span>
        &copy; {currentYear} · Built with{" "}
        <a
          href="https://astro.build/"
          className="inline-block transition duration-300 hover:-translate-y-px outline-none hover:text-primary-10 focus-visible:text-primary-10"
          target="_blank"
        >
          {" "}
          Astro
        </a>
        &nbsp;&&nbsp;
        <a
          href="https://astro.build/themes/details/astrolinkt/"
          className="inline-block transition duration-300 hover:-translate-y-px outline-none hover:text-primary-10 focus-visible:text-primary-10"
          target="_blank"
        >
          {" "}
          astrolinkt
        </a>
        &nbsp;·
        Modified by{" "}
        <a
          href="https://github.com/ZhenHuangLab"
          className="inline-block transition duration-300 hover:-translate-y-px outline-none hover:text-primary-10 focus-visible:text-primary-10"
          target="_blank"
        >
          {" "}
          Zhen Huang
        </a>
      </span>
    </div>
  );
};

export default DevelopedBy;
