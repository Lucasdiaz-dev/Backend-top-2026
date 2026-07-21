import {
    ConflictException,
    Injectable,
  } from "@nestjs/common";
  import * as bcrypt from "bcrypt";
  import { CreateUserDto } from "./dto/create-user.dto";
  import { UsersRepository } from "./users.repository";
  import type { User, UserResponse } from "./user.types";
  
  const BCRYPT_ROUNDS = 10;
  
  @Injectable()
  export class UsersService {
    constructor(private readonly usersRepository: UsersRepository) {}
  
    async create(dto: CreateUserDto): Promise<UserResponse> {
      const existing = await this.usersRepository.findByEmail(dto.email);
      if (existing) {
        throw new ConflictException("Email already registered");
      }
  
      const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
  
      const created = await this.usersRepository.create({
        id: "u-" + Date.now(),
        email: dto.email,
        passwordHash,
        // role: default USER en Prisma; no hace falta pasarlo
      });
  
      return this.toResponse(created);
    }
  
    async findByEmail(email: string): Promise<User | null> {
      return this.usersRepository.findByEmail(email);
    }
  
    async findById(id: string): Promise<User | null> {
      return this.usersRepository.findById(id);
    }
  
    /** Para login (paso 3): compara plain vs hash */
    async validatePassword(
      plainPassword: string,
      passwordHash: string,
    ): Promise<boolean> {
      return bcrypt.compare(plainPassword, passwordHash);
    }
  
    private toResponse(user: User): UserResponse {
      return {
        id: user.id,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      };
    }
  }