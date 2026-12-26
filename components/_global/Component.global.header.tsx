"use client";

import { useState } from "react";
import { HEADER_NAV_ITEMS } from "@/lib/data/home.data";
import { useToast } from "@/lib/client/states/client.state.toast";

const IranFlag = () => (
  <svg
    className="w-4 h-3 rounded-sm shrink-0"
    viewBox="0 0 18 12"
    aria-hidden="true"
  >
    <rect width="18" height="4" y="0" fill="#239F40" />
    <rect width="18" height="4" y="4" fill="#FFFFFF" />
    <rect width="18" height="4" y="8" fill="#DA0000" />
  </svg>
);

const ComponentGlobalHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { showToast } = useToast();

  const handleConsultationClick = () => {
    showToast(
      "درخواست مشاوره و سفارش شما ثبت شد. کارشناسان ما به‌زودی تماس می‌گیرند.",
      "success"
    );
  };

  return (
    <header className="w-full bg-light-surface border-b border-light-outline-variant relative z-30">
      <div className="max-w-6xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo (RTL Start / Right) */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a href="#" className="flex items-center gap-gutter-sm shrink-0">
            <img
              src="/assets/aistudio/image_1_7dee601f.png"
              alt="لوگوی بازرگانی ایران و ترکمنستان"
              className="w-11 h-11 rounded-full object-cover"
            />
          </a>
        </div>

        {/* Center Navigation Links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          {HEADER_NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.active
                  ? "font-label text-label-lg text-brand-green whitespace-nowrap"
                  : "font-body text-body-sm text-light-on-surface-variant hover:text-brand-green transition-colors duration-150 ease-out whitespace-nowrap"
              }
            >
              {item.label}
            </a>
          ))}
          <a
            href="#lang"
            className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant hover:text-brand-green transition-colors duration-150 ease-out whitespace-nowrap"
          >
            <span>فارسی</span>
            <IranFlag />
          </a>
        </nav>

        {/* Left CTA Button (RTL End / Left) */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleConsultationClick}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-[8px] bg-brand-green text-on-brand-green font-label text-label-lg hover:bg-brand-green-dark transition-colors duration-150 ease-out cursor-pointer shrink-0"
          >
            <span>مشاوره و سفارش</span>
            <svg
              className="w-[18px] h-[18px] shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="باز کردن منو"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {HEADER_NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={
                item.active
                  ? "font-label text-label-lg text-brand-green py-gutter-xs"
                  : "font-body text-body-md text-light-on-surface-variant hover:text-brand-green py-gutter-xs"
              }
            >
              {item.label}
            </a>
          ))}
          <a
            href="#lang"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant hover:text-brand-green py-gutter-xs"
          >
            <span>فارسی</span>
            <IranFlag />
          </a>
        </nav>
      )}
    </header>
  );
};

export default ComponentGlobalHeader;
