import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "@/lib/client/providers/Component.sw.register";
import ClientProviderReactQuery from "@/lib/client/providers/Client.provider.react.query";
import ClientProviderToatsNotification from "@/lib/client/providers/Client.provider.toats.notification";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "بازرگانی ایران و ترکمنستان | IRTMBIZ",
    template: "%s | IRTMBIZ",
  },
  description:
    "اولین شرکت تخصصی بازرگانی ایران و ترکمنستان - ارائه مشاوره تخصصی، خدمات گمرکی، صادرات و واردات در منطقه آزاد اینچه برون",
  applicationName: "IRTMBIZ",
  icons: ["/assets/aistudio/image_1_7dee601f.png"],
  openGraph: {
    title: "بازرگانی ایران و ترکمنستان | IRTMBIZ",
    description:
      "ما پلی هستیم میان رویاهای تجاری ایران و فرصت‌های طلایی ترکمنستان.",
    type: "website",
    locale: "fa_IR",
  },
  appleWebApp: {
    title: "IRTMBIZ",
    capable: true,
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
        <ServiceWorkerRegister />
        <ClientProviderToatsNotification />
        <ClientProviderReactQuery>{children}</ClientProviderReactQuery>
      </body>
    </html>
  );
}
