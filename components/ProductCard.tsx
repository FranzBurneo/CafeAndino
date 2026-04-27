"use client";

import Image from "next/image";
import type { Product } from "@/types/menu";
import { formatCurrency } from "@/lib/currency";

const categoryLabels: Record<Product["category"], string> = {
  desayunos: "Desayunos",
  cafes: "Cafés",
  "bebidas-frias": "Bebidas frías",
  "platos-fuertes": "Platos fuertes",
  postres: "Postres",
  combos: "Combos",
};

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="group grid grid-cols-[112px_1fr] overflow-hidden rounded-[1.6rem] border border-[#f3ddc3] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#f97316]/40 hover:shadow-xl hover:shadow-orange-500/10 sm:block">
      <div className="relative min-h-full sm:min-h-0">
        <Image
          src={product.image}
          alt={product.name}
          width={720}
          height={520}
          className="h-full min-h-[158px] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-[4/3] sm:min-h-0"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#2a1710] px-3 py-1 text-[11px] font-black text-[#ffefd5] shadow-sm">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#4d7c0f]">
              {categoryLabels[product.category]}
            </p>
            <h3 className="mt-1 line-clamp-2 text-lg font-black leading-tight text-[#2a1710] sm:text-xl">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 rounded-2xl bg-[#fff0dd] px-3 py-2 text-base font-black text-[#f97316]">
            {formatCurrency(product.price)}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#735243] sm:min-h-10">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => onAdd(product)}
          className="focus-ring mt-auto inline-flex w-full items-center justify-center rounded-2xl bg-[#f97316] px-5 py-3 text-sm font-black text-white shadow-lg shadow-orange-500/15 transition hover:bg-[#ea580c] sm:mt-5"
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
