import { FOOTER_QUICK_LINKS } from "@/lib/data/home.data";

const ComponentGlobalFooter = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-brand-green text-on-brand-green pt-12"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl items-start">
        {/* Column 1: Brand Emblem */}
        <div className="flex flex-col items-center sm:items-start gap-gutter-sm">
          <img
            src="/assets/aistudio/image_1_7dee601f.png"
            alt="IRTMBIZ"
            className="w-24 h-24 rounded-full object-cover border-2 border-on-brand-green"
          />
          <div className="text-center sm:text-right">
            <p className="font-title text-title-md text-on-brand-green">
              IR.TM.BIZ
            </p>
            <p className="font-label text-label-sm text-on-brand-green">
              IRAN TURKMENISTAN BUSINESS
            </p>
          </div>
        </div>

        {/* Column 2: Company Info */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-brand-green">
            شرکت توسعه پایدار سلیم
          </h3>
          <p className="font-body text-body-sm text-on-brand-green">
            منطقه آزاد اینچه برون
          </p>
          <p className="font-body text-body-sm text-on-brand-green">
            ما پلی هستیم میان رویاهای تجاری ایران و فرصت‌های طلایی ترکمنستان.
          </p>
        </div>

        {/* Column 3: Quick Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-brand-green">
            دسترسی سریع
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-brand-green">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:underline">
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Trust Badges */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-brand-green">
            تاییدیه‌ها
          </h3>
          <div className="flex items-center gap-gutter-sm">
            <div className="w-24 h-24 bg-light-surface text-light-on-surface rounded-[8px] p-gutter-xs flex flex-col items-center justify-center text-center gap-gutter-xs">
              <svg
                className="w-7 h-7 text-brand-green"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l7 3v5c0 4.8-3 8.9-7 10-4-1.1-7-5.2-7-10V6l7-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <span className="font-label text-label-sm text-light-on-surface">
                نماد اعتماد
              </span>
            </div>
            <div className="w-24 h-24 bg-light-surface text-light-on-surface rounded-[8px] p-gutter-xs flex flex-col items-center justify-center text-center gap-gutter-xs">
              <svg
                className="w-7 h-7 text-brand-green"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="9" r="5.5" />
                <path d="M12 6.5l.8 1.6 1.8.25-1.3 1.25.3 1.8-1.6-.85-1.6.85.3-1.8-1.3-1.25 1.8-.25L12 6.5z" />
                <path d="M8.5 13.8L7.5 21l4.5-2.2L16.5 21l-1-7.2" />
              </svg>
              <span className="font-label text-label-sm text-light-on-surface">
                samandehi.ir
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full bg-brand-green-dark text-on-brand-green-dark py-gutter-md px-gutter-lg text-center">
        <p className="font-body text-body-sm text-on-brand-green-dark">
          تمامی حقوق این وبسایت متعلق به irtmbiz.com میباشد
        </p>
      </div>
    </footer>
  );
};

export default ComponentGlobalFooter;
