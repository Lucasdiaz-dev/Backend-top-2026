import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  
  const config = app.get(ConfigService);

  const frontendUrl = config.get<string>("FRONTEND_URL");
  
  app.enableCors({
    origin: frontendUrl,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  });

  const logger = new Logger("Bootstrap");
  
  const port = config.get<number>("PORT") ?? 3002;

  const configSwagger = new DocumentBuilder()
    .setTitle("Catalog API")
    .setDescription("API for the catalog service")
    .setVersion("1.0")
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, configSwagger);
  SwaggerModule.setup("docs", app, document);

  await app.listen(port);

  logger.log(`NestJS + TS catalog listening on http://localhost:${port}`);
}

void bootstrap();
