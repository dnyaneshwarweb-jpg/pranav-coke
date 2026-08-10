"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

import Hero from "@/sections/hero/Hero";
import Products from "@/sections/products/Products";
import CustomerForm from "@/components/products/CustomerForm";
import OrderSummary from "@/components/products/OrderSummary";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import Navbar from "@/components/layout/Navbar";
import StickyOrderBar from "@/components/products/StickyOrderBar";

import { useOrder } from "@/hooks/useOrder";
import { createWhatsAppMessage } from "@/lib/whatsapp";

type Customer = {
  name: string;
  mobile: string;
  shop: string;
  address: string;
};

export default function LandingPage() {
  const [customer, setCustomer] = useState<Customer>({
    name: "",
    mobile: "",
    shop: "",
    address: "",
  });

  const [error, setError] = useState("");

  const {
    orders,
    getQuantity,
    increaseQuantity,
    decreaseQuantity,
    getTotalItems,
  } = useOrder();

  const handleCustomerChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleWhatsAppOrder = () => {
    setError("");

    const name = customer.name.trim();
    const mobile = customer.mobile.trim();
    const shop = customer.shop.trim();
    const address = customer.address.trim();

    // Name validation
    if (!name) {
      setError("Please enter your name.");

      document
        .getElementById("customer-details")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    // Mobile validation
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");

      document
        .getElementById("customer-details")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    // Shop validation
    if (!shop) {
      setError("Please enter your shop name.");

      document
        .getElementById("customer-details")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    // Address validation
    if (!address) {
      setError("Please enter your delivery address.");

      document
        .getElementById("customer-details")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    // Product validation
    if (orders.length === 0) {
      setError("Please select at least one product first.");

      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    // Create WhatsApp Order
    const { whatsappUrl } = createWhatsAppMessage(
      {
        name,
        mobile,
        shop,
        address,
      },
      orders
    );

    window.open(whatsappUrl, "_blank");
  };

  const totalItems = getTotalItems();

  return (
    <main className="pb-28">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Customer Details */}
      <section className="container py-14 md:py-20">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Quick Order
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Start Your Order
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
            Enter your shop details first, then select the
            Coca-Cola products and quantities you need.
          </p>
        </div>

        <CustomerForm
          customer={customer}
          onChange={handleCustomerChange}
        />

        {/* Validation Error */}
        {error && (
          <div
            role="alert"
            className="mx-auto mt-4 max-w-4xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
          >
            {error}
          </div>
        )}
      </section>

      {/* Products */}
      <Products
        getQuantity={getQuantity}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
      />

      {/* Order Summary */}
      <section className="container py-14 md:py-20">
        <OrderSummary orders={orders} />
      </section>

      {/* Main WhatsApp Order Button */}
      <section className="container pb-14 md:pb-20">
        <button
          type="button"
          onClick={handleWhatsAppOrder}
          className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 px-6 py-4 text-base font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl active:scale-[0.98] md:text-lg"
        >
          <MessageCircle
            size={22}
            className="transition-transform duration-300 group-hover:scale-110"
          />

          Send Order on WhatsApp
        </button>

        {totalItems > 0 && (
          <p className="mt-3 text-center text-xs text-gray-500">
            {totalItems}{" "}
            {totalItems === 1 ? "item" : "items"} selected
          </p>
        )}
      </section>

      {/* Floating WhatsApp */}
      <WhatsAppButton />

      {/* Sticky Order Bar */}
      <StickyOrderBar
        totalItems={totalItems}
        onOrderClick={handleWhatsAppOrder}
      />
    </main>
  );
}