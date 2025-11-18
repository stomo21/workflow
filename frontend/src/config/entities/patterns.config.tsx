import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { EntityConfig } from '@/types/entity-config';

export interface Pattern {
  id: string;
  name: string;
  description?: string;
  type: string;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  approvals?: any[];
}

const statusColors = {
  active: 'bg-green-100 text-green-800',
  draft: 'bg-gray-100 text-gray-800',
  inactive: 'bg-red-100 text-red-800',
  archived: 'bg-yellow-100 text-yellow-800',
};

export const patternsConfig: EntityConfig<Pattern> = {
  entityName: 'pattern',
  entityLabel: 'Patterns',
  apiPath: 'patterns',

  columns: {
    name: {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('name')}</div>
      ),
    },
    type: {
      accessorKey: 'type',
      header: 'Type',
      cell: ({ row }) => (
        <Badge variant="outline" className="bg-blue-100 text-blue-800">
          {row.getValue('type')}
        </Badge>
      ),
    },
    status: {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.getValue('status') as string;
        return (
          <Badge className={statusColors[status] || ''} variant="outline">
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        );
      },
    },
    version: {
      accessorKey: 'version',
      header: 'Version',
      cell: ({ row }) => (
        <div className="text-sm">v{row.getValue('version')}</div>
      ),
    },
    createdAt: {
      accessorKey: 'createdAt',
      header: 'Created',
      cell: ({ row }) => format(new Date(row.getValue('createdAt')), 'MMM d, yyyy'),
    },
  },

  defaultColumns: ['name', 'type', 'status', 'version', 'createdAt'],

  filters: {
    type: {
      field: 'type',
      label: 'Type',
      type: 'multiselect',
    },
    status: {
      field: 'status',
      label: 'Status',
      type: 'multiselect',
    },
  },

  defaultFilters: ['type', 'status'],

  searchFields: ['name', 'description'],
  searchPlaceholder: 'Search patterns...',

  detailRelations: ['approvals'],
};
