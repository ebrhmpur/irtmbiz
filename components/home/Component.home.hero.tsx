const ComponentHomeHero = () => {
  return (
    <section className="relative w-full h-[380px] overflow-hidden bg-light-surface-container">
      <img
        src="/assets/aistudio/image_2_92fba9a2.png"
        alt="بندر کانتینری بازرگانی ایران و ترکمنستان"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-light-surface/80 via-light-surface/40 to-transparent" />
      <div className="absolute inset-0 max-w-6xl mx-auto px-gutter-lg h-full flex items-center justify-start">
        <div className="flex flex-col items-start gap-gutter-md max-w-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            بازرگانی ایران و ترکمنستان
          </h1>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-[8px] border border-light-on-surface text-light-on-surface bg-light-surface/70 font-label text-label-lg hover:bg-light-surface transition-colors duration-150 ease-out"
          >
            <span>اطلاعات بیشتر</span>
          </a>
        </div>
      </div>

      {/* Carousel Dots */}
      <div
        className="absolute bottom-gutter-md inset-x-0 flex items-center justify-center gap-gutter-sm"
        aria-hidden="true"
      >
        <span className="w-2 h-2 rounded-full bg-light-surface/70" />
        <span className="w-2 h-2 rounded-full bg-brand-green" />
        <span className="w-2 h-2 rounded-full bg-light-surface/70" />
      </div>
    </section>
  );
};

export default ComponentHomeHero;
