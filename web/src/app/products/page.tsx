"use client";
import { api } from "../lib/api";

import { useEffect, useState, FormEvent } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      setProducts(await api<Product[]>("/products"));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadProducts();
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    try {
      await api<Product>("/products", {
        method: "POST",
        body: JSON.stringify({
          name,
          price: Number(price),
          stock: Number(stock),
        }),
      });
      setName("");
      setPrice("");
      setStock("");
      await loadProducts();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed";
      // 401 → no hay token / login; 403 → no sos ADMIN
      setFormError(msg);
    }
  }

  useEffect(() => {
    api<Product[]>("/products")
      .then(setProducts)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Failed to load");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (products.length === 0) return <p>No products</p>;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <form onSubmit={onCreate} className="flex flex-col gap-2 max-w-sm mb-6">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required className="border p-2" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" type="number" min={0} step="0.01" required className="border p-2" />
      <input value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Stock" type="number" min={0} required className="border p-2" />
      <button type="submit" className="border p-2">Create</button>

      {formError && <p className="text-red-600">{formError}</p>}
      
      </form>

      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id}>
            {p.name} — ${p.price} (stock: {p.stock})
          </li>
        ))}
      </ul>
    </main>
  );
}
