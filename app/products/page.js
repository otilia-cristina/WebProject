"use client";

import useSWR from "swr";
import ProductCard from "../../components/ProductCard";
import Cart from "../../components/Cart";

const fetcher = url => fetch(url).then(res => res.json());

export default function ProductsPage() {
  const { data: products } = useSWR("/api/products", fetcher);
  const { data: cart, mutate } = useSWR("/api/cart", fetcher, { fallbackData: [] });

  const addToCart = async (product_id) => {
    await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id, quantity: 1 }),
    });
    mutate();
  };

  const removeFromCart = async (id) => {
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    mutate();
  };

  const updateQuantity = async (id, quantity) => {
    await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, quantity }),
    });
    mutate();
  };

  const clearCart = async () => {
    await fetch("/api/cart", { method: "DELETE" });
    mutate();
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Magazin MyShop</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products?.map(p => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>

      <Cart
        cart={cart || []}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        clearCart={clearCart}
      />
    </div>
  );
}
