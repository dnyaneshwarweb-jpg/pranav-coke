import {
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const PHONE_NUMBER = "8669056745";
const WHATSAPP_NUMBER = "918669056745";

export default function Footer() {
  const whatsappMessage = encodeURIComponent(
    "Hello Pranav Gupte, I would like to enquire about Coca-Cola products."
  );

  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-white">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600 text-2xl">
                🥤
              </div>

              <div>
                <h2 className="text-xl font-extrabold">
                  Pranav Gupte
                </h2>

                <p className="text-sm text-gray-400">
                  Coca-Cola Wholesale Supply
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-6 text-gray-400">
              Wholesale supply of Coca-Cola products for
              shops and businesses across Baramati City.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={16} className="text-red-500" />
              Baramati City
            </div>
          </div>

          {/* Quick Actions */}
          <div className="md:justify-self-end">
            <h3 className="font-bold">
              Quick Order
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Need Coca-Cola products for your shop?
              Contact us directly.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              {/* Call */}
              <a
                href={`tel:+91${PHONE_NUMBER}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-700 px-5 py-3 text-sm font-semibold transition hover:border-red-500 hover:bg-red-600"
              >
                <Phone size={17} />
                Call Now
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-gray-800 pt-6">
          <div className="flex flex-col gap-2 text-center text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>
              © {new Date().getFullYear()} Pranav Gupte.
              All rights reserved.
            </p>

            <p>
              Wholesale Coca-Cola Supply • Baramati City
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}