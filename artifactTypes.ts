/**
 * TypeScript types for Artifacts (charts, tables, cards) and Dashboards/Widgets.
 *
 * Sourced from:
 *   api/src/app/artifacts/  → /api/v1/artifacts
 *   api/src/app/dashboards/ → /api/v1/dashboards
 *   ui/src/types/widget.d.ts
 *   ui/src/features/appDesigner/types/api.ts
 */

// ---------------------------------------------------------------------------
// Artifacts
// ---------------------------------------------------------------------------

export type ArtifactType = 'chart' | 'table' | 'card' | 'response'

/** Lightweight list item — no config/metadata */
export interface ArtifactListItem {
  id: number
  name: string
  description?: string | null
  type: ArtifactType
  thumbnail?: string | null
  created_by: number
  created_at: string
  updated_at?: string | null
}

/** Full artifact detail — includes config + metadata */
export interface ArtifactDetail {
  id: number
  name: string
  description?: string | null
  type: ArtifactType
  subscription_id: number
  /** PRIMARY payload — Plotly figure for charts, columnar data for tables */
  config: Record<string, unknown>
  /** AUXILIARY context — chart_type, query_id, session_id, content_id */
  metadata: Record<string, unknown>
  thumbnail?: string | null
  created_by: number
  created_at: string
  updated_at?: string | null
}

// Plotly figure shape (config.data + config.layout)
export interface PlotlyTrace {
  x?: unknown[]
  y?: unknown[]
  type?: string
  mode?: string
  name?: string
  orientation?: string
  marker?: Record<string, unknown>
  [key: string]: unknown
}

export interface PlotlyLayout {
  title?: string | { text: string; [key: string]: unknown }
  xaxis?: Record<string, unknown>
  yaxis?: Record<string, unknown>
  barmode?: string
  template?: unknown
  [key: string]: unknown
}

export interface PlotlyFigure {
  data: PlotlyTrace[]
  layout?: PlotlyLayout
  config?: Record<string, unknown>
}

/** Chart artifact — config is a Plotly figure */
export interface ChartArtifact extends ArtifactListItem {
  type: 'chart'
  config: PlotlyFigure
  metadata: {
    chart_type?: string
    query_id?: number
    session_id?: number
    content_id?: string
  }
}

/** Table artifact — config has columnar data */
export interface TableArtifactConfig {
  title?: string
  data: Record<string, unknown[]>           // columnar: { col: [row1, row2, ...] }
  column_mappings?: Record<string, string>
}

export interface TableArtifact extends ArtifactListItem {
  type: 'table'
  config: TableArtifactConfig
  metadata: {
    query_id?: number
    session_id?: number
    content_id?: string
  }
}

// ---------------------------------------------------------------------------
// Dashboards & Widgets
// ---------------------------------------------------------------------------

export interface Dashboard {
  id: number
  name: string
  description?: string | null
  subscription_id: number
  created_by: number
  created_at: string
  updated_at?: string | null
  widget_count?: number
  widgets_preview?: Array<{ id: number; chart_type: string; position: unknown }>
}

export interface WidgetPosition {
  x: number
  y: number
  w: number
  h: number
  minW?: number
  minH?: number
}

export interface Widget {
  id: number
  name: string
  description?: string | null
  dashboard_id: number
  widget_type: 'chart' | 'table' | 'card' | 'textbox' | string
  query_id?: number | null
  session_id?: number | null
  content_id?: string | null
  position?: WidgetPosition | null
  // config is always a plain object from the API — typed as unknown for safe casting
  config?: unknown
  created_by: number
  created_at: string
  updated_at?: string | null
}

export interface DashboardDetail extends Dashboard {
  widgets: Widget[]
}
