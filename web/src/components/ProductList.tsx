"use client";

import { useState } from "react";
import { api } from "@/app/lib/api";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@/types/product";

type ProductListProps = {
  products: Product[];
  isLoggedIn: boolean;
  onDeleted: () => void;
};

export function ProductList({
  products,
  isLoggedIn,
  onDeleted,
}: ProductListProps) {
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function onDelete(id: string) {
    setError(null);
    setDeletingId(id);
    try {
      await api<Product>(`/products/${id}`, { method: "DELETE" });
      onDeleted();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setDeletingId(null);
    }
  }

  if (products.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="py-10 text-center text-muted-foreground">
          No products
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Card className="py-0">
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {products.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">
                    ${p.price} · stock {p.stock}
                  </p>
                </div>
                {isLoggedIn && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={deletingId === p.id}
                    onClick={() => void onDelete(p.id)}
                  >
                    {deletingId === p.id ? "..." : "Delete"}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
