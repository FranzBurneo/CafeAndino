"use client";

import type { Category, CategoryId } from "@/types/menu";
import { cn } from "@/lib/utils";

const categoryIcons: Record<CategoryId, string> = {
  todos: "Todo",
  desayunos: "Sol",
  cafes: "Café",
  "bebidas-frias": "Frío",
  "platos-fuertes": "Plato",
  postres: "Dulce",
  combos: "Combo",
};

type CategoryFilterProps = {
  categories: Category[];
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
};

export function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div
      className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
      role="tablist"
      aria-label="Categorías del menú"
    >
      <div className="flex min-w-max gap-2 lg:flex-wrap">
        {categories.map((category) => {
          const active = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "focus-ring flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-black transition",
                active
                  ? "border-[#2a1710] bg-[#2a1710] text-white shadow-xl shadow-[#2a1710]/15"
                  : "border-[#f4dcc1] bg-white text-[#604337] hover:border-[#f97316] hover:bg-[#fff0dd]",
              )}
            >
              <span
                className={cn(
                  "rounded-xl px-2 py-1 text-[11px]",
                  active ? "bg-white/15 text-[#ffefd5]" : "bg-[#fff0dd] text-[#f97316]",
                )}
              >
                {categoryIcons[category.id]}
              </span>
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
