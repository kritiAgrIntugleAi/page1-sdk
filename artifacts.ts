/**
 * SDK — Artifacts (charts, tables, cards) — read-only fetch functions
 *
 * Endpoint: /api/v1/artifacts
 * Auth: X-Internal-API-Key + subscription_id + user_id (via ApiClient)
 *
 * How artifacts work:
 *   - type=chart  → config is a full Plotly figure { data: PlotlyTrace[], layout: PlotlyLayout }
 *   - type=table  → config is { title, data: Record<string, unknown[]>, column_mappings }
 *   - metadata    → { chart_type, query_id, session_id, content_id }
 */

import type { ApiClient } from './client'
import type {
  ArtifactListItem,
  ArtifactDetail,
  ArtifactType,
  Dashboard,
  DashboardDetail,
} from './artifactTypes'

// ---------------------------------------------------------------------------
// Artifacts
// ---------------------------------------------------------------------------

/**
 * List all artifacts, optionally filtered by type.
 * Returns lightweight list items (no config/metadata).
 * GET /api/v1/artifacts
 */
export async function listArtifacts(
  client: ApiClient,
  type?: ArtifactType
): Promise<ArtifactListItem[]> {
  return client.get<ArtifactListItem[]>('/api/v1/artifacts', type ? { type } : undefined)
}

/**
 * List all chart artifacts.
 * GET /api/v1/artifacts?type=chart
 */
export async function listChartArtifacts(client: ApiClient): Promise<ArtifactListItem[]> {
  return listArtifacts(client, 'chart')
}

/**
 * List all table artifacts.
 * GET /api/v1/artifacts?type=table
 */
export async function listTableArtifacts(client: ApiClient): Promise<ArtifactListItem[]> {
  return listArtifacts(client, 'table')
}

/**
 * Get full artifact detail including config (Plotly figure or table data) and metadata.
 * GET /api/v1/artifacts/{artifact_id}
 */
export async function getArtifact(
  client: ApiClient,
  artifactId: number
): Promise<ArtifactDetail> {
  return client.get<ArtifactDetail>(`/api/v1/artifacts/${artifactId}`)
}

/**
 * Get a chart artifact — config is a Plotly figure { data, layout }.
 * GET /api/v1/artifacts/{artifact_id}
 */
export async function getChartArtifact(
  client: ApiClient,
  artifactId: number
): Promise<ArtifactDetail> {
  return getArtifact(client, artifactId)
}

/**
 * Get a table artifact — config is { title, data: columnar, column_mappings }.
 * GET /api/v1/artifacts/{artifact_id}
 */
export async function getTableArtifact(
  client: ApiClient,
  artifactId: number
): Promise<ArtifactDetail> {
  return getArtifact(client, artifactId)
}

// ---------------------------------------------------------------------------
// Dashboards
// ---------------------------------------------------------------------------

/**
 * List all dashboards for the subscription.
 * GET /api/v1/dashboards
 */
export async function listDashboards(client: ApiClient): Promise<Dashboard[]> {
  return client.get<Dashboard[]>('/api/v1/dashboards')
}

/**
 * Get a single dashboard with all its widgets (charts, tables, cards).
 * Each widget.config is the full Plotly figure or table data — ready to render.
 * GET /api/v1/dashboards/{dashboard_id}
 */
export async function getDashboard(
  client: ApiClient,
  dashboardId: number
): Promise<DashboardDetail> {
  return client.get<DashboardDetail>(`/api/v1/dashboards/${dashboardId}`)
}
