import { Outlet } from 'react-router-dom';

/** Shared page chrome — Navbar/Footer added in Step 3–4. */
export function AppLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
}