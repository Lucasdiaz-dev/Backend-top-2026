import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { ProductsModule } from "./products/products.module";
import { ConfigModule } from "@nestjs/config";
import { envValidationSchema } from "./config/env.validation";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    ProductsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
