// @ts-nocheck


//Variables y tipos básicos -------------------------------------------------------------
const name: string = "Lucas";
let count: number = 0;
const active: boolean = true;

// TS infiere el tipo si inicializás
const price = 100; // number

// Arrays
const ids: string[] = ["a", "b"];
const scores: number[] = [1, 2, 3];

// Objeto inline
const user: { name: string; age: number } = { name: "Ana", age: 25 };


//Interfaces y types -------------------------------------------------------------
// Interface — forma de un objeto (lo más común para datos)
interface User {
    id: string;
    name: string;
    email?: string; // opcional
  }
  
  // Type — útil para uniones y alias
  type Role = "admin" | "user";
  type UserId = string;
  
  type ApiResult<T> =
    | { ok: true; data: T }
    | { ok: false; error: string };


// Funciones -------------------------------------------------------------
// Clásica
function sum(a: number, b: number): number {
    return a + b;
  }
  
  // Arrow (la más usada en web)
  const sum = (a: number, b: number): number => a + b;
  
  // Sin return
  const logUser = (user: User): void => {
    console.log(user.name);
  };
  
  // Callback
  const numbers = [1, 2, 3];
  const doubled = numbers.map((n) => n * 2);


// Destructuring -------------------------------------------------------------
const user = { id: "1", name: "Ana", age: 25 };

const { name, age } = user;
const { name: userName } = user; // renombrar

const [first, second] = ["a", "b"];

//null y undefined -------------------------------------------------------------
// Puede ser string o null
const title: string | null = null;

// Opcional en interfaces
interface Product {
  name: string;
  description?: string; // string | undefined
}

// Guard
if (!title) return;
// acá TS sabe que title es string

//Arrays -------------------------------------------------------------
// const users: User[] = [...];

users.filter((u) => u.name.startsWith("A"));
users.map((u) => u.name);
users.find((u) => u.id === "1");
users.reduce((acc, u) => acc + 1, 0);

//Async/Await -------------------------------------------------------------
const fetchUser = async (id: string): Promise<User> => {
    const res = await fetch(`/api/users/${id}`);
    if (!res.ok) throw new Error("Failed");
    return res.json();
  };
  
  // Paralelo
  const [user, posts] = await Promise.all([
    fetchUser("1"),
    fetchPosts("1"),
  ]);

  //Modulos -------------------------------------------------------------
  // user.ts
export interface User { id: string; name: string; }
export const formatName = (user: User) => user.name;

// app.ts
import { User, formatName } from "./user";


//React -------------------------------------------------------------
/* 

interface TaskListProps {
    tasks: Task[];
    onDelete: (id: string) => void;
  }
  
  export const TaskList = ({ tasks, onDelete }: TaskListProps) => {
    const [filter, setFilter] = useState("");
  
    return (
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.name}</li>
        ))}
      </ul>
    );
  }; 
  
  */

  //estuctura de proyectos -------------------------------------------------------------
 /*  


 src/
  types/
    user.ts          # tipos compartidos entre varios archivos
    task.ts
  utils/
    formatDate.ts    # funciones puras, sin UI
    api.ts           # fetch, llamadas HTTP
  components/
    TaskList.tsx     # UI
    TaskItem.tsx
  hooks/
    useTasks.ts      # lógica con estado de React
  App.tsx
  main.tsx 
  


  */
