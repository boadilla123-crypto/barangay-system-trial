import { Link, NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/residents", label: "Residents" }
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <aside className="w-72 border-r border-slate-200 bg-white px-5 py-6">
          <Link to="/" className="text-xl font-semibold text-brand-600">
            Barangay MS
          </Link>
          <nav className="mt-8 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="flex-1">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
            <div>
              <h1 className="text-lg font-semibold text-slate-800">Barangay Management System</h1>
            </div>
            <div className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-600">
              Admin
            </div>
          </header>
          <section className="p-8">
            <Outlet />
          </section>
        </main>
      </div>
    </div>
  );
}
