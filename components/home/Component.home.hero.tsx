"use client";

import { useEffect, useRef } from "react";

const NATURAL_ASPECT = 1376 / 768;
// Center of the prominent white semi-truck cab and trailer in image_2_92fba9a2.png
const TRUCK_TARGET_X = 0.491;
const TRUCK_TARGET_Y = 0.718;
const MAX_SCALE = 3.0;
const MOBILE_MAX_SCALE = 2.6;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const ComponentHomeHero = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    if (!section || !image) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let metrics = {
      heroEnd: 444,
      maxScale: MAX_SCALE,
      txTarget: 0,
      tyTarget: 0,
    };

    const computeMetrics = () => {
      const cw = section.clientWidth;
      const ch = section.clientHeight;
      if (!cw || !ch) return;

      const heroEnd = Math.max(1, section.offsetTop + ch);
      const containerAspect = cw / ch;

      let drawnW = cw;
      let drawnH = ch;
      if (containerAspect > NATURAL_ASPECT) {
        drawnW = cw;
        drawnH = cw / NATURAL_ASPECT;
      } else {
        drawnH = ch;
        drawnW = ch * NATURAL_ASPECT;
      }

      const offsetX = (cw - drawnW) / 2;
      const offsetY = (ch - drawnH) / 2;

      const targetX = offsetX + TRUCK_TARGET_X * drawnW;
      const targetY = offsetY + TRUCK_TARGET_Y * drawnH;

      const maxScale = cw >= 768 ? MAX_SCALE : MOBILE_MAX_SCALE;
      // Place zoomed truck slightly left of center on desktop so the RTL headline stays clear
      const destX = cw >= 768 ? cw * 0.4 : cw * 0.5;
      const destY = ch * 0.52;

      const minTx = cw - maxScale * (offsetX + drawnW);
      const maxTx = -maxScale * offsetX;
      const minTy = ch - maxScale * (offsetY + drawnH);
      const maxTy = -maxScale * offsetY;

      metrics = {
        heroEnd,
        maxScale,
        txTarget: clamp(destX - maxScale * targetX, minTx, maxTx),
        tyTarget: clamp(destY - maxScale * targetY, minTy, maxTy),
      };
    };

    const applyTransform = () => {
      rafId = 0;
      const rawProgress = clamp(window.scrollY / metrics.heroEnd, 0, 1);
      // Blend linear response with ease-out for crisp direct scroll feel
      const easedOut = 1 - Math.pow(1 - rawProgress, 2.2);
      const t = rawProgress * 0.35 + easedOut * 0.65;

      const scale = 1 + (metrics.maxScale - 1) * t;
      const tx = metrics.txTarget * t;
      const ty = metrics.tyTarget * t;

      image.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

      if (contentRef.current) {
        const yShift = -14 * t;
        const opacity = 1 - 0.25 * rawProgress;
        contentRef.current.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0)`;
        contentRef.current.style.opacity = opacity.toFixed(3);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    computeMetrics();
    applyTransform();

    const handleResize = () => {
      computeMetrics();
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(section);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[380px] overflow-hidden bg-light-surface-container"
    >
      <img
        ref={imageRef}
        src="/assets/aistudio/image_2_92fba9a2.png"
        alt="بندر کانتینری بازرگانی ایران و ترکمنستان"
        className="w-full h-full object-cover object-center origin-top-left will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-light-surface/80 via-light-surface/40 to-transparent pointer-events-none" />
      <div className="absolute inset-0 max-w-6xl mx-auto px-gutter-lg h-full flex items-center justify-start">
        <div
          ref={contentRef}
          className="flex flex-col items-start gap-gutter-md max-w-lg will-change-transform"
        >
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
