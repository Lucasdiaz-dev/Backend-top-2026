import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { ProductsModule } from "./products/products.module";
import { ConfigModule } from "@nestjs/config";
import { envValidationSchema } from "./config/env.validation";
import { UsersModule } from "./users/users.module";
import { AuthModule } from "./auth/auth.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    ProductsModule,
    UsersModule,
    AuthModule
  ],
  controllers: [HealthController],
})
export class AppModule {}
