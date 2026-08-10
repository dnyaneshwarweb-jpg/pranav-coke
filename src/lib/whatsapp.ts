import type { OrderItem } from "@/hooks/useOrder";

interface Customer {
  name: string;
  mobile: string;
  shop: string;
  address: string;
}

const WHATSAPP_NUMBER = "918669056745";

export function createWhatsAppMessage(
  customer: Customer,
  orders: OrderItem[]
) {
  const totalItems = orders.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const productLines = orders
    .map(
      (item) =>
        `• ${item.productName} - ${item.size} ${item.unit} × ${item.quantity}`
    )
    .join("\n");

  const message = `
🧾 PRANAV GUPTE - WHOLESALE ORDER

━━━━━━━━━━━━━━━━━━

👤 Name: ${customer.name}
📞 Mobile: ${customer.mobile}
🏪 Shop: ${customer.shop}
📍 Address: ${customer.address}

━━━━━━━━━━━━━━━━━━

📦 ORDER DETAILS

${productLines}

━━━━━━━━━━━━━━━━━━

📊 Total Quantity: ${totalItems}

📍 Delivery Area: Baramati City

🙏 Thank you for your order!
`;

  return {
    message: message.trim(),
    whatsappUrl: `https://wa.me/${8669056745}?text=${encodeURIComponent(
      message.trim()
    )}`,
  };
}