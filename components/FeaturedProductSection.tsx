"use client";

import Image from "next/image";
import type { Product } from "@/types/menu";
import { formatCurrency } from "@/lib/currency";

type FeaturedProductSectionProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function FeaturedProductSection({ product, onAdd }: FeaturedProductSectionProps) {
  return (
    <section id="promociones" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#f97316] text-white shadow-2xl shadow-orange-500/18">
        <div className="grid items-center gap-0 lg:grid-cols-[1fr_420px]">
          <div className="p-5 sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full bg-white/18 px-4 py-2 text-xs font-black uppercase tracking-[0.16em]">
              Promo
            </span>
            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
              Combo desayuno listo para pedir
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/90">
              Empieza el día con desayuno andino, jugo natural y café americano. Ideal para destacar promociones desde el menú QR.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="rounded-2xl bg-[#2a1710] px-5 py-3 text-3xl font-black text-[#ffb86a]">
                {formatCurrency(product.price)}
              </span>
              <button
                type="button"
                onClick={() => onAdd(product)}
                className="focus-ring rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-[#2a1710] transition hover:bg-[#ffefd5]"
              >
                Agregar combo
              </button>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden lg:min-h-[360px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1710]/45 via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
        </div>
      </div>
    </section>
  );
}
