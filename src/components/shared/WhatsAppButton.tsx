"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "918669056745";

export default function WhatsAppButton() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Pranav Gupte, I would like to enquire about Coca-Cola products."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );
  };

  return (
    <button
      type="button"
      onClick={handleWhatsApp}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-green-600 md:bottom-6 md:right-6"
    >
      <MessageCircle size={27} />
    </button>
  );
}