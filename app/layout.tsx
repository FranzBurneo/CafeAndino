import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Café Andino | Menú digital con pedidos por WhatsApp",
  description:
    "Demo de menú digital para restaurantes, cafeterías y negocios de comida. Explora productos, arma tu pedido y envíalo por WhatsApp.",
  keywords: [
    "menú digital",
    "menú QR",
    "menú para restaurante",
    "pedidos por WhatsApp",
    "menú digital Ecuador",
    "menú para cafetería",
    "restaurantes Loja",
    "carta digital",
  ],
  openGraph: {
    title: "Café Andino | Menú digital con pedidos por WhatsApp",
    description:
      "Explora productos, arma tu pedido y envíalo por WhatsApp en esta demo comercial para restaurantes.",
    type: "website",
    locale: "es_EC",
    images: [
      {
        url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Café servido en una cafetería boutique",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
