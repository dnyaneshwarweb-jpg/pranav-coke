"use client";

import {
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const PHONE_NUMBER = "8669056745";
const WHATSAPP_NUMBER = "918669056745";

export default function Navbar() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Pranav Gupte, I would like to enquire about Coca-Cola products."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="container flex min-h-16 items-center justify-between gap-3 py-2">
        {/* Brand */}
        <a
          href="/"
          className="flex min-w-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-xl shadow-sm">
            🥤
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold leading-tight text-gray-900 sm:text-base">
              Pranav Gupte
            </h1>

            <div className="mt-0.5 hidden items-center gap-1 text-xs text-gray-500 sm:flex">
              <MapPin size={12} />
              Baramati City
            </div>
          </div>
        </a>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Call */}
          <a
            href={`tel:+91${PHONE_NUMBER}`}
            aria-label="Call Pranav Gupte"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:w-auto sm:px-4"
          >
            <Phone size={18} />

            <span className="ml-2 hidden text-sm font-semibold sm:inline">
              Call
            </span>
          </a>

          {/* WhatsApp */}
          <button
            type="button"
            onClick={openWhatsApp}
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-green-500 px-3.5 text-white shadow-sm transition hover:bg-green-600 active:scale-95 sm:px-4"
          >
            <MessageCircle size={18} />

            <span className="text-sm font-bold">
              WhatsApp
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}