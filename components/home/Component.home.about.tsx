import { ABOUT_HIGHLIGHTS } from "@/lib/data/home.data";

const ComponentHomeAbout = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto px-gutter-lg pb-section">
      <div className="bg-brand-slate text-on-brand-slate rounded-lg p-gutter-xl md:p-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
        <div className="md:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-brand-slate">
            اولین شرکت تخصصی بازرگانی ایران و ترکمنستان
          </h2>
          <p className="font-body text-body-sm text-on-brand-slate">
            ما پلی هستیم میان رویاهای تجاری ایران و فرصت‌های طلایی ترکمنستان.
          </p>
          <p className="font-body text-body-sm text-on-brand-slate">
            IRTMBIZ مجموعه‌ای تخصصی و میدانی است که با تمام وجود برای آسان‌تر
            کردن تجارت بین ایران و ترکمنستان می‌کوشد. ما نه فقط صحبت می‌کنیم؛
            بلکه راه را باز می‌کنیم.
          </p>
          <p className="font-body text-body-sm text-on-brand-slate">
            با شناخت عمیق و واقعی از بازار ترکمنستان، منطقه آزاد اینچه‌برون،
            مسیرهای لجستیکی شمال کشور و پیچ‌وخم‌های گمرکی، در کنار تولیدکنندگان،
            تجار و سرمایه‌گذاران ایرانی می‌ایستیم تا:
          </p>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-brand-slate">
            {ABOUT_HIGHLIGHTS.map((highlight) => (
              <li key={highlight}>
                <span>• {highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <img
            src="/assets/aistudio/image_4_316ff0af.png"
            alt="پرچم ایران و ترکمنستان"
            className="w-full h-64 object-cover rounded-md shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default ComponentHomeAbout;
