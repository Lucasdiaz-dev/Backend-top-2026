import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { UsersService } from "../users/users.service";
import { LoginDto } from "./dto/login.dto";
import type { UserResponse } from "../users/user.types";

export type AuthResponse = {
  accessToken: string;
  user: UserResponse;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: CreateUserDto): Promise<AuthResponse> {
    const user = await this.usersService.create(dto);
    const accessToken = await this.signToken(user);
    return { accessToken, user };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      // Mismo mensaje si email o password fallan → no filtrás cuál
      throw new UnauthorizedException("Invalid credentials");
    }

    const ok = await this.usersService.validatePassword(
      dto.password,
      user.passwordHash,
    );
    if (!ok) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const userResponse: UserResponse = {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };

    const accessToken = await this.signToken(userResponse);
    return { accessToken, user: userResponse };
  }

  private signToken(user: UserResponse): Promise<string> {
    // sub = subject = id del usuario (convención JWT)
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    return this.jwtService.signAsync(payload);
  }
}