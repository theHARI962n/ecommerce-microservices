
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  ChartNoAxesCombined,
} from 'lucide-react';

export const adminNavigation = [
  {
    label: 'Overview',
    path: '/admin',
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'Products',
    path: '/admin/products',
    icon: Package,
    end: false,
  },
  {
    label: 'Inventory',
    path: '/admin/inventory',
    icon: Warehouse,
    end: false,
  },
  {
    label: 'Orders',
    path: '/admin/orders',
    icon: ShoppingCart,
    end: false,
  },
  {
    label: 'Analytics',
    path: '/admin/analytics',
    icon: ChartNoAxesCombined,
    end: false,
  },
];
