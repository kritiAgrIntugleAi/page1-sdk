/**
 * TypeScript types for ChatApp, Sessions, and Queries.
 *
 * Sourced from:
 *   api/src/app/chatai/  (V1, V2, V3 routes)
 */

// ---------------------------------------------------------------------------
// ChatApp (Deployed App)
// ---------------------------------------------------------------------------

export interface ChatAppSettings {
  theme?: string
  logo_url?: string | null
  faqs?: unknown[] | null
  welcome_heading?: string | null
  welcome_subtitle?: string | null
  footer_text?: string | null
  placeholder_text?: string | null
  heading_font?: string | null
  body_font?: string | null
  font_size?: number | null
  logo_size?: number | null
  show_graphics?: boolean | null
  custom_css?: string | null
  support_email?: string | null
  bot_icon?: string | null
  featured_dashboard_ids?: number[] | null
}

export interface ChatApp {
  id: number
  name: string
  subscription_id: number
  serving_mode?: string | null          // "in_app" | "mcp" | "iframe"
  enable_sharing?: boolean
  enable_download?: boolean
  settings?: ChatAppSettings | null
  created_at?: string
  updated_at?: string | null
}

export interface ChatAppStatus {
  deployed_app_id: number
  subscription_id: number
  overall_ready: boolean
  filesystem?: Record<string, unknown>
  vector_collections?: Record<string, unknown>
  schema_copy?: {
    dest_schema_configured: boolean
    schema_copy_status: string
    schema_copy_ready: boolean
    error?: string | null
    products_total?: number
    products_succeeded?: number
    products_failed?: number
  }
}

export interface MCPCredentials {
  mcp_url: string
  api_key: string
  expires_at?: string | null
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

export interface Session {
  id: number
  name: string
  created_at: string
  is_public?: boolean
  is_starred?: boolean
  chatapp_id?: number | null
  share_token?: string | null
}

// ---------------------------------------------------------------------------
// Queries (Chat Messages)
// ---------------------------------------------------------------------------

export interface Query {
  id: number
  session_id: number
  question: string
  output_answer?: string | null
  status?: string | null
  created_at?: string
  stages?: unknown[]
  feedback?: { is_liked?: boolean; tags?: number[]; user_feedback?: string } | null
}

export interface SharedSession {
  session: { id: number; name: string }
  app: {
    id: number
    name: string
    settings: ChatAppSettings
    serving: { enable_download: boolean }
  }
  queries: Query[]
}

// ---------------------------------------------------------------------------
// Observability
// ---------------------------------------------------------------------------

export interface ObservabilityQuery {
  query_id: number
  session_id: number
  question: string
  status: string
  deployed_app?: string | null
  user_name?: string | null
  created_at: string
  execution_time?: number | null
}

export interface ObservabilityResponse {
  data: ObservabilityQuery[]
  metadata: {
    total_count: number
    page: number
    page_size: number
    total_pages: number
  }
}
