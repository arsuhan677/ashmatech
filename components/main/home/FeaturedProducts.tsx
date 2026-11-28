"use client";

import { useSiteSettings } from "@/contexts/SiteSettingsContext";
import { useCart } from "@/contexts/CartContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useFeaturedProducts } from "@/hooks/useShopData";
import { useWishlist } from "@/hooks/useWishlist";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

export function FeaturedProducts() {
  const { formatCurrency } = useSiteSettings();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist, isLoading: isWishlistLoading } = useWishlist();
  const { data: products = [], isLoading } = useFeaturedProducts();
  const { ref, isVisible } = useScrollReveal();

  if (isLoading) {
    return (
      <section className="section-padding bg-white">
        <div className="container-shop">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#D8B477]/40 bg-[#D8B477]/10 text-[#D8B477] text-[10px] font-bold tracking-wider uppercase">
                OUR PRODUCTS
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#111111] tracking-tight mt-2">
                Featured Products
              </h2>
              <p className="text-[#111111]/70 text-sm mt-3 max-w-md">
                Premium quality mobile stand for your better experience.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#111111]/60 text-xs animate-pulse">
              Loading products...
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#F7F7F7] rounded-[16px] p-1 aspect-[3/4] animate-pulse" />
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
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between mb-12 reveal-left ${isVisible ? "reveal-visible" : ""}`}
        >
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#D8B477]/40 bg-[#D8B477]/10 text-[#D8B477] text-[10px] font-bold tracking-wider uppercase">
              OUR PRODUCTS
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-[#111111] tracking-tight mt-2">
              Featured Products
            </h2>
            <p className="text-[#111111]/70 text-sm mt-3 max-w-md">
              Premium quality mobile stand for your better experience.
            </p>
          </div>
          <Link
            href="/shop?filter=featured"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-[#D8B477] font-bold text-xs tracking-wide hover:text-[#111111] transition-colors"
          >
            View All Products <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product, index) => {
            const hasDiscount =
              product.sale_price && product.sale_price < product.price;
            const discountPercent = hasDiscount
              ? Math.round(((product.price - product.sale_price!) / product.price) * 100)
              : 0;
            const effectivePrice = hasDiscount ? product.sale_price! : product.price;
            const isWished = isInWishlist(product.id);

            const handleAddToCart = (e: React.MouseEvent) => {
              e.preventDefault();
              e.stopPropagation();

              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                salePrice: product.sale_price || undefined,
                image: product.images[0] || "/placeholder.svg",
                quantity: 1,
                stock: product.stock || 10,
              });

              toast.success("Product added to cart", {
                description: `1x ${product.name}`,
              });
            };

            return (
              <div
                key={product.id}
                className={`reveal-base stagger-${index + 1} ${isVisible ? "reveal-visible" : ""}`}
              >
                <div className="bg-white rounded-[16px] border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/10">
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F7F7] border-b border-[#E5E5E5]">
                    <Link href={`/products/${product.slug}`} className="block w-full h-full">
                      <Image
                        src={product.images?.[0] || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 20vw"
                      />
                    </Link>

                    {/* Wishlist heart top-right */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      disabled={isWishlistLoading}
                      className="absolute top-3 right-3 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E5E5E5] shadow-sm text-[#111111]/60 hover:bg-[#080808] hover:text-white transition-all"
                    >
                      <HeartIcon
                        className="h-4 w-4"
                        fill={isWished ? "#D8B477" : "none"}
                        stroke={isWished ? "none" : "currentColor"}
                        strokeWidth={isWished ? 0 : 2}
                      />
                    </button>

                    {/* Discount badge */}
                    {hasDiscount && (
                      <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#080808] text-[#D8B477] text-[10px] font-bold shadow-xs">
                        -{discountPercent}%
                      </span>
                    )}

                    {/* Category badge */}
                    {product.category && (
                      <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#E5E5E5] text-[#111111]/60 text-[10px] font-bold shadow-xs">
                        {product.category.name}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="block mb-2"
                    >
                      <h3 className="font-bold text-[#111111] text-sm leading-tight line-clamp-2 group-hover:text-[#D8B477] transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-[#111111]/50 text-[11px] leading-relaxed line-clamp-2 mb-3 flex-1">
                      {product.short_description || product.name}
                    </p>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mb-4">
                      {hasDiscount ? (
                        <>
                          <span className="text-[#080808] font-bold text-base">
                            {formatCurrency(effectivePrice)}
                          </span>
                          <span className="text-[#111111]/50 text-[11px] font-medium line-through">
                            {formatCurrency(product.price)}
                          </span>
                        </>
                      ) : (
                        <span className="text-[#080808] font-bold text-base">
                          {formatCurrency(effectivePrice)}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart */}
                    <button
                      onClick={handleAddToCart}
                      className="w-full bg-[#080808] border border-[#D8B477]/50 text-[#D8B477] font-bold text-xs tracking-wide py-3 rounded-[12px] flex items-center justify-center gap-2 hover:bg-[#D8B477] hover:text-[#080808] hover:shadow-lg hover:shadow-[#D8B477]/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCartIcon className="h-3.5 w-3.5" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HeartIcon({
  className,
  fill,
  stroke,
  strokeWidth,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function ShoppingCartIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 1.88 1.58H17.5a2 2 0 0 0 1.88-1.58l2.66-12.42h2" />
      <path d="M16 11V9a4 4 0 0 0-8 0v2M5 21H17a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
    </svg>
  );
}
