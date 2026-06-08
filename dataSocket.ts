/**
 * SDK — Live paginated data via Socket.IO
 *
 * The backend /data namespace streams actual table row data via socket events.
 * Auth: requires a WorkOS JWT Bearer token (same token the browser gets after login).
 *
 * Primary event: "read_asset"
 * Response channel: "read_asset_output" + assetId + offset + limit + filter + sort
 *
 * Based on: api/src/app/data/api/sio.py + ui/src/features/dataModelPreviewV2/context/TableProviderV3.tsx
 */

import { io, Socket } from "socket.io-client";

export interface ReadAssetParams {
  assetId: string;
  offset: number;
  limit: number;
  filter?: unknown[];
  sort?: unknown[];
  /** For raw-query-product type, pass the SQL query */
  sqlQuery?: string;
}

export type ColumnarData = Record<string, unknown[]>;

/** Converts columnar format { col1: [v1,v2], col2: [v1,v2] } → row records [{col1:v1, col2:v1}, ...] */
export function columnarToRecords(data: ColumnarData): Record<string, unknown>[] {
  const keys = Object.keys(data);
  if (keys.length === 0) return [];
  const length = (data[keys[0]] as unknown[]).length;
  return Array.from({ length }, (_, i) =>
    keys.reduce((row, key) => ({ ...row, [key]: (data[key] as unknown[])[i] }), {})
  );
}

export class DataSocket {
  private socket: Socket;

  constructor(baseUrl: string, apiKey: string, userId: number, subscriptionId: number) {
    // Socket.IO connects directly to the backend — WebSocket doesn't have CORS restrictions
    const target = baseUrl || process.env.SOCKET_URL || 'http://localhost:5000'
    this.socket = io(`${target}/data`, {
      path: "/api/ws/socket.io",
      transports: ["websocket"],
      auth: {
        api_key: apiKey,
        user_id: userId,
        subscription_id: subscriptionId,
      },
    });
  }

  /** Returns a promise that resolves when the socket connects */
  waitForConnect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.socket.connected) return resolve();
      this.socket.once("connect", resolve);
      this.socket.once("connect_error", reject);
    });
  }

  /**
   * Fetch a page of live row data from a data product asset.
   *
   * Emits: "read_asset"
   * Listens: "read_asset_output{assetId}{offset}{limit}{filter}{sort}"
   */
  readAsset(
    params: ReadAssetParams,
    subscriptionId: number,
    timeoutMs = 10000
  ): Promise<Record<string, unknown>[]> {
    const { assetId, offset, limit, filter = [], sort = [], sqlQuery } = params;

    const listening =
      "read_asset_output" +
      assetId +
      offset +
      limit +
      JSON.stringify(filter) +
      JSON.stringify(sort);

    const payload: Record<string, unknown> = {
      params: {
        asset_id: assetId,
        filter_sort: { filter, sort },
        offset,
        limit,
      },
      return_val: { listening },
      subscription_id: subscriptionId,
    };

    if (sqlQuery) {
      payload.query = sqlQuery;
    }

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("Socket response timeout"));
      }, timeoutMs);

      // Register listener BEFORE emitting to avoid race condition
      this.socket.once(listening, (response: { data?: ColumnarData; error?: string }) => {
        clearTimeout(timer);
        if (response.error) {
          reject(new Error(response.error));
        } else {
          resolve(columnarToRecords(response.data ?? {}));
        }
      });

      this.socket.emit("read_asset", payload);
    });
  }

  disconnect() {
    this.socket.disconnect();
  }

  get connected() {
    return this.socket.connected;
  }
}
