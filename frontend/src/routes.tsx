import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import ProtectedRoute from '@components/auth/ProtectedRoute';
import LoadingSpinner from '@components/common/LoadingSpinner';
import AppLayout from '@/AppLayout';

// Lazy load pages
const LoginPage = lazy(() => import('@pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@pages/auth/ForgotPasswordPage'));

const AdminDashboard = lazy(() => import('@pages/admin/AdminDashboard'));
const BooksManagement = lazy(() => import('@pages/admin/BooksManagement'));
const CreateBookPage = lazy(() => import('@pages/admin/CreateBookPage'));
const EditBookPage = lazy(() => import('@pages/admin/EditBookPage'));
const OverdueBooksPage = lazy(() => import('@pages/admin/OverdueBooksPage'));
const UsersManagement = lazy(() => import('@pages/admin/UsersManagement'));

const UserDashboard = lazy(() => import('@pages/user/UserDashboard'));
const BookCatalog = lazy(() => import('@pages/user/BookCatalog'));
const BookDetailPage = lazy(() => import('@pages/user/BookDetailPage'));
const MyBooksPage = lazy(() => import('@pages/user/MyBooksPage'));
const ProfilePage = lazy(() => import('@pages/user/ProfilePage'));

const Wrap = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
);

export const router = createBrowserRouter([
  // Public routes
  { path: '/login', element: <Wrap><LoginPage /></Wrap> },
  { path: '/register', element: <Wrap><RegisterPage /></Wrap> },
  { path: '/forgot-password', element: <Wrap><ForgotPasswordPage /></Wrap> },

  // Admin routes
  {
    element: <AppLayout />,
    children: [
      {
        element: <ProtectedRoute allowedRoles={['admin']} />,
        children: [
          { path: '/admin', element: <Wrap><AdminDashboard /></Wrap> },
          { path: '/admin/books', element: <Wrap><BooksManagement /></Wrap> },
          { path: '/admin/books/create', element: <Wrap><CreateBookPage /></Wrap> },
          { path: '/admin/books/:id/edit', element: <Wrap><EditBookPage /></Wrap> },
          { path: '/admin/overdue', element: <Wrap><OverdueBooksPage /></Wrap> },
          { path: '/admin/users', element: <Wrap><UsersManagement /></Wrap> },
        ],
      },
      // User routes
      {
        element: <ProtectedRoute allowedRoles={['usuario', 'admin']} />,
        children: [
          { path: '/dashboard', element: <Wrap><UserDashboard /></Wrap> },
          { path: '/catalog', element: <Wrap><BookCatalog /></Wrap> },
          { path: '/books/:id', element: <Wrap><BookDetailPage /></Wrap> },
          { path: '/my-books', element: <Wrap><MyBooksPage /></Wrap> },
          { path: '/profile', element: <Wrap><ProfilePage /></Wrap> },
        ],
      },
    ],
  },

  // Default redirect
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '*', element: <Navigate to="/login" replace /> },
]);
