import {
  BadRequestException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import type { Product, ProductResponseDto } from "./product.types";

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [];

  create(dto: CreateProductDto): ProductResponseDto {
    if (
      typeof dto.name !== "string" ||
      typeof dto.price !== "number" ||
      typeof dto.stock !== "number"
    ) {
      throw new BadRequestException("Invalid body");
    }

    if (dto.price < 0 || dto.stock < 0) {
      throw new BadRequestException("Invalid price or stock");
    }

    const product: Product = {
      id: "p-" + Date.now(),
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    };

    this.products.push(product);
    return this.toResponse(product);
  }

  findOne(id: string): ProductResponseDto {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    return this.toResponse(product);
  }

  listAvailable(): ProductResponseDto[] {
    return this.products
      .filter((product) => product.stock > 0)
      .map((product) => this.toResponse(product));
  }

  private toResponse(product: Product): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    };
  }
}
