import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import type { Product, ProductResponseDto } from "./product.types";
import { ProductsRepository } from "./products.repository";

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async create(dto: CreateProductDto): Promise<ProductResponseDto> {
    const product: Product = {
      id: "p-" + Date.now(),
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    };

    const created = await this.productsRepository.create(product);

    return this.toResponse(created);
  }

  async findOne(id: string): Promise<ProductResponseDto> {
    const product = await this.productsRepository.findOne(id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    return this.toResponse(product);
  }

  async listAvailable(): Promise<ProductResponseDto[]> {
    const products = await this.productsRepository.findAll();

    return products
      .filter((product) => product.stock > 0)
      .map((product) => this.toResponse(product));
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const existing = await this.productsRepository.findOne(id);
    if (!existing) throw new NotFoundException("Product not found");

    const updated = await this.productsRepository.update(id, {
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    });

    return this.toResponse(updated);
  }

  async delete(id: string): Promise<ProductResponseDto> {
    const product = await this.productsRepository.delete(id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }

    return this.toResponse(product);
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
