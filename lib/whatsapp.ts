import type { CartItem } from "@/types/menu";
import { formatCurrency } from "@/lib/currency";

export function generateWhatsAppUrl(phone: string, message: string) {
  const normalizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(
  restaurantName: string,
  cartItems: CartItem[],
  subtotal: number,
) {
  const lines = cartItems.map((item) => {
    const lineTotal = item.product.price * item.quantity;
    return `- ${item.quantity} x ${item.product.name} - ${formatCurrency(lineTotal)}`;
  });

  return [
    `Hola, quiero hacer este pedido en ${restaurantName}:`,
    "",
    ...lines,
    "",
    `Subtotal estimado: ${formatCurrency(subtotal)}`,
    "",
    "Por favor confirmen disponibilidad y tiempo de entrega/retiro.",
  ].join("\n");
}
