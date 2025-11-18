import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { EntityConfig } from '@/types/entity-config';

export interface Role {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  permissions?: any[];
  users?: any[];
  groups?: any[];
}

export const rolesConfig: EntityConfig<Role> = {
  entityName: 'role',
  entityLabel: 'Roles',
  apiPath: 'roles',

  columns: {
    name: {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('name')}</div>
      ),
    },
    description: {
      accessorKey: 'description',
      header: 'Description',
      cell: ({ row }) => (
        <div className="max-w-md truncate text-sm text-muted-foreground">
          {row.getValue('description') || '—'}
        </div>
      ),
    },
    isActive: {
      accessorKey: 'isActive',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.getValue('isActive') ? 'default' : 'secondary'}>
          {row.getValue('isActive') ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    createdAt: {
      accessorKey: 'createdAt',
      header: 'Created',
      cell: ({ row }) => format(new Date(row.getValue('createdAt')), 'MMM d, yyyy'),
    },
  },

  defaultColumns: ['name', 'description', 'isActive', 'createdAt'],

  filters: {
    isActive: {
      field: 'isActive',
      label: 'Status',
      type: 'multiselect',
    },
  },

  defaultFilters: ['isActive'],

  searchFields: ['name', 'description'],
  searchPlaceholder: 'Search roles...',

  detailRelations: ['permissions', 'users', 'groups'],
};
