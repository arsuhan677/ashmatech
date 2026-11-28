"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, MessageCircle, Search, ShoppingBasket } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useStoreSettings } from "@/hooks/useStoreSettings";

export function Header() {
  const { totalItems } = useCart();
  const { data: storeSettings, isLoading: isSettingsLoading } = useStoreSettings();
  const router = useRouter();

  const [searchVal, setSearchVal] = useState("");

  const storeName = storeSettings?.store_name || "OVELTI";
  const storeLogo = storeSettings?.store_logo || "";
  const whatsappNumber = storeSettings?.whatsapp_number || "";

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParts: string[] = [];
    if (searchVal.trim()) {
      queryParts.push(`search=${encodeURIComponent(searchVal.trim())}`);
    }
    if (queryParts.length > 0) {
      router.push(`/shop?${queryParts.join("&")}`);
    } else {
      router.push("/shop");
    }
    setSearchVal("");
  };

  return (
    <header className="relative sticky top-0 z-50 w-full bg-white border-t border-black transition-all duration-300">
      <div className="w-full py-4 md:py-5">
        <div className="container-shop px-3">
          <div className="flex items-center justify-between gap-4">

            {/* LEFT: Logo */}
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center group">
                {isSettingsLoading ? (
                  <div className="w-[135px] sm:w-[160px] lg:w-[185px] h-[55px] sm:h-[70px] lg:h-[85px] bg-gray-200 animate-pulse rounded-xl" />
                ) : storeLogo ? (
                  <div className="relative shrink-0 w-[135px] sm:w-[160px] lg:w-[185px] h-[55px] sm:h-[70px] lg:h-[85px]">
                    <Image
                      src={storeLogo}
                      alt={storeName}
                      fill
                      sizes="(max-width: 640px) 135px, (max-width: 1024px) 160px, 185px"
                      className="w-full h-full object-contain object-center rounded-md"
                    />
                  </div>
                ) : (
                  <span className="text-lg sm:text-xl font-black tracking-tight text-[#111111]">
                    {storeName}
                  </span>
                )}
              </Link>
            </div>

            {/* CENTER: Premium Search Bar */}
            <div className="flex flex-1 min-w-0 max-w-xs sm:max-w-[640px] lg:max-w-[600px]">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex w-full items-center border border-gray-200 rounded-[14px] bg-[#F7F7F7] focus-within:ring-2 ring-[#080808]/15 focus-within:border-[#080808]/40 transition-all overflow-hidden"
              >
                <div className="flex items-center px-3.5 py-2 shrink-0">
                  <Search className="h-5 w-5 text-[#111111]/50" />
                </div>
                <input
                  type="search"
                  placeholder="Search for products..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full min-w-0 py-2.5 pl-2 pr-8 text-sm bg-transparent outline-none border-none placeholder-[#111111]/40"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#080808] text-white text-sm font-bold rounded-r-[14px] hover:bg-[#111111] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* RIGHT: WhatsApp + Cart + SHOP NOW */}
            <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-shrink-0">
              {/* WhatsApp */}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-[12px] border border-gray-200 bg-white text-[#25D366] hover:bg-[#25D366]/10 transition-colors cursor-pointer"
                  title="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              )}

              {/* Cart */}
              <Link
                href="/cart"
                className="relative flex items-center justify-center h-10 w-10 rounded-[12px] border border-gray-200 bg-white text-[#111111] hover:bg-gray-100 hover:text-[#080808] transition-colors cursor-pointer"
                title="Cart"
              >
                <ShoppingBasket className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#080808] text-[9px] font-bold text-white shadow-xs animate-pulse">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* SHOP NOW Button */}
              <Link
                href="/shop"
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#080808] text-white text-xs sm:text-sm font-bold rounded-[12px] hover:bg-[#111111] transition-colors shadow-sm hover:shadow-md whitespace-nowrap"
              >
                SHOP NOW <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
