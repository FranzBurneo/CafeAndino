"use client";

import { useState } from "react";
import { restaurant } from "@/data/restaurant";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

const links = [
  { href: "#menu", label: "Menú" },
  { href: "#promociones", label: "Promos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const orderUrl = generateWhatsAppUrl(
    restaurant.whatsappPhone,
    "Hola, quiero hacer un pedido en Café Andino.",
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#fff8ed]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="focus-ring flex items-center gap-3 rounded-2xl">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#2a1710] text-sm font-black text-[#ffefd5] shadow-lg shadow-[#2a1710]/15">
            CA
          </span>
          <span>
            <span className="block text-base font-black text-[#2a1710]">
              {restaurant.name}
            </span>
            <span className="block text-xs font-medium text-[#8a6655]">Menú QR</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-[#f4dcc1] bg-white/80 p-1 shadow-sm md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-bold text-[#604337] transition hover:bg-[#ffefd5] hover:text-[#2a1710]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="#menu"
            className="focus-ring rounded-full border border-[#f5d3ad] bg-white px-4 py-2 text-sm font-black text-[#4b2e24] transition hover:bg-[#ffefd5]"
          >
            Ver menú
          </a>
          <a
            href={orderUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-full bg-[#f97316] px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition hover:bg-[#ea580c]"
          >
            Pedir
          </a>
        </div>

        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="focus-ring inline-flex size-11 items-center justify-center rounded-2xl border border-[#f5d3ad] bg-white text-[#2a1710] md:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 rounded bg-current" />
            <span className="block h-0.5 w-5 rounded bg-current" />
            <span className="block h-0.5 w-5 rounded bg-current" />
          </span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-[#f4dcc1] bg-[#fff8ed] px-4 py-4 shadow-sm md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-2xl px-4 py-3 text-sm font-bold text-[#4b2e24] hover:bg-[#ffefd5]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={orderUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-2 rounded-2xl bg-[#f97316] px-4 py-3 text-center text-sm font-black text-white"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
