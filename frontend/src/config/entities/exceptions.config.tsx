import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { EntityConfig } from '@/types/entity-config';

export interface Exception {
  id: string;
  title: string;
  description?: string;
  type: string;
  status: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
  approval?: any;
}

const statusColors = {
  open: 'bg-red-100 text-red-800',
  resolved: 'bg-green-100 text-green-800',
  investigating: 'bg-yellow-100 text-yellow-800',
  closed: 'bg-gray-100 text-gray-800',
};

export const exceptionsConfig: EntityConfig<Exception> = {
  entityName: 'exception',
  entityLabel: 'Exceptions',
  apiPath: 'exceptions',

  columns: {
    title: {
      accessorKey: 'title',
      header: 'Title',
      cell: ({ row }) => (
        <div className="font-medium max-w-md truncate">{row.getValue('title')}</div>
      ),
    },
    type: {
      accessorKey: 'type',
      header: 'Type',
      cell: ({ row }) => (
        <Badge variant="outline" className="bg-purple-100 text-purple-800">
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
    errorMessage: {
      accessorKey: 'errorMessage',
      header: 'Error Message',
      cell: ({ row }) => (
        <div className="max-w-md truncate text-sm text-muted-foreground">
          {row.getValue('errorMessage') || '—'}
        </div>
      ),
    },
    createdAt: {
      accessorKey: 'createdAt',
      header: 'Created',
      cell: ({ row }) => format(new Date(row.getValue('createdAt')), 'MMM d, yyyy'),
    },
  },

  defaultColumns: ['title', 'type', 'status', 'errorMessage', 'createdAt'],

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

  searchFields: ['title', 'description', 'errorMessage'],
  searchPlaceholder: 'Search exceptions...',

  detailRelations: ['approval'],
};
