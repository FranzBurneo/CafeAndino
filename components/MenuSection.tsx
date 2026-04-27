"use client";

import type { Category, CategoryId, Product } from "@/types/menu";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";

type MenuSectionProps = {
  categories: Category[];
  activeCategory: CategoryId;
  filteredProducts: Product[];
  onSelectCategory: (category: CategoryId) => void;
  onAddProduct: (product: Product) => void;
};

export function MenuSection({
  categories,
  activeCategory,
  filteredProducts,
  onSelectCategory,
  onAddProduct,
}: MenuSectionProps) {
  return (
    <section id="menu" className="scroll-mt-24 py-8 lg:py-12">
      <div className="sticky top-[64px] z-30 -mx-4 border-y border-[#f4dcc1] bg-[#fff8ed]/92 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-[1.6rem] sm:border lg:top-20">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f97316]">
              Menú online
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-[#2a1710] sm:text-3xl">
              Explora y agrega
            </h2>
          </div>
          <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-black text-[#604337] shadow-sm sm:inline-flex">
            {filteredProducts.length} productos
          </span>
        </div>
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAddProduct} />
        ))}
      </div>
    </section>
  );
}
