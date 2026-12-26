import { NEWS_ITEMS } from "@/lib/data/home.data";

const ComponentHomeNews = () => {
  return (
    <section id="news" className="max-w-6xl mx-auto px-gutter-lg pb-section">
      <div
        id="articles"
        className="flex items-center justify-center gap-gutter-md mb-10"
      >
        <span className="w-8 h-1 rounded-full bg-brand-green" />
        <h2 className="font-headline text-headline-lg text-light-on-surface text-center">
          اخبار و مقالات
        </h2>
        <span className="w-8 h-1 rounded-full bg-brand-green" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {NEWS_ITEMS.map((item) => (
          <article
            key={item.id}
            className="bg-light-surface-container-low rounded-md overflow-hidden flex flex-col h-full"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-40 object-cover"
            />
            <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1">
              <h3
                className={`font-title text-title-md text-light-on-surface${
                  item.balanceTitle ? " text-balance" : ""
                }`}
              >
                {item.title}
              </h3>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {item.date}
              </p>
            </div>
            <footer className="px-gutter-md pb-gutter-md">
              <a
                href={item.href}
                className="font-label text-label-sm text-light-on-surface-variant hover:text-brand-green transition-colors duration-150 ease-out"
              >
                <span>ادامه مطلب »</span>
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ComponentHomeNews;
