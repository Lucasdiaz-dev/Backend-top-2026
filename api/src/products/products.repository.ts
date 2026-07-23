import { Injectable } from "@nestjs/common";
import { Product } from "./product.types";
import { PrismaService } from "../prisma/prisma.service";
import { UpdateProductDto } from "./dto/update-product.dto";

@Injectable()
export class ProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {name: string, price: number, stock: number}) {
    return this.prisma.product.create( { data } );
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    return product;
  }

  async findAll(): Promise<Product[]> {
    return await this.prisma.product.findMany();
  }

  async delete(id: string): Promise<Product | undefined> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) return undefined;

    return await this.prisma.product.delete({ where: { id } });
  }

  async update(id: string, data: {name?: string, price?: number, stock?: number}): Promise<Product> {
    return this.prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        price: data.price,
        stock: data.stock,
      },
    });
  }
}
