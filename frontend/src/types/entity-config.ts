import { ColumnDef } from '@tanstack/react-table';

export interface FilterDefinition {
  field: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'text';
}

export interface EntityConfig<T> {
  // Entity metadata
  entityName: string;
  entityLabel: string;
  apiPath: string;

  // Column definitions for the table (object with keys)
  columns: Record<string, ColumnDef<T, any>>;

  // Default columns to display (array of keys from columns object)
  defaultColumns: string[];

  // Filter definitions (object with keys)
  filters?: Record<string, FilterDefinition>;

  // Default filters to display (array of keys from filters object)
  defaultFilters?: string[];

  // Search configuration
  searchFields?: string[];
  searchPlaceholder?: string;

  // Relations to load for detail view
  detailRelations?: string[];
}

export interface FilterOption {
  value: any;
  label: string;
  count: number;
}

export interface FilterAggregation {
  field: string;
  options: FilterOption[];
}

export interface FilterState {
  [field: string]: any[];
}
