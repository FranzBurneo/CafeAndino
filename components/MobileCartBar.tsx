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
      <div className="mx-auto flex w-full max-w-xl min-w-0 items-center gap-3">
        <a
          href="#pedido"
          className="focus-ring flex min-w-0 flex-1 items-center justify-between gap-2 rounded-2xl bg-white/10 px-4 py-3"
        >
          <span className="min-w-0 truncate text-sm font-black">
            {itemCount} {itemCount === 1 ? "producto" : "productos"}
          </span>
          <span className="shrink-0 text-lg font-black text-[#ffb86a]">
            {formatCurrency(subtotal)}
          </span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="focus-ring shrink-0 rounded-2xl bg-[#4d7c0f] px-4 py-3 text-sm font-black text-white"
        >
          Enviar
        </a>
      </div>
    </div>
  );
}
