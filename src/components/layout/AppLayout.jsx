/**
 * AppLayout
 *
 * Root layout shell: sticky Navbar on top, <Outlet /> for page content below.
 * Applied to all routes via React Router's nested layout pattern.
 */

import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function AppLayout() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
