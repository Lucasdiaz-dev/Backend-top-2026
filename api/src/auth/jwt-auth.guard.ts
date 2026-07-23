import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from "@nestjs/common";
  import { JwtService } from "@nestjs/jwt";
  import { Request } from "express";
  import { Role } from "../generated/prisma/enums";
  
  /** Lo que metemos en el token al hacer login/register */
  export type JwtPayload = {
    sub: string;
    email: string;
    role: Role;
  };
  
  @Injectable()
  export class JwtAuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) {}
  
    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest<Request>();
      const token = this.extractTokenFromHeader(request);
  
      if (!token) {
        throw new UnauthorizedException("Missing bearer token");
      }
  
      try {
        const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
        // Así el controller puede leer req.user después
        (request as Request & { user: JwtPayload }).user = payload;
      } catch {
        throw new UnauthorizedException("Invalid or expired token");
      }
  
      return true;
    }
  
    private extractTokenFromHeader(request: Request): string | undefined {
      // Header típico: "Authorization: Bearer eyJhbGciOi..."
      const [type, token] = request.headers.authorization?.split(" ") ?? [];
      return type === "Bearer" ? token : undefined;
    }
  }