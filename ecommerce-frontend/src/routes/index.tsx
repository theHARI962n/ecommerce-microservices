import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

// Pages
import { Home } from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Cart from '../pages/Cart';
import Orders from '../pages/Orders';
import ProductDetails from '../pages/ProductDetails';
import AdminDashboard from '../pages/AdminDashboard';

// Route Guards
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

// Layouts
import { CustomerLayout } from '@/layouts/CustomerLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AdminLayout } from '@/layouts/AdminLayout';


const router = createBrowserRouter([

  // 1. Customer Routes
  {
    path: '/',
    element: <CustomerLayout />,

    children: [

      // Public Routes
      {
        index: true,
        element: <Home />,
      },

      {
        path: 'product/:id',
        element: <ProductDetails />,
      },

      // Protected Routes
      {
        path: 'cart',
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ),
      },

      {
        path: 'orders',
        element: (
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        ),
      },

    ],
  },


  // 2. Authentication Routes
  {
    element: <AuthLayout />,

    children: [

      {
        path: 'login',
        element: <Login />,
      },

      {
        path: 'register',
        element: <Register />,
      },

    ],
  },


  // 3. Admin Routes
  {
    path: '/admin',

    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),

    children: [

      {
        index: true,
        element: <AdminDashboard />,
      },

    ],
  },

]);


export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};




// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import {Home} from '../pages/Home';
// import Login from '../pages/Login';
// import Register from '../pages/Register';
// import Cart from '../pages/Cart';
// import Orders from '../pages/Orders';
// import ProductDetails from '../pages/ProductDetails';
// import AdminDashboard from '../pages/AdminDashboard';

// import { ProtectedRoute } from './ProtectedRoute';
// import { AdminRoute } from './AdminRoute';

// const router = createBrowserRouter([
//   // Public Routes
//   { path: '/', element: <Home /> },
//   { path: '/login', element: <Login /> },
//   { path: '/register', element: <Register /> },
//   { path: '/product/:id', element: <ProductDetails /> },

//   // Protected Routes
//   { 
//     path: '/cart', 
//     element: (
//       <ProtectedRoute>
//         <Cart />
//       </ProtectedRoute>
//     ) 
//   },
//   { 
//     path: '/orders', 
//     element: (
//       <ProtectedRoute>
//         <Orders />
//       </ProtectedRoute>
//     ) 
//   },

//   // Admin Routes
//   { 
//     path: '/admin', 
//     element: (
//       <AdminRoute>
//         <AdminDashboard />
//       </AdminRoute>
//     ) 
//   },
// ]);

// export const AppRoutes = () => {
//   return <RouterProvider router={router} />;
// };
