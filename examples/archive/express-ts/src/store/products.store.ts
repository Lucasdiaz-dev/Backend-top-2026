import type { Product } from "../domain/types.js";

const products: Product[] = [];

export function saveProduct(product: Product): Product {
  products.push(product);
  return product;
}

export function findProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function listProducts(): Product[] {
  return products;
}
