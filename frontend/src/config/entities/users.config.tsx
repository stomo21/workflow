import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { EntityConfig } from '@/types/entity-config';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  groups?: any[];
  roles?: any[];
}

export const usersConfig: EntityConfig<User> = {
  entityName: 'user',
  entityLabel: 'Users',
  apiPath: 'users',

  columns: {
    email: {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('email')}</div>
      ),
    },
    firstName: {
      accessorKey: 'firstName',
      header: 'First Name',
    },
    lastName: {
      accessorKey: 'lastName',
      header: 'Last Name',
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

  defaultColumns: ['email', 'firstName', 'lastName', 'isActive', 'createdAt'],

  filters: {
    isActive: {
      field: 'isActive',
      label: 'Status',
      type: 'multiselect',
    },
  },

  defaultFilters: ['isActive'],

  searchFields: ['email', 'firstName', 'lastName'],
  searchPlaceholder: 'Search by email or name...',

  detailRelations: ['groups', 'roles', 'roles.permissions'],
};
