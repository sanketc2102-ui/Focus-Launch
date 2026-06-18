/**
 * AppRouter
 *
 * Declares all application routes using React Router v6 nested layout pattern.
 * AppLayout is the persistent shell; pages are rendered via <Outlet />.
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import RitualPage from '../pages/RitualPage';
import AboutPage from '../pages/AboutPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <RitualPage /> },
      { path: 'about', element: <AboutPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
