import { Router } from "express";
import type { Product, ProductResponseDto, Result } from "../domain/types.js";
import { ProductService } from "../services/product.service.js";

const service = new ProductService();

function toHttpBody(result: Result<Product>): ProductResponseDto | { error: string } {
  if (result.ok) {
    return {
      id: result.data.id,
      name: result.data.name,
      price: result.data.price,
      stock: result.data.stock,
    };
  }
  return { error: result.error };
}

export const productsRouter = Router();

productsRouter.post("/", (req, res) => {
  const { name, price, stock } = req.body as {
    name?: unknown;
    price?: unknown;
    stock?: unknown;
  };

  if (
    typeof name !== "string" ||
    typeof price !== "number" ||
    typeof stock !== "number"
  ) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }

  const result = service.create({ name, price, stock });
  if (!result.ok) {
    res.status(400).json(toHttpBody(result));
    return;
  }

  res.status(201).json(toHttpBody(result));
});

productsRouter.get("/", (_req, res) => {
  const products = service.listAvailable().map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  }));
  res.json(products);
});

productsRouter.get("/:id", (req, res) => {
  const id = req.params.id;
  if (!id) {
    res.status(400).json({ error: "Missing id" });
    return;
  }

  const result = service.getById(id);
  if (!result.ok) {
    res.status(404).json(toHttpBody(result));
    return;
  }

  res.json(toHttpBody(result));
});
