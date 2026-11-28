"use client";

import { useFeaturedProducts, useSliderSlides } from "@/hooks/useShopData";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

import { SliderSlide } from "@/hooks/useShopData";

export function HeroSlider({ initialSlides }: { initialSlides?: SliderSlide[] }) {
  const {
    data: slides = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useSliderSlides(true, initialSlides);
  const { data: products = [] } = useFeaturedProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isStuck, setIsStuck] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const slide = slides[currentSlide];
  const hasSlide = slides.length > 0;

  const eyebrowText = slide?.eyebrow_text || "SMARTER EVERYDAY ACCESSORIES";
  const heading = slide?.heading || "Your Phone Deserves a";
  const highlightText = slide?.highlight_text || "Better View.";
  const description = slide?.text || "Enjoy a more comfortable viewing experience with a sleek, adjustable mobile phone stand designed for your everyday needs.";
  const ctaText = slide?.cta_text || "BUY NOW";
  const ctaLink = slide?.cta_link && slide.cta_link.trim() ? slide.cta_link.trim() : "/shop";
  const secondaryButtonText = slide?.secondary_button_text || "EXPLORE FEATURES";
  const secondaryButtonLink = slide?.secondary_button_link || "";
  const feature1 = slide?.feature_1 || "Adjustable Viewing Angle";
  const feature2 = slide?.feature_2 || "Stable Phone Support";
  const feature3 = slide?.feature_3 || "Compact & Stylish Design";
  const productImage = products?.[0]?.images?.[0] || slide?.image;

  const nextSlide = useCallback(() => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    if (!(isLoading || isFetching)) {
      window.setTimeout(() => setIsStuck(false), 0);
      return;
    }
    const t = window.setTimeout(() => setIsStuck(true), 10000);
    return () => window.clearTimeout(t);
  }, [isLoading, isFetching]);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide, slides.length]);

  if (isError) {
    return (
      <section className="relative w-full bg-[#111315] text-white overflow-hidden h-[640px] sm:h-[720px] lg:h-[840px]">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center p-6">
          <p className="text-gray-400 font-medium">
            Couldn&apos;t load the slider.{" "}
            {error instanceof Error ? error.message : ""}
          </p>
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 bg-[#080808] text-white px-5 py-2.5 rounded-[12px] text-sm font-bold hover:bg-[#111111] transition-colors"
          >
            <ChevronRight className="h-3.5 w-3.5 rotate-180" /> Retry
          </button>
        </div>
      </section>
    );
  }

  if (isLoading || isFetching) {
    return (
      <section className="w-full bg-[#111315] overflow-hidden h-[640px] sm:h-[720px] lg:h-[840px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D8B477]" />
        </div>
        {isStuck && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 bg-[#080808] text-white px-5 py-2.5 rounded-[12px] text-sm font-bold hover:bg-[#111111] transition-colors"
            >
              <ChevronRight className="h-3.5 w-3.5 rotate-180" /> Loading too long — Retry
            </button>
          </div>
        )}
      </section>
    );
  }

  if (!hasSlide) {
    return (
      <section className="relative w-full bg-[#111315] text-white overflow-hidden h-[640px] sm:h-[720px] lg:h-[800px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-[#111111]/40 font-semibold">No slides configured</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-[#111315] overflow-hidden lg:min-h-[calc(100svh-80px)]" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
      {/* Background: dark charcoal with golden spotlight */}
      <div className="absolute inset-0 z-0 bg-[#111315]" />
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#111315] via-black to-transparent" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[640px] h-[640px] bg-[#D8B477]/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[420px] h-[420px] bg-white/5 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" />
      </div>

      {/* Hero Layout Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:h-full flex items-center justify-start pt-[80px] lg:pt-35">
        <div className={`flex items-center transition-opacity duration-1000 ease-in-out ${currentSlide === 0 ? "opacity-100" : "opacity-0"}`}>
          {/* Desktop: Two-column grid | Mobile: Single-column flex (image first) */}
          <div
            className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16"
          >
            {/* RIGHT: Main Product Showcase (Image First on Mobile via flex-order) */}
            <div className="relative flex justify-center items-center order-1 lg:order-2 w-full lg:w-auto">
              <div className="relative w-full max-w-[520px]">
                <div className="absolute bottom-[-6%] left-1/2 -translate-x-1/2 w-[92%] max-w-[500px] h-[100px] bg-black/50 blur-[70px] rounded-full pointer-events-none" />
                {productImage ? (
                  <div className="relative group">
                    <div className="relative w-full aspect-square rounded-[22px] overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#000000] border border-[#111111]/40 shadow-2xl shadow-black/40">
                      <Image
                        src={productImage}
                        alt={slide?.heading || "Adjustable Mobile Phone Stand"}
                        width={700}
                        height={700}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                        sizes="(max-width: 768px) 100vw, 520px"
                        priority={currentSlide === 0}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 w-full max-w-[520px] flex items-center justify-center h-full">
                    <p className="text-gray-400 text-sm">No product image configured</p>
                  </div>
                )}
              </div>
            </div>

            {/* LEFT: Hero Content */}
            <div className="flex flex-col justify-center order-2 lg:order-1 lg:pr-10">
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#D8B477]/40 bg-[#D8B477]/10 text-[#D8B477] text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-6">
                {eyebrowText}
              </span>

              <h1 className="text-4xl sm:text-[clamp(2.5rem,8vw,4.5rem)] lg:text-6xl font-black leading-[1.02] tracking-tight mb-6">
                {heading.split(" ").map((word, i) => (
                  <React.Fragment key={i}>
                    <span
                      className={
                        i >= heading.split(" ").length - highlightText.split(" ").length
                          ? "text-[#D8B477]"
                          : "text-white"
                      }
                    >
                      {word}
                    </span>
                    {i < heading.split(" ").length - 1 ? " " : null}
                  </React.Fragment>
                ))}
              </h1>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                {description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href={ctaLink}
                  className="bg-white text-black font-bold px-8 py-3.5 rounded-full text-sm sm:text-base shadow-lg hover:scale-[1.03] active:scale-[0.97] transition-transform duration-200 inline-flex items-center justify-center gap-2"
                >
                  {ctaText} <ArrowRight className="w-4 h-4" />
                </Link>
                {secondaryButtonText && (
                  <Link
                    href={secondaryButtonLink || "#"}
                    className={`px-8 py-3.5 rounded-full text-sm sm:text-base border border-gray-500 text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2 inline-flex ${secondaryButtonLink ? "" : "pointer-events-none opacity-50"}`}
                    onClick={(e) => {
                      if (!secondaryButtonLink) {
                        const el = document.getElementById("features");
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth" });
                        } else {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                        e.preventDefault();
                      }
                    }}
                  >
                    {secondaryButtonText} <span className="-mt-0.5">↓</span>
                  </Link>
                )}
              </div>

              {/* Feature highlights */}
              <div className="mt-12 border-t border-white/10 pt-10">
                <div className="flex gap-4 sm:gap-6 md:gap-10">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#D8B477]/20 text-[#D8B477] flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-[#D8B477]/90 text-xs sm:text-sm font-semibold leading-tight">
                      {feature1}
                    </span>
                  </div>
                  <div className="w-[1px] h-5 bg-white/20 hidden sm:block" />
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#D8B477]/20 text-[#D8B477] flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-[#D8B477]/90 text-xs sm:text-sm font-semibold leading-tight">
                      {feature2}
                    </span>
                  </div>
                  <div className="w-[1px] h-5 bg-white/20 hidden sm:block" />
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#D8B477]/20 text-[#D8B477] flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-[#D8B477]/90 text-xs sm:text-sm font-semibold leading-tight">
                      {feature3}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#080808] text-[#D8B477] backdrop-blur-sm flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-xl shadow-black/40 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#080808] text-[#D8B477] backdrop-blur-sm flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-xl shadow-black/40 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Dot Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide ? "bg-[#D8B477] w-8" : "bg-[#111111]/50 border border-[#D8B477]/40 hover:bg-[#D8B477]/40"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
