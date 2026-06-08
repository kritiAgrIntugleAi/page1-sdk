/**
 * SDK — ChatApp, Sessions, Queries (read-only fetch functions)
 *
 * All functions are GET requests only.
 * Auth: X-Internal-API-Key + subscription_id + user_id (via ApiClient)
 *
 * Endpoints:
 *   /api/v1/conversation_ai/chatapp/...   — deployed chatapps
 *   /api/v1/conversation_ai/sessions/...  — sessions
 *   /api/v1/conversation_ai/sessions/{id}/queries/... — chat queries
 *   /api/v1/open/share/{token}/...        — public shared session (no auth)
 *   /api/v3/conversation_ai/observability/... — observability
 */

import type { ApiClient } from './client'
import type {
  ChatApp,
  ChatAppStatus,
  MCPCredentials,
  Session,
  Query,
  SharedSession,
  ObservabilityResponse,
} from './chatTypes'

// ---------------------------------------------------------------------------
// ChatApps (Deployed Apps)
// ---------------------------------------------------------------------------

/**
 * Get all deployed chatapps for the subscription.
 * GET /api/v1/conversation_ai/chatapp/all
 */
export async function listChatApps(client: ApiClient): Promise<ChatApp[]> {
  return client.get<ChatApp[]>('/api/v1/conversation_ai/chatapp/all')
}

/**
 * Get a single deployed chatapp by ID.
 * GET /api/v1/conversation_ai/chatapp/by-id
 */
export async function getChatApp(
  client: ApiClient,
  deployedAppId: number
): Promise<ChatApp> {
  return client.get<ChatApp>('/api/v1/conversation_ai/chatapp/by-id', {
    deployed_app_id: deployedAppId,
  })
}

/**
 * Get the latest deployed chatapp for the subscription.
 * GET /api/v1/conversation_ai/chatapp/latest
 */
export async function getLatestChatApp(client: ApiClient): Promise<ChatApp | null> {
  try {
    return await client.get<ChatApp>('/api/v1/conversation_ai/chatapp/latest')
  } catch {
    return null  // 204 when none exists
  }
}

/**
 * Get the readiness status of a deployed chatapp.
 * Useful for polling until overall_ready === true.
 * GET /api/v1/conversation_ai/chatapp/{deployed_app_id}/status
 */
export async function getChatAppStatus(
  client: ApiClient,
  deployedAppId: number
): Promise<ChatAppStatus> {
  return client.get<ChatAppStatus>(`/api/v1/conversation_ai/chatapp/${deployedAppId}/status`)
}

/**
 * Get MCP credentials for the subscription's chatapp.
 * GET /api/v1/conversation_ai/chatapp/mcp-credentials
 */
export async function getMCPCredentials(client: ApiClient): Promise<MCPCredentials> {
  return client.get<MCPCredentials>('/api/v1/conversation_ai/chatapp/mcp-credentials')
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

/**
 * List all sessions for the subscription.
 * Optionally filter by chatapp to get sessions for a specific deployed app.
 * GET /api/v1/conversation_ai/sessions
 */
export async function listSessions(
  client: ApiClient,
  chatappId?: number
): Promise<Session[]> {
  return client.get<Session[]>('/api/v1/conversation_ai/sessions', {
    ...(chatappId ? { chatapp_id: chatappId } : {}),
  })
}

/**
 * Get all sessions scoped to a specific chatapp.
 * GET /api/v1/conversation_ai/sessions?chatapp_id={id}
 */
export async function listChatAppSessions(
  client: ApiClient,
  chatappId: number
): Promise<Session[]> {
  return listSessions(client, chatappId)
}

// ---------------------------------------------------------------------------
// Queries (Chat Messages)
// ---------------------------------------------------------------------------

/**
 * Get all queries (chat messages) in a session.
 * Returns the full conversation history.
 * GET /api/v2/conversation_ai/sessions/{session_id}/queries
 */
export async function listQueries(
  client: ApiClient,
  sessionId: number
): Promise<Query[]> {
  return client.get<Query[]>(`/api/v2/conversation_ai/sessions/${sessionId}/queries`)
}

/**
 * Get a single query by ID.
 * GET /api/v2/conversation_ai/queries/{query_id}
 */
export async function getQuery(
  client: ApiClient,
  queryId: number
): Promise<Query> {
  return client.get<Query>(`/api/v2/conversation_ai/queries/${queryId}`)
}

// ---------------------------------------------------------------------------
// Public / Shared Session (no auth required)
// ---------------------------------------------------------------------------

/**
 * Get a publicly shared session by share token.
 * No API key or subscription_id needed — uses public open endpoint.
 * GET /api/v1/open/share/{share_token}
 */
export async function getSharedSession(
  baseUrl: string,
  shareToken: string
): Promise<SharedSession> {
  const url = `${baseUrl}/api/v1/open/share/${shareToken}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  return res.json()
}

/**
 * Get queries from a publicly shared session.
 * GET /api/v1/open/share/{share_token}/queries
 */
export async function getSharedSessionQueries(
  baseUrl: string,
  shareToken: string
): Promise<Query[]> {
  const url = `${baseUrl}/api/v1/open/share/${shareToken}/queries`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  return res.json()
}

// ---------------------------------------------------------------------------
// Observability
// ---------------------------------------------------------------------------

/**
 * Get paginated observability queries (all chat queries across all sessions).
 * GET /api/v3/conversation_ai/observability/queries
 */
export async function getObservabilityQueries(
  client: ApiClient,
  options?: {
    page?: number
    page_size?: number
    search?: string
    start_ts?: string
    end_ts?: string
    sort_column?: string
    sort_direction?: 'asc' | 'desc'
  }
): Promise<ObservabilityResponse> {
  return client.get<ObservabilityResponse>(
    '/api/v3/conversation_ai/observability/queries',
    options
  )
}
