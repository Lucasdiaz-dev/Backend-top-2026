export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type CreateProductDto = {
  name: string;
  price: number;
  stock: number;
};

export type ProductResponseDto = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

export function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

export function err<T>(error: string): Result<T> {
  return { ok: false, error };
}
