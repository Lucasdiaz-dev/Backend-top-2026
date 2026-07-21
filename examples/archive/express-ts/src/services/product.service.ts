import {
  err,
  ok,
  type CreateProductDto,
  type Product,
  type Result,
} from "../domain/types.js";
import {
  findProductById,
  listProducts,
  saveProduct,
} from "../store/products.store.js";

export class ProductService {
  create(dto: CreateProductDto): Result<Product> {
    if (dto.price < 0 || dto.stock < 0) {
      return err("Invalid price or stock");
    }

    const product: Product = {
      id: "p-" + Date.now(),
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    };

    saveProduct(product);
    return ok(product);
  }

  getById(id: string): Result<Product> {
    const product = findProductById(id);
    if (!product) {
      return err("Product not found");
    }
    return ok(product);
  }

  listAvailable(): Product[] {
    return listProducts().filter((product) => product.stock > 0);
  }
}
