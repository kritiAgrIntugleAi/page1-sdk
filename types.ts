/**
 * TypeScript types for the Data Products (Catalogue) API.
 */

export type DataProductType = "product" | "raw-query-products" | "all";

export interface DataProduct {
  id: number;
  name: string;
  sql_query?: string;
  params?: Record<string, unknown>;
  meta_params?: Record<string, unknown>;
  tags?: string[];
  domain_id?: number;
  info?: Record<string, unknown>;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

export interface DataProductField {
  id: number;
  name: string;
  asset_id: number;
  data_type?: string;
  business_glossary?: string;
  tags?: string[];
  description?: string;
  is_calculated?: boolean;
  statement?: string;
}

export interface ProductFieldMetadata {
  field_id: number;
  name: string;
  data_type?: string;
  description?: string;
}

export interface AssetSqlQuery {
  id: number;
  sql_query?: string;
}

export interface AssetJobStatus {
  status: string;
  job_id?: number;
  error?: string;
  started_at?: string;
  completed_at?: string;
}

export interface AssetUpstreamStatus {
  status: string;
  error?: string;
}

export interface AssetFieldsPreview {
  fields: Array<{
    name: string;
    sample_values: unknown[];
    data_type?: string;
  }>;
}

// V3 (UUID string IDs, filesystem-backed)

export interface DataProductV3 {
  id: string;
  name: string;
  sql_query?: string;
  query_id?: string;
  session_id?: string;
  tags?: string[];
  domain_id?: string;
  info?: Record<string, unknown>;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

export interface DataProductFieldV3 {
  id: string;
  name: string;
  asset_id: string;
  data_type?: string;
  business_glossary?: string;
  tags?: string[];
  description?: string;
  is_calculated?: boolean;
  statement?: string;
}

export interface ProductFieldMetadataV3 {
  field_id: string;
  name: string;
  data_type?: string;
  description?: string;
}

export interface AssetSqlQueryV3 {
  id: string;
  sql_query?: string;
}

export interface PaginatedDataProducts<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
}

// V3 Data Catalog (source tables with columns)

export interface TableColumn {
  id: string;
  column_name: string;
  source_column_name: string;
  column_type: string;
  datatype_l1?: string;
  datatype_l2?: string;
  column_glossary?: string;
  column_tags?: string[];
  is_pii?: boolean;
  is_ignored?: boolean;
  count?: number;
  null_count?: number;
  distinct_count?: number;
  completeness?: number;
  uniqueness?: number;
  sample_values?: unknown[];
}

export interface TableMetadata {
  id: string;
  table_name: string;
  source_table_name?: string;
  table_type?: string;
  rows_count?: number;
  columns_count?: number;
  last_refreshed_at?: string;
  table_columns: TableColumn[];
}
