/**
 * Flow 01 — Product catalog (connect the dots)
 *
 * How to train (with the agent):
 * 1. Read ONE step consigna.
 * 2. Implement / fix the broken starter.
 * 3. Ask for review.
 * 4. When OK → explain the flow in your own words.
 * 5. Then next step. At the end: `npm run check`
 *
 * Identifiers in English. Comments can be Spanish.
 */

// =============================================================================
// STEP 1 — Domain + DTOs
// =============================================================================

// TODO: Product en el dominio: id, name, price (number), stock (number)
type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

// TODO: CreateProductDto: name, price, stock (sin id — el sistema lo asigna)
interface CreateProductDto {
  name: string;
  price: number;
  stock: number;
}

// TODO: ProductResponseDto: igual que Product (id + name + price + stock), todos tipados
interface ProductResponseDto {
  id: string;
  name: string;
  price: number;
  stock: number;
}

// =============================================================================
// STEP 2 — Result<T>
// =============================================================================

// TODO: Discriminated union Result<T>:
//       éxito → ok: true + data: T
//       error → ok: false + error: string
type Result<T> = { ok: true; data: T } | { ok: false; error: string };

function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

function err<T>(error: string): Result<T> {
  return { ok: false, error };
}

// =============================================================================
// STEP 3 — In-memory store
// =============================================================================

// TODO: Array mutable de Product. Empezá vacío.
const products: Product[] = [];

// TODO: Agregá el product al store. Devolvé el mismo product.
function saveProduct(product: Product): Product {
  products.push(product);
  return product;
}

// TODO: Buscá por id. Devolvé Product | undefined (find).
function findProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

// =============================================================================
// STEP 4 — ProductService (class)
// =============================================================================

class ProductService {
  // TODO: create(dto):
  //  - si price < 0 o stock < 0 → err("Invalid price or stock")
  //  - si no → armá Product con id "p-" + Date.now(), guardalo, devolvè ok(product)
  create(dto: CreateProductDto): Result<Product> {
    if (dto.price < 0 || dto.stock < 0) {
      return err("Invalid price or stock");
    }

    const p: Product = {
      id: "p-" + Date.now(),
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
    };

    saveProduct(p);

    return ok(p);
  }

  // TODO: getById(id):
  //  - si no existe → err("Product not found")
  //  - si existe → ok(product)
  getById(id: string): Result<Product> {
    const p: Product | undefined = findProductById(id);
    if (p) {
      return ok(p);
    }
    return err("Product not found");
  }

  // TODO: listAvailable():
  //  - solo products con stock > 0 (filter)
  listAvailable(): Product[] {
    return products.filter((p) => p.stock > 0);
  }
}

// =============================================================================
// STEP 5 — "Controller" helpers
// =============================================================================

// TODO: Si result es ok → ProductResponseDto (mapeá los campos).
//       Si es error → devolvé el string del error.
//       Narrowing sin !
function toHttpResponse(result: Result<Product>): ProductResponseDto | string {
  if(result.ok){
    return {
      id: result.data.id,
      name: result.data.name,
      price: result.data.price,
      stock: result.data.stock
    }
  }

  return result.error
}

// TODO: names de todos los products disponibles (listAvailable + map)
function availableNames(service: ProductService): string[] {
  return service.listAvailable().map((p) => p.name)
}

// =============================================================================
// AUTO-CHECKS (no editar)
// =============================================================================

const service = new ProductService();

const created: Result<Product> = service.create({
  name: "Keyboard",
  price: 100,
  stock: 3,
});

const createdInvalid: Result<Product> = service.create({
  name: "Bad",
  price: -1,
  stock: 1,
});

const _createdData: Product = created.ok
  ? created.data
  : { id: "", name: "", price: 0, stock: 0 };

const _invalidError: string = createdInvalid.ok
  ? ""
  : createdInvalid.error;

const byId: Result<Product> = service.getById(_createdData.id);
const _byIdData: Product = byId.ok
  ? byId.data
  : { id: "", name: "", price: 0, stock: 0 };

const missing: Result<Product> = service.getById("missing-id");
const _missingError: string = missing.ok ? "" : missing.error;

const httpOk = toHttpResponse(created);
const httpErr = toHttpResponse(missing);
const _httpUnion: ProductResponseDto | string = httpOk;
const _httpUnionErr: ProductResponseDto | string = httpErr;

const _httpDto: ProductResponseDto =
  typeof httpOk === "string"
    ? { id: "", name: "", price: 0, stock: 0 }
    : httpOk;
const _dtoName: string = _httpDto.name;
const _dtoPrice: number = _httpDto.price;
const _dtoStock: number = _httpDto.stock;

const names: string[] = availableNames(service);
const _list: Product[] = service.listAvailable();

void [
  products,
  saveProduct,
  findProductById,
  service,
  created,
  createdInvalid,
  byId,
  missing,
  httpOk,
  httpErr,
  names,
  _list,
  _createdData,
  _invalidError,
  _byIdData,
  _missingError,
  _httpUnion,
  _httpUnionErr,
  _httpDto,
  _dtoName,
  _dtoPrice,
  _dtoStock,
];
