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
      className="no-scrollbar w-full max-w-full overflow-x-auto pb-2"
      role="tablist"
      aria-label="Categorías del menú"
    >
      <div className="flex w-max max-w-none gap-2 lg:w-full lg:flex-wrap">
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
                "focus-ring flex max-w-[calc(100vw-2rem)] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl border px-4 py-3 text-sm font-black transition",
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
              <span className="truncate">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
