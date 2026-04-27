export type CategoryId =
  | "todos"
  | "desayunos"
  | "cafes"
  | "bebidas-frias"
  | "platos-fuertes"
  | "postres"
  | "combos";

export type Category = {
  id: CategoryId;
  name: string;
};

export type ProductBadge = "Popular" | "Nuevo" | "Recomendado" | "Promo";

export type Product = {
  id: string;
  name: string;
  category: Exclude<CategoryId, "todos">;
  description: string;
  price: number;
  image: string;
  badge?: ProductBadge;
  isFeatured?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
