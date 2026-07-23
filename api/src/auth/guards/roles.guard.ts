import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Role } from "../../generated/prisma/enums";
import { ROLES_KEY } from "../decorators/roles.decorator";
import type { JwtPayload } from "./jwt-auth.guard";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // Si la ruta no tiene @Roles(...), no exigimos rol
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user?: JwtPayload }>();
    const user = request.user;

    if (!user) {
      // Sin user = JwtAuthGuard no corrió antes (orden mal)
      throw new ForbiddenException("No authenticated user");
    }

    // Tu JWT tiene role (singular), no roles[]
    const allowed = requiredRoles.includes(user.role);
    if (!allowed) {
      throw new ForbiddenException("Insufficient role");
    }

    return true;
  }
}
