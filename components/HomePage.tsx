"use client";

import { useMemo, useState } from "react";
import { BenefitsBar } from "@/components/BenefitsBar";
import { BusinessValueSection } from "@/components/BusinessValueSection";
import { DeveloperPromoSection } from "@/components/DeveloperPromoSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturedProductSection } from "@/components/FeaturedProductSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { LocationSection } from "@/components/LocationSection";
import { MenuSection } from "@/components/MenuSection";
import { MobileCartBar } from "@/components/MobileCartBar";
import { Navbar } from "@/components/Navbar";
import { OrderSummary } from "@/components/OrderSummary";
import { QrSection } from "@/components/QrSection";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { categories, products } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { buildOrderMessage, generateWhatsAppUrl } from "@/lib/whatsapp";
import type { CartItem, CategoryId, Product } from "@/types/menu";

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("todos");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "todos") {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const featuredProduct = products.find((product) => product.isFeatured) ?? products[0];

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
    [cartItems],
  );

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const orderMessage = cartItems.length
    ? buildOrderMessage(restaurant.name, cartItems, subtotal)
    : "Hola, quiero hacer un pedido en Café Andino.";
  const orderUrl = generateWhatsAppUrl(restaurant.whatsappPhone, orderMessage);

  function addProduct(product: Product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }

  function incrementProduct(productId: string) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decrementProduct(productId: string) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeProduct(productId: string) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId),
    );
  }

  return (
    <>
      <Navbar />
      <main className="w-full max-w-full overflow-x-hidden">
        <HeroSection />
        <BenefitsBar />
        <FeaturedProductSection product={featuredProduct} onAdd={addProduct} />
        <section className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_390px]">
            <div className="min-w-0">
              <MenuSection
                categories={categories}
                activeCategory={activeCategory}
                filteredProducts={filteredProducts}
                onSelectCategory={setActiveCategory}
                onAddProduct={addProduct}
              />
            </div>
            <div className="min-w-0 pb-24 lg:pt-12">
              <OrderSummary
                items={cartItems}
                subtotal={subtotal}
                onIncrement={incrementProduct}
                onDecrement={decrementProduct}
                onRemove={removeProduct}
                onClear={() => setCartItems([])}
                whatsappUrl={orderUrl}
              />
            </div>
          </div>
        </section>
        <HowItWorksSection />
        <QrSection />
        <BusinessValueSection />
        <LocationSection />
        <FaqSection />
        <DeveloperPromoSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton hasItems={cartItems.length > 0} url={orderUrl} />
      <MobileCartBar itemCount={itemCount} subtotal={subtotal} whatsappUrl={orderUrl} />
    </>
  );
}
