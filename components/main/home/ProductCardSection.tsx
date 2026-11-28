"use client";

import { ProductCard } from "@/components/main/products/ProductCard";
import { useFeaturedProducts } from "@/hooks/useShopData";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProductCardSectionProps {
  section?: {
    title: string;
    subtitle: string | null;
    product_source: string | null;
    product_source_value: string | null;
    settings_json?: Record<string, any> | null;
  };
}

export function ProductCardSection({ section }: ProductCardSectionProps = {}) {
  const { ref, isVisible } = useScrollReveal();

  const title = section?.title || "EXPLORE OUR PRODUCT";
  const subtitle = section?.subtitle || "Discover every angle of your perfect mobile companion.";

  const { data: products = [], isLoading } = useFeaturedProducts();

  if (isLoading) {
    return (
      <section className="section-padding bg-white" ref={ref}>
        <div className="container-shop">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
                {title}
              </h2>
              <p className="text-gray-600 text-sm mt-3 max-w-md">{subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-product rounded-2xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-shop">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
              {title}
            </h2>
            <p className="text-gray-600 text-sm mt-3 max-w-md">{subtitle}</p>
          </div>
          <Link
            href="/shop?filter=featured"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline transition-colors"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product, index) => (
            <div
              key={product.id}
              className={`reveal-base stagger-${index + 1} ${isVisible ? "reveal-visible" : ""}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
