import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import type { Product, ProductResponseDto } from "./product.types";
import { ProductsRepository } from "./products.repository";

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  create(dto: CreateProductDto): ProductResponseDto {
    const product: Product = {
      id: "p-" + Date.now(),
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    };

    this.productsRepository.create(product);
    return this.toResponse(product);
  }

  findOne(id: string): ProductResponseDto {
    const product = this.productsRepository.findOne(id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    return this.toResponse(product);
  }

  listAvailable(): ProductResponseDto[] {
    return this.productsRepository
      .findAll()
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

  update(id: string, dto: UpdateProductDto): ProductResponseDto {
    const product = this.productsRepository.findOne(id);
    if (!product) throw new NotFoundException("Product not found");

    if (dto.name !== undefined) product.name = dto.name;
    if (dto.price !== undefined) {
      product.price = dto.price;
    }
    if (dto.stock !== undefined) {
      product.stock = dto.stock;
    }

    return this.toResponse(product);
  }

  delete(id: string): ProductResponseDto {
    const product = this.productsRepository.delete(id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }

    return this.toResponse(product);
  }
}
