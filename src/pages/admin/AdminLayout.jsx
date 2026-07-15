import { Outlet, useLocation } from "react-router-dom";
import { useMemo } from "react";
import { BellRing, Search } from "lucide-react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContect";

export default function AdminLayout() {
  const location = useLocation();
  const { user } = useAuth();

  const pageTitle = useMemo(() => {
    switch (location.pathname) {
      case "/admin/products":
        return "Product Management";
      case "/admin/categories":
        return "Category Management";
      case "/admin/brands":
        return "Brand Management";
      case "/admin/orders":
        return "Order Management";
      case "/admin/users":
        return "User Management";
      default:
        return "Dashboard";
    }
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <Sidebar />
      <main className="flex-1">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="flex flex-col gap-3 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">
                Control Center
              </p>
              <h1 className="text-2xl font-semibold text-slate-900">{pageTitle}</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500">
                <Search size={16} />
                Search
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                <BellRing size={18} />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <p className="text-sm font-semibold text-slate-800">
                  {user?.name || "Admin"}
                </p>
                <p className="text-xs text-slate-500">
                  {user?.role || "Administrator"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
