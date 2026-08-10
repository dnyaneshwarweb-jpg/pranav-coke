import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav Gupte | Coca-Cola Wholesale Supply | Baramati",
  description:
    "Order Coca-Cola products online from Pranav Gupte. Wholesale Coca-Cola supply and WhatsApp ordering available in Baramati City.",
  keywords: [
    "Coca-Cola distributor Baramati",
    "Coca-Cola wholesale Baramati",
    "cold drink supplier Baramati",
    "Pranav Gupte",
    "Coca-Cola products",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}