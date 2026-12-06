import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Cart from '../pages/Cart';
import Orders from '../pages/Orders';
import ProductDetails from '../pages/ProductDetails';
import AdminDashboard from '../pages/AdminDashboard';

import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

const router = createBrowserRouter([
  // Public Routes
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/product/:id', element: <ProductDetails /> },

  // Protected Routes
  { 
    path: '/cart', 
    element: (
      <ProtectedRoute>
        <Cart />
      </ProtectedRoute>
    ) 
  },
  { 
    path: '/orders', 
    element: (
      <ProtectedRoute>
        <Orders />
      </ProtectedRoute>
    ) 
  },

  // Admin Routes
  { 
    path: '/admin', 
    element: (
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    ) 
  },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
