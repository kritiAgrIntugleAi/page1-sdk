/**
 * SDK entry point
 *
 * Usage:
 *   import { createDefaultClient, listDataProducts, getDataProduct } from "@/sdk";
 *
 *   // reads VITE_API_BASE_URL, VITE_API_KEY, VITE_SUBSCRIPTION_ID from .env automatically
 *   const client = createDefaultClient();
 *
 *   const products = await listDataProducts(client);
 */

export { createClient, createDefaultClient, ApiClient, ApiError } from "./client";
export type { ClientConfig } from "./client";

export { DataSocket, columnarToRecords } from "./dataSocket";
export type { ReadAssetParams, ColumnarData } from "./dataSocket";

export type {
  DataProductType,
  DataProduct,
  DataProductField,
  ProductFieldMetadata,
  AssetSqlQuery,
  AssetJobStatus,
  AssetUpstreamStatus,
  AssetFieldsPreview,
  DataProductV3,
  DataProductFieldV3,
  ProductFieldMetadataV3,
  AssetSqlQueryV3,
  PaginatedDataProducts,
  TableMetadata,
  TableColumn,
} from "./types";

// V1
export {
  listDataProducts,
  getDataProduct,
  getDataProductSqlQuery,
  getDataProductPreview,
  getDataProductStatus,
  getDataProductUpstreamStatus,
  getDataProductFields,
  getDataProductFieldMetadata,
} from "./dataProducts";

// V2
export {
  listDataProductsV2,
  getDataProductV2,
  getDataProductStatusV2,
} from "./dataProducts";

// V3
export {
  listDataProductsV3,
  getDataProductV3,
  getDataProductSqlQueryV3,
  getDataProductStatusV3,
  getDataProductUpstreamStatusV3,
  getDataProductFieldsV3,
  getDataProductFieldMetadataV3,
  getConnectedAssetsV3,
  getDataCatalog,
} from "./dataProducts";

// ChatApp, Sessions, Queries
export {
  listChatApps,
  getChatApp,
  getLatestChatApp,
  getChatAppStatus,
  getMCPCredentials,
  listSessions,
  listChatAppSessions,
  listQueries,
  getQuery,
  getSharedSession,
  getSharedSessionQueries,
  getObservabilityQueries,
} from './chatapp'

export type {
  ChatApp,
  ChatAppSettings,
  ChatAppStatus,
  MCPCredentials,
  Session,
  Query,
  SharedSession,
  ObservabilityResponse,
  ObservabilityQuery,
} from './chatTypes'

// Artifacts (charts, tables, cards) + Dashboards
export {
  listArtifacts,
  listChartArtifacts,
  listTableArtifacts,
  getArtifact,
  getChartArtifact,
  getTableArtifact,
  listDashboards,
  getDashboard,
} from "./artifacts";

export type {
  ArtifactType,
  ArtifactListItem,
  ArtifactDetail,
  PlotlyTrace,
  PlotlyLayout,
  PlotlyFigure,
  ChartArtifact,
  TableArtifactConfig,
  TableArtifact,
  Dashboard,
  DashboardDetail,
  Widget,
  WidgetPosition,
} from "./artifactTypes";
