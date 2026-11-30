/** Thin client for the PHP backend in public/api/. */

export class ApiError extends Error {
  status: number;
  fields: Record<string, string>;
  constructor(message: string, status: number, fields: Record<string, string> = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export async function apiRequest<T>(
  path: string,
  options: { method?: "GET" | "POST"; body?: unknown; csrf?: string } = {},
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/${path}`, {
      method: options.method ?? (options.body ? "POST" : "GET"),
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.csrf ? { "X-CSRF-Token": options.csrf } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError("Couldn't reach our server. Check your connection and try again.", 0);
  }

  let data: { ok?: boolean; error?: string; fields?: Record<string, string> } & Record<string, unknown> = {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON response: backend missing or misconfigured.
  }
  if (!res.ok || data.ok === false) {
    throw new ApiError(data.error || "Something went wrong. Please try again.", res.status, data.fields ?? {});
  }
  return data as T;
}

export interface OrderRequest {
  product_id: string;
  roast: string;
  size: string;
  grind: string;
  quantity: number;
  customer_type: "retail" | "wholesale";
  name: string;
  phone: string;
  email: string;
  business_name: string;
  address: string;
  city: string;
  notes: string;
  website: string; // honeypot — must stay empty
}

export const submitOrder = (order: OrderRequest) =>
  apiRequest<{ ok: true; reference: string; whatsapp: string }>("order.php", { body: order });

export type MessageType = "general" | "wholesale" | "green" | "custom_roast";

export interface ContactRequest {
  type: MessageType;
  name: string;
  email: string;
  phone: string;
  business_name: string;
  message: string;
  details: Record<string, string>;
  website: string;
}

export const submitContact = (msg: ContactRequest) =>
  apiRequest<{ ok: true; reference: string }>("contact.php", { body: msg });
