"use client";

import { useReviews } from "@/hooks/useShopData";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star } from "lucide-react";

interface CustomerReviewsSectionProps {
  section?: {
    title: string;
    subtitle: string | null;
    settings_json?: Record<string, any> | null;
  };
}

export function CustomerReviewsSection({ section }: CustomerReviewsSectionProps = {}) {
  const { data: reviews = [], isLoading } = useReviews();
  const { ref, isVisible } = useScrollReveal();

  const title = section?.title || "What our customers say";
  const subtitle = section?.subtitle || "Real reviews from our happy customers across Bangladesh.";

  if (isLoading) {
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
            <div className="mt-6 md:mt-0 text-right">
              <div className="flex items-center gap-1 text-yellow-500 justify-center md:justify-end">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={`skeleton-${i}`} className="h-5 w-5 animate-pulse text-yellow-200" />
                ))}
              </div>
              <p className="text-sm font-semibold text-foreground mt-1 animate-pulse">-- · verified buyers</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="bg-gray-100 rounded-2xl p-6 h-full animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (reviews.length === 0) return null;

  const avgRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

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
          <div className="mt-6 md:mt-0 text-right">
            <div className="flex items-center gap-1 text-yellow-500 justify-center md:justify-end">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i <= Math.round(avgRating)
                      ? "fill-yellow-500 text-yellow-500"
                      : "text-yellow-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-foreground mt-1">
              {avgRating.toFixed(1)} · {totalReviews} reviews
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className={`reveal-base stagger-${index + 1} ${isVisible ? "reveal-visible" : ""}`}
            >
              <div className="bg-white border border-gray-200 rounded-2xl p-6 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-4 text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-yellow-500 text-yellow-500"
                          : "text-yellow-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                  &quot;{review.text}&quot;
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <p className="font-semibold text-sm text-foreground">
                    {review.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
