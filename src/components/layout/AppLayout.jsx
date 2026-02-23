import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  PackagePlus,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/useAuth";
import ThemeToggle from "../ui/ThemeToggle";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/add-product", label: "Add Product", icon: PackagePlus },
  { to: "/products", label: "Product List", icon: ClipboardList },
  { to: "/prediction", label: "Prediction", icon: Sparkles },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AppLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedTheme = localStorage.getItem("predex-theme");
    const shouldDark = savedTheme ? savedTheme === "dark" : true;
    setDark(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
    document.documentElement.classList.toggle("light", !shouldDark);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const pageTitle = useMemo(() => {
    const current = navItems.find((item) => location.pathname.includes(item.to));
    return current ? current.label : "Dashboard";
  }, [location.pathname]);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      document.documentElement.classList.toggle("light", !next);
      localStorage.setItem("predex-theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate("/auth");
  };

  return (
    <div className={`${dark ? "bg-brand-gradient text-white" : "bg-light-gradient text-slate-800"} min-h-screen`}>
      <div className="absolute inset-0 -z-0 opacity-50">
        <div className="absolute left-6 top-10 h-32 w-32 animate-float rounded-full bg-sky-500/30 blur-3xl" />
        <div className="absolute right-8 top-40 h-40 w-40 animate-float rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-4 left-1/3 h-44 w-44 animate-float rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-72 transform border-r border-white/15 bg-slate-950/70 p-4 backdrop-blur-2xl transition-transform lg:static lg:translate-x-0 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Predex</p>
              <h1 className="text-xl font-bold">Product Prediction</h1>
            </div>
            <button className="lg:hidden" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-sky-500/25 shadow-glow"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-10 rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4">
            <p className="text-sm font-medium text-sky-200">Signed in as</p>
            <p className="truncate text-sm text-slate-100">{user?.email}</p>
          </div>
        </aside>

        <div className="flex-1 lg:pl-4">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/20 p-4 backdrop-blur-2xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  className="inline-flex rounded-xl border border-white/20 bg-white/10 p-2 lg:hidden"
                  onClick={() => setIsOpen(true)}
                >
                  <Menu size={18} />
                </button>
                <div>
                  <h2 className="text-lg font-semibold">{pageTitle}</h2>
                  <p className="text-xs text-slate-300">Logic-powered demand insights</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle dark={dark} onToggle={toggleTheme} />
                <button
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-100 transition hover:scale-105"
                  onClick={handleLogout}
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-7xl p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
