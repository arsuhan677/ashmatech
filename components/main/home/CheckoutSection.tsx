"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateOrder } from "@/hooks/useOrders";
import { useShippingMethods } from "@/hooks/useShippingMethods";
import { useFeaturedProducts } from "@/hooks/useShopData";
import { useSiteSettings } from "@/contexts/SiteSettingsContext";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSelectedProduct } from "@/contexts/SelectedProductContext";

interface CheckoutSectionProps {
  section?: {
    title: string;
    subtitle: string | null;
    settings_json?: Record<string, any> | null;
  };
}

export function CheckoutSection({ section }: CheckoutSectionProps = {}) {
  const { formatCurrency } = useSiteSettings();
  const createOrder = useCreateOrder();
  const { data: shippingMethods = [], isLoading: isLoadingMethods } = useShippingMethods(true);
  const { data: products = [], isLoading: isLoadingProduct } = useFeaturedProducts();
  const { selectedProduct, setSelectedProduct } = useSelectedProduct();

  const product = selectedProduct ?? products?.[0];

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [quantity, setQuantity] = useState(1);
  const [userSelectedShippingId, setUserSelectedShippingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolvedShippingId = userSelectedShippingId ?? shippingMethods[0]?.id ?? null;
  const selectedShipping = shippingMethods.find((m) => m.id === resolvedShippingId) ?? shippingMethods[0] ?? null;
  const shippingCost = selectedShipping?.base_rate || 0;

  const effectivePrice = product?.sale_price ?? product?.price ?? 0;
  const subtotal = effectivePrice * quantity;
  const total = subtotal + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phone || !formData.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!product) {
      toast.error("Product not available");
      return;
    }

    if (!selectedShipping) {
      toast.error("Please select a delivery option");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;

      await createOrder.mutateAsync({
        order: {
          order_number: orderNumber,
          user_id: null,
          customer_name: formData.fullName,
          customer_phone: formData.phone,
          customer_email: null,
          shipping_address: formData.address,
          shipping_city: "-",
          shipping_method: selectedShipping.name,
          shipping_cost: shippingCost,
          payment_method: "cod",
          subtotal,
          total,
          status: "pending",
          notes: formData.notes || null,
          payment_method_id: null,
          payment_method_name: "Cash on Delivery",
          payment_status: "unpaid",
          paid_amount: 0,
          due_amount: total,
          transaction_id: null,
          partial_rule_snapshot: null,
        },
        items: [
          {
            product_id: product.id,
            product_name: product.name,
            product_image: product.images?.[0] || null,
            quantity,
            price: effectivePrice,
            variant_id: null,
            variant_info: null,
          },
        ],
      });

      setFormData({ fullName: "", phone: "", address: "", notes: "" });
      setQuantity(1);
      setUserSelectedShippingId(null);
      setSelectedProduct(null);
      setIsSubmitting(false);

      toast.success("Order placed successfully!");
    } catch {
      setIsSubmitting(false);
    }
  };

  const handleQtyChange = (delta: number) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= (product?.stock ?? 99)) {
      setQuantity(newQty);
    }
  };

  if (isLoadingProduct || isLoadingMethods) {
    return (
      <section className="py-12 sm:py-16 px-4 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#111111] tracking-tight">
                {section?.title || "Complete Your Order"}
              </h2>
              <p className="text-[#111111]/70 text-sm mt-3 max-w-md">
                {section?.subtitle || "Secure checkout with Cash on Delivery"}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#080808] rounded-[16px] p-6 h-64 flex items-center justify-center animate-pulse" />
            <div className="bg-[#080808] rounded-[16px] p-6 h-64 flex items-center justify-center animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  if (!product || !shippingMethods.length) {
    return null;
  }

  return (
    <section id="checkout-section" className="scroll-mt-[100px] py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-[#111111] tracking-tight">
              {section?.title || "Complete Your Order"}
            </h2>
            <p className="text-[#111111]/70 text-sm mt-3 max-w-md">
              {section?.subtitle || "Secure checkout with Cash on Delivery"}
            </p>
          </div>
          <div className="mt-8 md:mt-0 flex items-center gap-2 text-[#D8B477] justify-center md:justify-end">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-5 w-5 fill-[#D8B477] text-[#D8B477]" />
            ))}
            <span className="ml-2 text-[#111111] font-semibold text-sm">
              Secure Checkout
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT: Customer Information */}
          <div className="space-y-6">
            <div className="bg-[#F7F7F7] rounded-[16px] p-8 border border-[#E5E5E5]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#080808] flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#111111] text-base">Customer Information</h3>
                  <p className="text-[#111111]/50 text-xs">Delivery details</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#111111]/60 mb-2">
                    Full Name <span className="text-[#D8B477]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#111111]/40" />
                    <Input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Enter your full name"
                      className="w-full bg-white border-[#E5E5E5] rounded-[12px] pl-10 pr-4 py-3.5 text-sm font-medium text-[#111111] outline-none focus:border-[#080808] focus:ring-1 focus:ring-[#080808] transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#111111]/60 mb-2">
                    Phone Number <span className="text-[#D8B477]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#111111]/40" />
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="01XXXXXXXXX"
                      className="w-full bg-white border-[#E5E5E5] rounded-[12px] pl-10 pr-4 py-3.5 text-sm font-medium text-[#111111] outline-none focus:border-[#080808] focus:ring-1 focus:ring-[#080808] transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#111111]/60 mb-2">
                    Delivery Address <span className="text-[#D8B477]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-[#111111]/40" />
                    <Input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                      placeholder="House, Road, Area, City"
                      className="w-full bg-white border-[#E5E5E5] rounded-[12px] pl-10 pr-4 py-3.5 text-sm font-medium text-[#111111] outline-none focus:border-[#080808] focus:ring-1 focus:ring-[#080808] transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#111111]/60 mb-2">
                    Order Notes
                  </label>
                  <Input
                    type="text"
                    name="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Any special instructions (optional)"
                    className="w-full bg-white border-[#E5E5E5] rounded-[12px] pr-4 py-3.5 text-sm font-medium text-[#111111] outline-none focus:border-[#080808] focus:ring-1 focus:ring-[#080808] transition-all"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#080808] text-white font-bold py-4 rounded-[12px] text-sm tracking-wide hover:bg-[#111111] hover:shadow-lg hover:shadow-black/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2 animate-pulse">
                      Placing Order...
                    </span>
                  ) : (
                    <>
                      PLACE ORDER <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 p-4 bg-[#F7F7F7] rounded-[12px] border border-[#E5E5E5]">
                <ShieldCheck className="h-5 w-5 text-[#D8B477]" />
                <div>
                  <span className="text-xs font-bold text-[#111111] block">Secure Ordering</span>
                  <span className="text-[10px] text-[#111111]/60">SSL encrypted checkout</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#F7F7F7] rounded-[12px] border border-[#E5E5E5]">
                <Truck className="h-5 w-5 text-[#D8B477]" />
                <div>
                  <span className="text-xs font-bold text-[#111111] block">Fast Delivery</span>
                  <span className="text-[10px] text-[#111111]/60">Inside & outside Dhaka</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#F7F7F7] rounded-[12px] border border-[#E5E5E5]">
                <CheckCircle2 className="h-5 w-5 text-[#D8B477]" />
                <div>
                  <span className="text-xs font-bold text-[#111111] block">Customer Support</span>
                  <span className="text-[10px] text-[#111111]/60">WhatsApp &amp; phone support</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-[#080808] rounded-[16px] p-8 border border-[#080808] shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-white text-lg tracking-tight">
                    Order Summary
                  </h3>
                  <p className="text-[#D8B477]/80 text-[10px] font-bold uppercase tracking-wider mt-0.5">
                    Your Mobile Phone Stand
                  </p>
                </div>
                <span className="bg-[#D8B477] text-[#080808] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  1 Item
                </span>
              </div>

              {/* Product */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-[12px] overflow-hidden bg-[#F7F7F7] border border-[#111111]/20 shrink-0">
                  <Image
                    src={product.images?.[0] || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-sm leading-tight line-clamp-2">
                    {product.name}
                  </p>
                  <p className="text-[#D8B477] text-xs font-bold mt-1">
                    {formatCurrency(effectivePrice)} each
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQtyChange(-1)}
                    className="w-8 h-8 rounded-[8px] bg-[#111111] border-[#111111] text-white text-xs p-0"
                  >
                    -
                  </Button>
                  <span className="text-white font-bold text-sm min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQtyChange(1)}
                    className="w-8 h-8 rounded-[8px] bg-[#111111] border-[#111111] text-white text-xs p-0"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-8 border-t border-[#111111]/30 pt-6">
                <div className="flex justify-between text-white text-sm font-medium">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-white text-sm font-medium">
                  <span>Delivery Charge</span>
                  <span className="text-white font-bold">{formatCurrency(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm py-2 border-t border-[#111111]/30 pt-2">
                  <span>Total Payable</span>
                  <span className="text-[#D8B477] text-lg">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Delivery Method */}
              <div className="space-y-3 mb-8 border-t border-[#111111]/30 pt-6">
                <p className="text-white text-xs font-bold uppercase tracking-wider mb-3">
                  Delivery Location
                </p>
                {shippingMethods.map((method) => {
                  const isSelected = resolvedShippingId === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setUserSelectedShippingId(method.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-[10px] border cursor-pointer transition-all ${isSelected
                        ? "bg-[#111111] border-[#D8B477] text-white"
                        : "bg-[#111111]/5 border-[#111111]/30 text-[#111111]/60 hover:border-[#111111]/50 hover:text-[#D8B477]"
                        }`}
                    >
                      <span className="font-medium text-sm">
                        {method.name}
                      </span>
                      <span className="text-xs font-bold text-white">
                        {formatCurrency(method.base_rate)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Place Order Button */}
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || quantity < 1 || !selectedShipping}
                className="w-full bg-[#D8B477] text-[#080808] font-black py-4 rounded-[12px] text-sm tracking-wide hover:bg-[#e0c68e] hover:shadow-lg hover:shadow-[#D8B477]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    Processing...
                  </span>
                ) : (
                  <>
                    CONFIRM ORDER <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>

              <p className="mt-4 text-[#111111]/50 text-[10px] text-center">
                Cash on Delivery • Pay when you receive
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
