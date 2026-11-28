"use client";

import React from "react";
import dynamic from "next/dynamic";
import { SelectedProductProvider } from "@/contexts/SelectedProductContext";
import { HeroSlider } from "@/components/main/home/HeroSlider";
import { CheckoutSection } from "@/components/main/home/CheckoutSection";
import { ProductCardSection } from "@/components/main/home/ProductCardSection";
import { CustomerReviewsSection } from "@/components/main/home/CustomerReviewsSection";
import { HomepageSection } from "@/hooks/useHomePageTemplates";
import { SliderSlide } from "@/hooks/useShopData";

const CustomerReviews = dynamic(() =>
  import("@/components/main/home/CustomerReviews").then((m) => m.CustomerReviews),
);
const FeaturedProducts = dynamic(() =>
  import("@/components/main/home/FeaturedProducts").then((m) => m.FeaturedProducts),
);

export function DefaultHomepage({
  sections,
  initialSlides,
}: {
  sections: HomepageSection[];
  initialSlides?: SliderSlide[];
}) {
  // Build a section lookup from the database (enabled sections only)
  const sectionByType: Record<string, HomepageSection | undefined> = {};
  const seen = new Set<string>();
  for (const section of sections) {
    const allowedTypes = [
      "hero_slider",
      "featured_products",
      "product_showcase",
      "customer_testimonials",
      "customer_reviews",
      "checkout_section",
    ];
    if (!allowedTypes.includes(section.section_type)) continue;
    if (seen.has(section.section_type)) continue;
    if (!section.enabled) continue;
    seen.add(section.section_type);
    sectionByType[section.section_type] = section;
  }

  const section = (type: string) => sectionByType[type];

  // Fixed homepage order: Checkout always renders directly after Customer Reviews
  return (
    <SelectedProductProvider>
      <>
        {/* Hero Slider */}
        {section("hero_slider") && (
          <HeroSlider initialSlides={initialSlides} />
        )}

        {/* Featured Products */}
        {section("featured_products") && <FeaturedProducts />}

        {/* Product Showcase */}
        {section("product_showcase") && (
          <ProductCardSection section={section("product_showcase")} />
        )}

        {/* Customer Testimonials */}
        {section("customer_testimonials") && (
          <CustomerReviewsSection section={section("customer_testimonials")} />
        )}

        {/* Customer Reviews */}
        {section("customer_reviews") && <CustomerReviews />}

        {/* Checkout Section — always renders directly after Customer Reviews */}
        <CheckoutSection />
      </>
    </SelectedProductProvider>
  );
}
