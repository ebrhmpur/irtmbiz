export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface FeatureItem {
  id: "consulting" | "comparison" | "purchase";
  title: string;
  description: string;
  balanceDescription?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  href: string;
  balanceTitle?: boolean;
}

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: "خانه", href: "#", active: true },
  { label: "درباره ما", href: "#about" },
  { label: "محصولات صادراتی", href: "#exports" },
  { label: "محصولات وارداتی", href: "#imports" },
  { label: "خدمات", href: "#services" },
  { label: "مقالات", href: "#articles" },
  { label: "اخبار", href: "#news" },
];

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "consulting",
    title: "مشاوره تخصصی",
    description:
      "ارائه مشاوره تخصصی، کاملا بی طرفانه و رایگان توسط کارشناسان",
  },
  {
    id: "comparison",
    title: "مقایسه قیمت و شرایط محصولات",
    description: "مقایسه قیمت، خدمات و پوشش ها برای انتخاب بهترین خدمات",
    balanceDescription: true,
  },
  {
    id: "purchase",
    title: "خرید سریع و آسان",
    description: "دریافت مشاوره، استعلام و پرداخت سریع و آسان",
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  "بهترین فرصت‌های تجاری را شکار کنند.",
  "به خریداران و تأمین‌کنندگان واقعی وصل شوند.",
  "با اطمینان و کمترین ریسک، کالا را صادر یا وارد کنند.",
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "kids-expo",
    title: "نمایشگاه کودک ترکمنستان",
    date: "شهریور ۶, ۱۴۰۵",
    image: "/assets/aistudio/image_5_61e8457d.png",
    alt: "نمایشگاه کودک ترکمنستان",
    href: "#news",
  },
  {
    id: "oil-gas-expo",
    title: "نمایشگاه بین المللی نفت و گاز عشق آباد ترکمنستان ۲۰۲۶",
    date: "مهر ۴, ۱۴۰۵",
    image: "/assets/aistudio/image_6_6ada4ecb.png",
    alt: "نمایشگاه بین المللی نفت و گاز عشق آباد ترکمنستان ۲۰۲۶",
    href: "#news",
  },
  {
    id: "investment-forum",
    title: "همایش سرمایه گذاری ترکمنستان ۲۰۲۶",
    date: "مهر ۴, ۱۴۰۵",
    image: "/assets/aistudio/image_investment_forum.png",
    alt: "همایش سرمایه گذاری ترکمنستان ۲۰۲۶",
    href: "#news",
    balanceTitle: true,
  },
  {
    id: "health-expo",
    title: "نمایشگاه بین المللی سلامت و درمان ترکمنستان",
    date: "مهر ۴, ۱۴۰۵",
    image: "/assets/aistudio/image_7_cae0c272.png",
    alt: "نمایشگاه بین المللی سلامت و درمان ترکمنستان",
    href: "#news",
  },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "خانه", href: "#" },
  { label: "درباره ما", href: "#about" },
  { label: "تماس با ما", href: "#contact" },
  { label: "مقالات", href: "#articles" },
  { label: "اخبار", href: "#news" },
];
