import { Injectable } from "@nestjs/common";
import { Product } from "./product.types";

@Injectable()
export class ProductsRepository {
  private readonly products: Product[] = [];

  create(product: Product) {
    this.products.push(product);
    return product;
  }

  findOne(id: string) {
    const product = this.products.find((item) => item.id === id);
    return product;
  }

  findAll(): Product[] {
    return this.products;
  }

  delete(id: string): Product | undefined {
    const index = this.products.findIndex((item) => item.id === id);

    if(index === -1){
        return undefined;
    }
    
    const product = this.products.splice(index, 1)[0]!;

    return product;
  }
}
