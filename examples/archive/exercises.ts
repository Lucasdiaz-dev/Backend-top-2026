/**
 * TypeScript drills — complete every TODO until `npm run check` passes with 0 errors.
 *
 * Goal: seal the syntax (like you did with Java) so you think about *what*, not *how*.
 *
 * How to train:
 * 1. Work top to bottom, one section at a time.
 * 2. Fix the red errors / wrong starter values.
 * 3. Stuck? Peek at cheatsheet.ts, close it, rewrite from memory.
 * 4. After a section: `npm run check`
 *
 * Identifiers in English. Comments can be Spanish.
 */

// =============================================================================
// 1) VARIABLES
// =============================================================================

 // TODO: tipar string = "Lucas"
const fullName: string = "Lucas";

 // TODO: tipar number = 25
let age: number = 25;

 // TODO: tipar boolean = true
const isActive: boolean = true;

 // TODO: SIN anotación, valor 99.9 (que TS infiera number)
const price = 99.9;

 // =============================================================================
 // 2) ARRAYS
 // =============================================================================

 // TODO: string[]
const tags: string[] = ["ts", "js", "node"];

 // TODO: number[]
const scores: number[] = [10, 8, 9];

 // =============================================================================
 // 3) OBJECT INLINE
 // =============================================================================

 // TODO: { name: string; price: number }
const product: { name: string; price: number } = {
  name: "Book",
  price: 20,
};

 // =============================================================================
 // 4) INTERFACE
 // =============================================================================

 // TODO: id: string; name: string; email?: string
interface User {
  id: string;
  name: string;
  email?: string
}

 // TODO: ana CON email, bob SIN email
const ana: User = {id: "1", name: "Ana", email: "ana@gmail.com"};
const bob: User = {id: "2", name: "Bob"};

 // =============================================================================
 // 5) TYPE + UNION
 // =============================================================================

 // TODO: "admin" | "editor" | "viewer"
type Role = "admin" | "editor" | "viewer";

const myRole: Role = "editor";

 // TODO: type UserId = string
type UserId = string;

const userId: UserId = "u-1";

 // =============================================================================
 // 6) DTOs
 // =============================================================================

 // TODO: name + email (strings)
interface CreateUserDto {
  name: string, 
  email: string
}

 // TODO: id, name, email, createdAt (strings)
interface UserResponseDto {
  id: string,
  name: string,
  email: string,
  createdAt: string
}

const payload: CreateUserDto = {
  name: "Ana",
  email: "ana@mail.com",
};

 // =============================================================================
 // 7) FUNCTIONS
 // =============================================================================

 // TODO: return a + b
function add(a: number, b: number): number {
  return a + b;
}

 // TODO: arrow → a * b
const multiply = (a: number, b: number): number => a * b;

 // TODO: `Hello, ${name}`
function greet(name: string): string {
  return `Hello, ${name}`;
}

 // TODO: console.log(message)
 function logMessage(message: string): void {
   console.log(message);
 }

 // =============================================================================
 // 8) FUNCTIONS + TYPES
 // =============================================================================

 // TODO: return user.name
function getDisplayName(user: User): string {
  return user.name;
}

 // TODO: { id, name: dto.name, email: dto.email, createdAt: "2026-01-01" }
function toResponseDto(id: string, dto: CreateUserDto): UserResponseDto {
  return {
    id, 
    name: dto.name,
    email: dto.email,
    createdAt: "2026-01-01"
  };
}

 // =============================================================================
 // 9) NULL
 // =============================================================================

 // TODO: string | null
type Title = string | null;

let title: Title = null;

 // TODO: null → 0, else → value.length  (sin ! )
function lengthOrZero(value: string | null): number {
  if(value == null){
    return 0;
  }else return value.length;
}
 // =============================================================================
 // 10) ARRAY METHODS
 // =============================================================================

const numbers = [1, 2, 3, 4, 5];

 // TODO: * 2
const doubled: number[] = numbers.map((n) => (n * 2));

 // TODO: solo pares
const evens: number[] = numbers.filter((n) => n % 2 === 0);

 // TODO: suma
const total: number = numbers.reduce((acc, n) => acc + n, 0);

const users: User[] = [
  { id: "1", name: "Ana", email: "ana@mail.com" },
  { id: "2", name: "Bob" },
];

 // TODO: array de names
const names: string[] = users.map((u) => u.name);

 // TODO: solo los que tienen email
const withEmail: User[] = users.filter((u) => u.email !== undefined);

 // TODO: id === "1"
const found: User | undefined = users.find((u) => u.id === "1");

 // =============================================================================
 // 11) DESTRUCTURING
 // =============================================================================

const person = { id: "p1", name: "Sam", age: 30 };

// TODO: const { name: extractedName, age: personAge } = person

//const extractedName: string = person.name;
//const personAge: number = person.age as unknown as number;

const { name: extractedName, age: personAge } = person;

 // TODO: const { name: personName } = person
//const personName: string = person.id;
const {name: personName } = person;

const letters = ["a", "b", "c"];

 // TODO: const [first, second] = letters
//const first: string = letters[2] ?? "";
//const second: string = letters[0] ?? "";

const [first = "", second= ""] = letters;

 // =============================================================================
 // 12) Result<T>
 // =============================================================================

 // TODO:
 // type Result<T> =
 //   | { ok: true; data: T }
 //   | { ok: false; error: string }
//type Result<T> = { ok: boolean; data?: T; error?: string };

type Result<T> = 
  | {ok: true; data: T}
  | {ok: false; error: string}

function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

function err<T>(error: string): Result<T> {
  return { ok: false, error };
}

 // TODO: narrowing — if result.ok → data.name else → error
function unwrapUser(result: Result<User>): string {
  if(result.ok){
    return result.data.name;
  }else return result.error;
}

 // =============================================================================
 // 13) CONST OBJECT (no enum)
 // =============================================================================

 // TODO: valores "pending" | "done" | "failed"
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

 // TODO: private count = 0; increment(); getValue()
class Counter {
  private count = 0;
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
