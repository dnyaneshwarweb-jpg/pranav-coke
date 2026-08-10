"use client";

import {
  ArrowDown,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "918669056745";

export default function Hero() {
  const scrollToProducts = () => {
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Pranav Gupte, I would like to order Coca-Cola products."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-red-500 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-red-900/20 blur-3xl" />

      <div className="container relative py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:text-sm"
          >
            <MapPin size={15} />
            Serving Baramati City
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-7xl"
          >
            Coca-Cola Products

            <span className="mt-2 block text-white/90">
              Delivered to Your Store
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/85 sm:text-base md:mt-6 md:text-lg md:leading-7"
          >
            Order Coca-Cola products for your shop and
            send your requirements directly on WhatsApp.
            Serving Baramati City.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
          >
            <button
              type="button"
              onClick={scrollToProducts}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-red-600 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
            >
              Order Now
              <ArrowDown size={18} />
            </button>

            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-red-600 active:scale-[0.98]"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </button>
          </motion.div>

          {/* Phone */}
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            href="tel:+918669056745"
            className="mx-auto mt-5 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-white/85 transition hover:text-white"
          >
            <Phone size={16} />
            86690 56745
          </motion.a>

          {/* Trust Cards */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mx-auto mt-11 grid max-w-3xl gap-3 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xl font-black sm:text-2xl">
                100%
              </p>

              <p className="mt-1 text-xs text-white/75">
                Coca-Cola Products
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xl font-black sm:text-2xl">
                Baramati
              </p>

              <p className="mt-1 text-xs text-white/75">
                City Delivery
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xl font-black sm:text-2xl">
                WhatsApp
              </p>

              <p className="mt-1 text-xs text-white/75">
                Easy Ordering
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}