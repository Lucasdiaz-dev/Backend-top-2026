"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/app/lib/api";
import { clearToken, getToken } from "@/app/lib/auth";
import { AuthHeader } from "@/components/AuthHeader";
import { CreateProductForm } from "@/components/CreateProductForm";
import { ProductList } from "@/components/ProductList";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    setIsLoggedIn(Boolean(getToken()));
    void loadProducts();
  }, []);

  function onLogout() {
    clearToken();
    setIsLoggedIn(false);
    router.push("/login");
  }

  return (
    <main className="min-h-full flex-1 bg-zinc-100 px-4 py-8">
      <div className="mx-auto w-full max-w-2xl">
        <AuthHeader isLoggedIn={isLoggedIn} onLogout={onLogout} />

        {isLoggedIn ? (
          <CreateProductForm onCreated={() => void loadProducts()} />
        ) : (
          <Card className="mb-6">
            <CardContent className="text-sm text-muted-foreground">
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: "link" }),
                  "h-auto p-0",
                )}
              >
                Logueate
              </Link>{" "}
              para crear o borrar productos.
            </CardContent>
          </Card>
        )}

        {loading && (
          <p className="text-sm text-muted-foreground">Loading products...</p>
        )}
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {!loading && !error && (
          <ProductList
            products={products}
            isLoggedIn={isLoggedIn}
            onDeleted={() => void loadProducts()}
          />
        )}
      </div>
    </main>
  );
}
