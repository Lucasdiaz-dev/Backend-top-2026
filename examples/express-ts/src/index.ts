import express from "express";
import { productsRouter } from "./routes/products.routes.js";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());
app.get("/health", (_req, res) => {
  res.json({ ok: true, stack: "express-ts" });
});
app.use("/products", productsRouter);

app.listen(port, () => {
  console.log(`Express + TS catalog listening on http://localhost:${port}`);
});
