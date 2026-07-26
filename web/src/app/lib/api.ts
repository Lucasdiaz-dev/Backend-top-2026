import { getToken } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function messageForStatus(status: number): string {
  if (status === 401) return "Tenés que loguearte";
  if (status === 403) return "No tenés permiso";
  if (status === 400) return "Datos inválidos";
  if (status === 409) return "Ya existe";
  return `Error HTTP ${status}`;
}

export async function api<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const token = getToken();

  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new ApiError(res.status, messageForStatus(res.status));
  }

  return res.json() as Promise<T>;
}
