import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import request from "supertest";
import { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import { PrismaService } from "../src/prisma/prisma.service";
import { Role } from "../src/generated/prisma/enums";

describe("Catalog API (e2e)", () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  const suffix = Date.now();
  const adminEmail = `admin-e2e-${suffix}@example.com`;
  const userEmail = `user-e2e-${suffix}@example.com`;
  const password = "password123";

  const createdProductIds: string[] = [];
  const createdEmails = [adminEmail, userEmail];

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    if (createdProductIds.length > 0) {
      await prisma.product.deleteMany({
        where: { id: { in: createdProductIds } },
      });
    }
    await prisma.user.deleteMany({
      where: { email: { in: createdEmails } },
    });
    await app.close();
  });

  describe("Health", () => {
    it("GET /health → 200", async () => {
      await request(app.getHttpServer())
        .get("/health")
        .expect(200)
        .expect({ ok: true, stack: "nestjs-ts", db: "up" });
    });
  });

  describe("Auth", () => {
    it("POST /register → creates USER and returns token", async () => {
      const res = await request(app.getHttpServer())
        .post("/register")
        .send({ email: userEmail, password })
        .expect(201);

      expect(res.body.accessToken).toEqual(expect.any(String));
      expect(res.body.user).toMatchObject({
        email: userEmail,
        role: Role.USER,
      });
    });

    it("POST /register with same email → 409", async () => {
      await request(app.getHttpServer())
        .post("/register")
        .send({ email: userEmail, password })
        .expect(409);
    });

    it("POST /login with wrong password → 401", async () => {
      await request(app.getHttpServer())
        .post("/login")
        .send({ email: userEmail, password: "wrong-password" })
        .expect(401);
    });

    it("POST /login → returns token", async () => {
      const res = await request(app.getHttpServer())
        .post("/login")
        .send({ email: userEmail, password })
        .expect(201);

      expect(res.body.accessToken).toEqual(expect.any(String));
    });
  });

  describe("Products", () => {
    let adminToken: string;
    let userToken: string;
    let productId: string;

    beforeAll(async () => {
      await request(app.getHttpServer())
        .post("/register")
        .send({ email: adminEmail, password })
        .expect(201);

      await prisma.user.update({
        where: { email: adminEmail },
        data: { role: Role.ADMIN },
      });

      const adminLogin = await request(app.getHttpServer())
        .post("/login")
        .send({ email: adminEmail, password })
        .expect(201);
      adminToken = adminLogin.body.accessToken as string;

      const userLogin = await request(app.getHttpServer())
        .post("/login")
        .send({ email: userEmail, password })
        .expect(201);
      userToken = userLogin.body.accessToken as string;
    });

    it("POST /products without token → 401", async () => {
      await request(app.getHttpServer())
        .post("/products")
        .send({ name: "Keyboard", price: 100, stock: 5 })
        .expect(401);
    });

    it("POST /products as USER → 403", async () => {
      await request(app.getHttpServer())
        .post("/products")
        .set("Authorization", `Bearer ${userToken}`)
        .send({ name: "Keyboard", price: 100, stock: 5 })
        .expect(403);
    });

    it("POST /products as ADMIN → 201", async () => {
      const res = await request(app.getHttpServer())
        .post("/products")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ name: "Keyboard", price: 120.5, stock: 10 })
        .expect(201);

      expect(res.body).toMatchObject({
        name: "Keyboard",
        price: 120.5,
        stock: 10,
      });
      expect(res.body.id).toEqual(expect.any(String));

      productId = res.body.id as string;
      createdProductIds.push(productId);
    });

    it("GET /products → lists available products", async () => {
      const res = await request(app.getHttpServer())
        .get("/products")
        .expect(200);

      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.some((p: { id: string }) => p.id === productId)).toBe(
        true,
      );
    });

    it("GET /products/:id → 200", async () => {
      const res = await request(app.getHttpServer())
        .get(`/products/${productId}`)
        .expect(200);

      expect(res.body).toMatchObject({
        id: productId,
        name: "Keyboard",
      });
    });

    it("GET /products/:id unknown → 404", async () => {
      const res = await request(app.getHttpServer())
        .get("/products/does-not-exist")
        .expect(404);

      expect(res.body).toMatchObject({
        statusCode: 404,
        message: "Product not found",
        path: "/products/does-not-exist",
      });
      expect(res.body.timestamp).toEqual(expect.any(String));
      expect(res.body).not.toHaveProperty("stack");
    });

    it("POST /products with invalid body → 400", async () => {
      const res = await request(app.getHttpServer())
        .post("/products")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ name: "Bad", price: -1, stock: 1 })
        .expect(400);

      expect(res.body).toMatchObject({
        statusCode: 400,
        path: "/products",
      });
      expect(res.body.message).toEqual(expect.any(Array));
      expect(res.body.timestamp).toEqual(expect.any(String));
    });

    it("PATCH /products/:id as ADMIN → 200", async () => {
      const res = await request(app.getHttpServer())
        .patch(`/products/${productId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ stock: 3 })
        .expect(200);

      expect(res.body).toMatchObject({
        id: productId,
        stock: 3,
      });
    });

    it("DELETE /products/:id as USER → 403", async () => {
      await request(app.getHttpServer())
        .delete(`/products/${productId}`)
        .set("Authorization", `Bearer ${userToken}`)
        .expect(403);
    });

    it("DELETE /products/:id as ADMIN → 200", async () => {
      const res = await request(app.getHttpServer())
        .delete(`/products/${productId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .expect(200);

      expect(res.body.id).toBe(productId);
      createdProductIds.splice(createdProductIds.indexOf(productId), 1);
    });

    it("GET /products/:id after delete → 404", async () => {
      await request(app.getHttpServer())
        .get(`/products/${productId}`)
        .expect(404);
    });
  });
});
