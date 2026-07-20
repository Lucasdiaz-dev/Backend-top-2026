/**
 * TypeScript drills v2 — consignas only (no solution in the TODOs).
 *
 * How to train (with the agent):
 * 1. Read the consigna for one block.
 * 2. Implement / fix the broken starter.
 * 3. Ask for a review: OK or what to fix (no free full answers unless stuck).
 * 4. When that block is correct → explain out loud what it does:
 *    inputs, outputs, why that type, control flow. Goal: understanding, not memorizing.
 * 5. After a section (or when ready): `npm run check`
 *
 * Identifiers in English. Comments can be Spanish.
 */

// =============================================================================
// 1) VARIABLES
// =============================================================================

// TODO: Constante tipada como texto. Valor inicial: "Lucas"
const fullName: string = "Lucas";

// TODO: Variable tipada como número. Valor inicial: 25
let age: number = 25;

// TODO: Constante tipada como booleano. Valor inicial: true
const isActive: boolean = true;

// TODO: Constante SIN anotación de tipo, valor 99.9 (que TypeScript infiera number)
const price = 99.9;

// =============================================================================
// 2) ARRAYS
// =============================================================================

// TODO: Array solo de strings (ej. lenguajes / tags)
const tags: string[] = ["php", "java", "ruby"];

// TODO: Array solo de numbers (ej. puntajes)
const scores: number[] = [10, 8, 9];

// =============================================================================
 // 3) OBJECT INLINE
// =============================================================================

// TODO: Objeto tipado inline con name (string) y price (number). Valores: "Book", 20
const product: { name: string; price: number } = {
  name: "Book",
  price: 20,
};

// =============================================================================
 // 4) INTERFACE
// =============================================================================

// TODO: Interface User con id y name obligatorios (string), email opcional (string)
interface User {
  id: string;
  name: string;
  email?: string;
}

// TODO: ana debe incluir email; bob no debe incluir email
const ana: User = { id: "1", name: "Ana", email: "ana@gmail.com"};
const bob: User = { id: "2", name: "Bob" };

// =============================================================================
// 5) TYPE + UNION
// =============================================================================

// TODO: Alias Role = solo uno de estos literales: admin, editor, viewer
type Role = "admin" | "editor" | "viewer";

const myRole: Role = "admin";

// TODO: Alias UserId que represente un id de usuario como string
type UserId = string;

const userId: UserId = "1";

// =============================================================================
 // 6) DTOs
// =============================================================================

 // TODO: DTO de entrada para crear usuario: name y email (ambos string)
interface CreateUserDto {
  name: string;
  email: string;
}

 // TODO: DTO de respuesta: id, name, email, createdAt (todos string)
interface UserResponseDto {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

const payload: CreateUserDto = {
  name: "Lucas",
  email: "lucasdz.dev@gmail.com"
};

// =============================================================================
 // 7) FUNCTIONS
 // =============================================================================

 // TODO: Función que recibe dos numbers y devuelve su suma (number)
function add(a: number, b: number): number {
  return a + b;
}

 // TODO: Arrow function que recibe dos numbers y devuelve su producto (number)
const multiply = (a: number, b: number): number => a * b;

 // TODO: Función que recibe un name (string) y devuelve un saludo "Hello, <name>"
function greet(name: string): string {
  return `Hello, ${name}`;
}

 // TODO: Función que recibe un message (string), lo imprime en consola, no retorna valor útil
function logMessage(message: string): void {
  console.log(message);
}

// =============================================================================
 // 8) FUNCTIONS + TYPES
 // =============================================================================

 // TODO: Recibe un User y devuelve el string que se usa para mostrar su nombre
function getDisplayName(user: User): string {
  return user.name;
}

 // TODO: Convierte CreateUserDto + un id en UserResponseDto.
 //       createdAt debe ser la fecha fija "2026-01-01"
function toResponseDto(id: string, dto: CreateUserDto): UserResponseDto {
  return {
    id, 
    name: dto.name,
    email: dto.email,
    createdAt: "2026-01-01"
  }
}

// =============================================================================
 // 9) NULL
 // =============================================================================

 // TODO: Alias Title = puede ser string o null. Inicializá title en null
type Title = string | null;

let title: Title = null;

 // TODO: Si value es null → devolvés 0; si no → devolvés su length.
 //       Sin usar non-null assertion (!)
function lengthOrZero(value: Title): number {
  if(value === null){
    return 0;
  }else return value.length
}

// =============================================================================
 // 10) ARRAY METHODS
 // =============================================================================

const numbers = [1, 2, 3, 4, 5];

 // TODO: Nuevo array donde cada número de numbers está duplicado
const doubled: number[] = numbers.map((n) => n * 2);

 // TODO: Solo los números pares de numbers
const evens: number[] = numbers.filter((n) => n % 2 === 0);

 // TODO: Suma total de todos los elementos de numbers
const total: number = numbers.reduce((acc, n) => acc + n, 0);

const users: User[] = [
  { id: "1", name: "Ana", email: "ana@mail.com" },
  { id: "2", name: "Bob" },
];

 // TODO: Array solo con los names de users
const names: string[] = users.map((u) => u.name);

 // TODO: Solo los users que tienen email definido
const withEmail: User[] = users.filter((u) => u.email !== undefined);

 // TODO: El user cuyo id es "1" (o undefined si no estuviera)
const found: User | undefined = users.find((u) => u.id === "1");

// =============================================================================
 // 11) DESTRUCTURING
 // =============================================================================

const person = { id: "p1", name: "Sam", age: 30 };

 // TODO: Con destructuring, sacá de person: name → extractedName, age → personAge
//const extractedName: string = person.id;
//const personAge: number = person.id as unknown as number;

const { name: extractedName, age: personAge } = person;

 // TODO: Con destructuring, sacá name de person renombrado a personName
//const personName: string = person.id;

const { name: personName } = person;

const letters = ["a", "b", "c"];

 // TODO: Con destructuring de array, primera letra → first, segunda → second
 //       (cuidado: con noUncheckedIndexedAccess pueden ser string | undefined)
//const first: string = letters[2] ?? "";
//const second: string = letters[0] ?? "";

const [first = "", second = ""] = letters;

// =============================================================================
 // 12) Result<T>
 // =============================================================================

 // TODO: Discriminated union genérica Result<T>:
 //       - éxito: ok true + data T
 //       - error: ok false + error string
 //       (no uses un solo objeto con campos opcionales)
type Result<T> = 
  | { ok: true; data: T }
  | { ok: false; error: string }

function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

function err<T>(error: string): Result<T> {
  return { ok: false, error };
}

 // TODO: Si result es éxito → devolvés data.name; si es error → devolvés el error.
 //       Usá narrowing (if sobre ok), sin !
function unwrapUser(result: Result<User>): string {

  return result.ok ? result.data.name : result.error
}

// =============================================================================
 // 13) CONST OBJECT (no enum)
 // =============================================================================

 // TODO: Objeto Status as const con claves Pending/Done/Failed
 //       y valores literales en minúscula: pending, done, failed.
 //       El type Status debe ser la unión de esos valores.
 //       currentStatus debe ser un Status válido (ej. pending)
const Status = {
  Pending: "pending",
  Done: "done",
  Failed: "failed",
} as const;

type Status = (typeof Status)[keyof typeof Status];

const currentStatus: Status = "pending";

// =============================================================================
 // 14) CLASS
 // =============================================================================

 // TODO: Clase Counter con count privado iniciando en 0,
 //       increment() que suma 1, getValue() que devuelve el número actual
class Counter {
  private count: number = 0;
  getValue(): number {
    return this.count;
  }

  increment(): void {
    this.count++;
  }
}

// =============================================================================
 // AUTO-CHECKS (no editar) — cuando todo compile, ganaste
 // =============================================================================

const _s: string = fullName;
const _n: number = age;
const _b: boolean = isActive;
const _p: number = price;
const _t: string[] = tags;
const _sc: number[] = scores;
const _pr: { name: string; price: number } = product;
const _r: "admin" | "editor" | "viewer" = myRole;
const _uid: string = userId;
const _pay: CreateUserDto = payload;
const _add: number = add(1, 2);
const _mul: number = multiply(2, 3);
const _gr: string = greet("Lucas");
logMessage("hi");
const _dn: string = getDisplayName(ana);
const _dto: UserResponseDto = toResponseDto("1", payload);
const _title: null = title;
const _len: number = lengthOrZero(null);
const _d: number[] = doubled;
const _e: number[] = evens;
const _tot: number = total;
const _names: string[] = names;
const _we: User[] = withEmail;
const _f: User | undefined = found;
const _ok: Result<User> = ok(ana);
const _err: Result<User> = err("boom");
const _uw: string = unwrapUser(ok(ana));
const _st: "pending" | "done" | "failed" = currentStatus;
const _c = new Counter();
_c.increment();
const _cv: number = _c.getValue();
const _en: string = extractedName;
const _pa: number = personAge;
const _pn: string = personName;
const _f1: string = first;
const _f2: string = second;

void [
  _s,
  _n,
  _b,
  _p,
  _t,
  _sc,
  _pr,
  ana,
  bob,
  _r,
  _uid,
  _pay,
  _add,
  _mul,
  _gr,
  _dn,
  _dto,
  _title,
  _len,
  _d,
  _e,
  _tot,
  _names,
  _we,
  _f,
  _ok,
  _err,
  _uw,
  _st,
  _cv,
  _en,
  _pa,
  _pn,
  _f1,
  _f2,
];
