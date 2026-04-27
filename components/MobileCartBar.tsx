"use client";

import { formatCurrency } from "@/lib/currency";

type MobileCartBarProps = {
  itemCount: number;
  subtotal: number;
  whatsappUrl: string;
};

export function MobileCartBar({ itemCount, subtotal, whatsappUrl }: MobileCartBarProps) {
  if (itemCount === 0) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-[#2a1710]/96 p-3 text-white shadow-2xl shadow-[#2a1710]/30 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <a
          href="#pedido"
          className="focus-ring flex flex-1 items-center justify-between rounded-2xl bg-white/10 px-4 py-3"
        >
          <span className="text-sm font-black">
            {itemCount} {itemCount === 1 ? "producto" : "productos"}
          </span>
          <span className="text-lg font-black text-[#ffb86a]">
            {formatCurrency(subtotal)}
          </span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="focus-ring rounded-2xl bg-[#4d7c0f] px-4 py-3 text-sm font-black text-white"
        >
          Enviar
        </a>
      </div>
    </div>
  );
}
