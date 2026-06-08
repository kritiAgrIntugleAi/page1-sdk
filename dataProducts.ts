/**
 * SDK — Data Products (read-only / fetch only)
 *
 * All functions are GET requests only.
 * Auth: X-Internal-API-Key header is added automatically by the ApiClient.
 *
 * Covers:
 *   V1  /api/v1/catalogue/  — integer IDs, DB-backed
 *   V2  /api/v2/catalogue/  — integer IDs
 *   V3  /api/v3/catalogue/  — UUID string IDs, filesystem-backed
 */

import type { ApiClient } from "./client";
import type {
  DataProduct,
  DataProductField,
  ProductFieldMetadata,
  AssetSqlQuery,
  AssetJobStatus,
  AssetUpstreamStatus,
  AssetFieldsPreview,
  DataProductType,
  DataProductV3,
  DataProductFieldV3,
  ProductFieldMetadataV3,
  AssetSqlQueryV3,
  PaginatedDataProducts,
  TableMetadata,
} from "./types";

// ===========================================================================
// V1
// ===========================================================================

/**
 * List all data products for the subscription.
 * GET /api/v1/catalogue/asset/product
 */
export async function listDataProducts(
  client: ApiClient,
  type: DataProductType = "product"
): Promise<DataProduct[]> {
  return client.get<DataProduct[]>("/api/v1/catalogue/asset/product", { type });
}

/**
 * Get a single data product by ID.
 * GET /api/v1/catalogue/asset/product/{asset_id}
 */
export async function getDataProduct(
  client: ApiClient,
  assetId: number,
  type: DataProductType = "product"
): Promise<DataProduct> {
  return client.get<DataProduct>(`/api/v1/catalogue/asset/product/${assetId}`, { type });
}

/**
 * Get the SQL query string of a data product.
 * GET /api/v1/catalogue/asset/{asset_id}/sql-query
 */
export async function getDataProductSqlQuery(
  client: ApiClient,
  assetId: number
): Promise<AssetSqlQuery> {
  return client.get<AssetSqlQuery>(`/api/v1/catalogue/asset/${assetId}/sql-query`);
}

/**
 * Get a preview of the data product's fields with sample values.
 * GET /api/v1/catalogue/asset/{asset_id}/asset_preview
 */
export async function getDataProductPreview(
  client: ApiClient,
  assetId: number
): Promise<AssetFieldsPreview> {
  return client.get<AssetFieldsPreview>(`/api/v1/catalogue/asset/${assetId}/asset_preview`);
}

/**
 * Get the current job status of a data product.
 * GET /api/v1/catalogue/asset/{asset_id}/status
 */
export async function getDataProductStatus(
  client: ApiClient,
  assetId: number
): Promise<AssetJobStatus> {
  return client.get<AssetJobStatus>(`/api/v1/catalogue/asset/${assetId}/status`);
}

/**
 * Get the upstream pipeline status of a data product.
 * GET /api/v1/catalogue/asset/{asset_id}/upstream-status
 */
export async function getDataProductUpstreamStatus(
  client: ApiClient,
  assetId: number
): Promise<AssetUpstreamStatus> {
  return client.get<AssetUpstreamStatus>(`/api/v1/catalogue/asset/${assetId}/upstream-status`);
}

/**
 * Get all fields belonging to a data product.
 * GET /api/v1/catalogue/field/asset/{asset_id}
 */
export async function getDataProductFields(
  client: ApiClient,
  assetId: number
): Promise<DataProductField[]> {
  return client.get<DataProductField[]>(`/api/v1/catalogue/field/asset/${assetId}`);
}

/**
 * Get field-level metadata for a data product.
 * GET /api/v1/catalogue/asset/product/{asset_id}/field-meta-data
 */
export async function getDataProductFieldMetadata(
  client: ApiClient,
  assetId: number
): Promise<ProductFieldMetadata[]> {
  return client.get<ProductFieldMetadata[]>(
    `/api/v1/catalogue/asset/product/${assetId}/field-meta-data`
  );
}

// ===========================================================================
// V2
// ===========================================================================

/**
 * List all data products (V2).
 * GET /api/v2/catalogue/asset/product
 */
export async function listDataProductsV2(
  client: ApiClient,
  type: DataProductType = "product"
): Promise<DataProduct[]> {
  return client.get<DataProduct[]>("/api/v2/catalogue/asset/product", { type });
}

/**
 * Get a single data product (V2).
 * GET /api/v2/catalogue/asset/{asset_id}/
 */
export async function getDataProductV2(
  client: ApiClient,
  assetId: number
): Promise<DataProduct> {
  return client.get<DataProduct>(`/api/v2/catalogue/asset/${assetId}/`);
}

/**
 * Get the job status of a data product (V2).
 * GET /api/v2/catalogue/asset/{asset_id}/status
 */
export async function getDataProductStatusV2(
  client: ApiClient,
  assetId: number
): Promise<AssetJobStatus> {
  return client.get<AssetJobStatus>(`/api/v2/catalogue/asset/${assetId}/status`);
}

// ===========================================================================
// V3 (UUID string IDs, filesystem-backed)
// ===========================================================================

/**
 * List data products (V3). Pass page + page_size for paginated results.
 * GET /api/v3/catalogue/asset/product
 */
export async function listDataProductsV3(
  client: ApiClient,
  options?: {
    type?: DataProductType;
    session_id?: string;
    page?: number;
    page_size?: number;
  }
): Promise<DataProductV3[] | PaginatedDataProducts<DataProductV3>> {
  return client.get<DataProductV3[] | PaginatedDataProducts<DataProductV3>>(
    "/api/v3/catalogue/asset/product",
    options
  );
}

/**
 * Get a single data product by UUID (V3).
 * GET /api/v3/catalogue/asset/product/{asset_id}
 */
export async function getDataProductV3(
  client: ApiClient,
  assetId: string
): Promise<DataProductV3> {
  return client.get<DataProductV3>(`/api/v3/catalogue/asset/product/${assetId}`);
}

/**
 * Get the SQL query string of a data product (V3).
 * GET /api/v3/catalogue/asset/{asset_id}/sql-query
 */
export async function getDataProductSqlQueryV3(
  client: ApiClient,
  assetId: string
): Promise<AssetSqlQueryV3> {
  return client.get<AssetSqlQueryV3>(`/api/v3/catalogue/asset/${assetId}/sql-query`);
}

/**
 * Get the job status of a data product (V3).
 * GET /api/v3/catalogue/asset/{asset_id}/status
 */
export async function getDataProductStatusV3(
  client: ApiClient,
  assetId: string
): Promise<AssetJobStatus> {
  return client.get<AssetJobStatus>(`/api/v3/catalogue/asset/${assetId}/status`);
}

/**
 * Get the upstream pipeline status (V3).
 * GET /api/v3/catalogue/asset/{asset_id}/upstream-status
 */
export async function getDataProductUpstreamStatusV3(
  client: ApiClient,
  assetId: string
): Promise<AssetUpstreamStatus> {
  return client.get<AssetUpstreamStatus>(`/api/v3/catalogue/asset/${assetId}/upstream-status`);
}

/**
 * Get all fields for a data product (V3).
 * GET /api/v3/catalogue/field/asset/{asset_id}
 */
export async function getDataProductFieldsV3(
  client: ApiClient,
  assetId: string
): Promise<DataProductFieldV3[]> {
  return client.get<DataProductFieldV3[]>(`/api/v3/catalogue/field/asset/${assetId}`);
}

/**
 * Get field-level metadata for a data product (V3).
 * GET /api/v3/catalogue/asset/product/{asset_id}/field-meta-data
 */
export async function getDataProductFieldMetadataV3(
  client: ApiClient,
  assetId: string
): Promise<ProductFieldMetadataV3[]> {
  return client.get<ProductFieldMetadataV3[]>(
    `/api/v3/catalogue/asset/product/${assetId}/field-meta-data`
  );
}

/**
 * Get connected asset IDs for a data product (V3).
 * GET /api/v3/catalogue/asset/{asset_id}/connected-assets
 */
export async function getConnectedAssetsV3(
  client: ApiClient,
  assetId: string
): Promise<string[]> {
  return client.get<string[]>(`/api/v3/catalogue/asset/${assetId}/connected-assets`);
}

// ===========================================================================
// V3 — Data Catalog (source tables with full column metadata)
// ===========================================================================

/**
 * Get all source tables with column metadata for the subscription (V3).
 * This is the primary endpoint to fetch data product/table data.
 * GET /api/v3/catalogue/data-catalog
 */
export async function getDataCatalog(
  client: ApiClient
): Promise<TableMetadata[]> {
  
  return client.get<TableMetadata[]>("/api/v3/catalogue/data-catalog");
}
