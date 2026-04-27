"use client";

import type { CartItem } from "@/types/menu";
import { formatCurrency } from "@/lib/currency";

type OrderSummaryProps = {
  items: CartItem[];
  subtotal: number;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  whatsappUrl: string;
};

export function OrderSummary({
  items,
  subtotal,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  whatsappUrl,
}: OrderSummaryProps) {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside
      id="pedido"
      className="sticky top-24 w-full max-w-full overflow-hidden rounded-[1.8rem] border border-[#f3ddc3] bg-[#2a1710] p-4 text-white shadow-2xl shadow-[#2a1710]/18"
    >
      <div className="rounded-[1.4rem] bg-white/8 p-4">
        <div className="flex min-w-0 items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffb86a]">
              Carrito
            </p>
            <h3 className="mt-1 text-2xl font-black">Tu pedido</h3>
          </div>
          <span className="shrink-0 rounded-2xl bg-[#f97316] px-3 py-2 text-sm font-black text-white">
            {itemCount}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#ffe9c7]">
          Pedido sujeto a confirmación del restaurante.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="mt-4 rounded-[1.4rem] border border-dashed border-white/18 bg-white/6 p-5 text-sm leading-6 text-[#ffe9c7]">
          Agrega productos desde el menú. Aquí verás cantidades, subtotal y el botón para enviar por WhatsApp.
        </div>
      ) : (
        <div className="mt-4 max-h-[430px] space-y-3 overflow-y-auto pr-1">
          {items.map((item) => (
            <div key={item.product.id} className="w-full max-w-full rounded-[1.3rem] bg-white p-3 text-[#2a1710]">
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-black">{item.product.name}</p>
                  <p className="mt-1 text-sm font-semibold text-[#7d5b4b]">
                    {formatCurrency(item.product.price)} c/u
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.product.id)}
                  className="focus-ring shrink-0 rounded-full bg-[#fff0dd] px-3 py-1.5 text-xs font-black text-[#c65d3a]"
                >
                  Quitar
                </button>
              </div>
              <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-3">
                <div className="flex shrink-0 items-center rounded-2xl bg-[#fff8ed] p-1">
                  <button
                    type="button"
                    aria-label={`Disminuir ${item.product.name}`}
                    onClick={() => onDecrement(item.product.id)}
                    className="focus-ring grid size-9 place-items-center rounded-xl bg-white font-black text-[#2a1710]"
                  >
                    -
                  </button>
                  <span className="w-9 text-center text-sm font-black">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Aumentar ${item.product.name}`}
                    onClick={() => onIncrement(item.product.id)}
                    className="focus-ring grid size-9 place-items-center rounded-xl bg-[#f97316] font-black text-white"
                  >
                    +
                  </button>
                </div>
                <span className="min-w-0 font-black text-[#f97316]">
                  {formatCurrency(item.product.price * item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 rounded-[1.4rem] bg-white p-4 text-[#2a1710]">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <span className="text-sm font-black uppercase tracking-[0.12em] text-[#8a6655]">
            Subtotal
          </span>
          <span className="shrink-0 text-2xl font-black">{formatCurrency(subtotal)}</span>
        </div>
        <a
          href={items.length ? whatsappUrl : "#menu"}
          target={items.length ? "_blank" : undefined}
          rel={items.length ? "noreferrer" : undefined}
          className="focus-ring mt-4 flex w-full max-w-full items-center justify-center rounded-2xl bg-[#4d7c0f] px-5 py-3.5 text-center text-sm font-black text-white transition hover:bg-[#3f650c]"
        >
          Enviar por WhatsApp
        </a>
        {items.length ? (
          <button
            type="button"
            onClick={onClear}
            className="focus-ring mt-3 w-full max-w-full rounded-2xl bg-[#fff0dd] px-5 py-3 text-sm font-black text-[#4b2e24]"
          >
            Vaciar pedido
          </button>
        ) : null}
      </div>
    </aside>
  );
}
