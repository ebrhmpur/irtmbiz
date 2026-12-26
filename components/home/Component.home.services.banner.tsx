const ComponentHomeServicesBanner = () => {
  return (
    <section
      id="exports"
      className="max-w-6xl mx-auto px-gutter-lg pb-section pt-gutter-lg"
    >
      <div className="relative bg-brand-green text-on-brand-green rounded-lg px-gutter-xl py-12 flex flex-col md:flex-row items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <h2 className="font-headline text-headline-md text-on-brand-green">
            خدمات نوین ما
          </h2>
          <p className="font-body text-body-md text-on-brand-green">
            خدمات ما همواره در مسیر پیشرفت و موفقیت گام برمیدارد و در خدمت
            مشتریان خود است.
          </p>
        </div>
        <div
          id="imports"
          className="w-64 h-48 rounded-lg bg-brand-sky shadow-[0_8px_24px_rgba(0,0,0,0.12)] overflow-hidden md:-mt-20 md:-mb-4 shrink-0"
        >
          <img
            src="/assets/aistudio/image_3_fd596756.png"
            alt="خدمات گمرکی و ترخیص کالا"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ComponentHomeServicesBanner;
