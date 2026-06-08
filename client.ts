/**
 * Base API client with X-Internal-API-Key authentication.
 *
 * The backend reads the key from the `X-Internal-API-Key` header and does a
 * constant-time compare against INTERNAL_API_KEY (api/src/common/security/api_key.py).
 *
 * Config is read from environment variables (.env / process.env):
 *   API_BASE_URL    — backend base URL, e.g. http://localhost:5000
 *   API_KEY         — value of INTERNAL_API_KEY from the backend .env
 *   SUBSCRIPTION_ID — subscription/tenant ID to scope all requests
 *   USER_ID         — user ID required by the backend
 *
 * Usage (manual config):
 *   const client = createClient({
 *     baseUrl: process.env.API_BASE_URL ?? '',
 *     apiKey:  process.env.API_KEY ?? '',
 *     subscriptionId: Number(process.env.SUBSCRIPTION_ID),
 *   });
 *
 * Usage (auto-reads from process.env):
 *   const client = createDefaultClient();
 */

export interface ClientConfig {
  /** Backend base URL, e.g. "http://localhost:5000" */
  baseUrl: string;
  /** Value sent as X-Internal-API-Key header — must match INTERNAL_API_KEY in backend .env */
  apiKey: string;
  /** subscription_id to scope all requests (every endpoint requires this) */
  subscriptionId: number;
  /** user_id required by the backend when authenticating via API key */
  userId: number;
}

export class ApiError extends Error {
  readonly status: number;
  readonly detail: unknown;
  constructor(
    status: number,
    detail: unknown,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

export class ApiClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  readonly subscriptionId: number;
  readonly userId: number;

  constructor(config: ClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, "");
    this.apiKey = config.apiKey;
    this.subscriptionId = config.subscriptionId;
    this.userId = config.userId;
  }

  private buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
    // Support both absolute (http://host) and relative (empty string) base URLs.
    const base = this.baseUrl || (typeof window !== "undefined" ? window.location.origin : "http://localhost");
    const url = new URL(`${base}${path}`);
    // Always include subscription_id and user_id — required by every endpoint
    url.searchParams.set("subscription_id", String(this.subscriptionId));
    url.searchParams.set("user_id", String(this.userId));
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }
    return url.toString();
  }

  private headers(extra?: Record<string, string>): HeadersInit {
    return {
      "Content-Type": "application/json",
      "X-Internal-API-Key": this.apiKey,
      ...extra,
    };
  }

  async get<T>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const res = await fetch(this.buildUrl(path, params), {
      method: "GET",
      headers: this.headers(),
    });
    return this.handleResponse<T>(res);
  }

  async post<T>(path: string, body?: unknown, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const res = await fetch(this.buildUrl(path, params), {
      method: "POST",
      headers: this.headers(),
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    return this.handleResponse<T>(res);
  }

  async put<T>(path: string, body?: unknown, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const res = await fetch(this.buildUrl(path, params), {
      method: "PUT",
      headers: this.headers(),
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    return this.handleResponse<T>(res);
  }

  async patch<T>(path: string, body?: unknown, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const res = await fetch(this.buildUrl(path, params), {
      method: "PATCH",
      headers: this.headers(),
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    return this.handleResponse<T>(res);
  }

  async delete<T>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const res = await fetch(this.buildUrl(path, params), {
      method: "DELETE",
      headers: this.headers(),
    });
    return this.handleResponse<T>(res);
  }

  private async handleResponse<T>(res: Response): Promise<T> {
    if (!res.ok) {
      let detail: unknown;
      try {
        detail = await res.json();
      } catch {
        detail = await res.text();
      }
      throw new ApiError(res.status, detail, `HTTP ${res.status}: ${res.statusText}`);
    }
    // 204 No Content
    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
  }
}

/** Factory to create a configured ApiClient instance */
export function createClient(config: ClientConfig): ApiClient {
  return new ApiClient(config);
}

/**
 * Creates an ApiClient pre-configured from environment variables.
 * Reads API_BASE_URL, API_KEY, SUBSCRIPTION_ID, USER_ID from process.env
 */
export function createDefaultClient(): ApiClient {
  const baseUrl = process.env.API_BASE_URL ?? '';
  const apiKey = process.env.API_KEY;
  const subscriptionId = Number(process.env.SUBSCRIPTION_ID);
  const userId = Number(process.env.USER_ID);

  if (!apiKey) throw new Error("API_KEY is not set in environment");
  if (!subscriptionId) throw new Error("SUBSCRIPTION_ID is not set in environment");
  if (!userId) throw new Error("USER_ID is not set in environment");

  return new ApiClient({ baseUrl, apiKey, subscriptionId, userId });
}
