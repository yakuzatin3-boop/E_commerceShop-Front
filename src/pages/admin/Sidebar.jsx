import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  Layers,
  LogOut,
  Sparkles,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContect";

const navigation = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: Tag },
  { to: "/admin/brands", label: "Brands", icon: Layers },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/users", label: "Users", icon: Users },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { Logout, user } = useAuth();

  return (
    <aside className="w-full bg-slate-950 text-slate-100 lg:w-72">
      <div className="flex h-full flex-col">
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-white shadow-lg">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-slate-400">
                Commerce Hub
              </p>
              <h2 className="text-lg font-semibold">Admin Panel</h2>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
              Signed in as
            </p>
            <p className="mt-1 font-medium text-white">
              {user?.name || "Administrator"}
            </p>
            <p className="text-sm text-slate-300">
              {user?.email || "Manage your store"}
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-cyan-500/20 text-cyan-300 shadow-inner"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-red-600/20 hover:text-red-300"
            onClick={() => {
              Logout();
              navigate("/login");
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}