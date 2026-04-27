import type { Restaurant } from "@/types/restaurant";

export const restaurant: Restaurant = {
  name: "Café Andino",
  slogan: "Tu café favorito, ahora a un mensaje de distancia",
  description:
    "Explora nuestro menú, elige tus productos favoritos y envíanos tu pedido directamente por WhatsApp. Rápido, simple y sin aplicaciones adicionales.",
  location: "Loja, Ecuador - Centro",
  address: "Centro de Loja, Ecuador",
  phone: "+593 99 999 9999",
  whatsappPhone: "+593 99 999 9999",
  developerWhatsappPhone: "+593 96 110 0356",
  email: "franzdavidburneo@gmail.com",
  hours: {
    weekdays: "Lunes a sábado: 08:00 - 21:00",
    sunday: "Domingo: 09:00 - 14:00",
  },
  socialLinks: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  businessValueTexts: [
    "Comparte tu menú con QR",
    "Recibe pedidos directo por WhatsApp",
    "Evita comisiones de apps externas",
    "Actualiza productos y precios fácilmente",
    "Muestra fotos y promociones",
    "Ideal para redes sociales, mesas y delivery propio",
  ],
};
