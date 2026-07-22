import {
  BarChart3,
  BookOpen,
  FolderKanban,
  LayoutGrid,
  LogOut,
  Map,
  Moon,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCircle2,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutGrid },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/blogs", label: "Blogs", icon: BookOpen },
  { to: "/admin/journey", label: "Journey", icon: Map },
  { to: "/admin/skills", label: "Skills", icon: Sparkles },
  { to: "/admin/settings", label: "Settings", icon: Settings },
  { to: "/admin/profile", label: "Profile", icon: UserCircle2 },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate("/admin/login");
  };

  return (
    <aside className="hidden w-72 shrink-0 rounded-[2rem] border border-line bg-panel/80 p-6 shadow-soft lg:block">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-indigo-500/15 p-2 text-indigo-600 dark:text-indigo-300">
          <ShieldCheck size={20} />
        </div>
        <div>
          <p className="text-sm text-muted">Portfolio CMS</p>
          <p className="font-semibold text-ink">Admin Console</p>
        </div>
      </div>
      <nav className="mt-8 space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${isActive ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300" : "text-muted hover:bg-page hover:text-ink"}`
            }
          >
            <Icon size={16} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-8 rounded-2xl border border-line bg-page p-4 text-sm text-muted">
        <div className="flex items-center gap-2 text-ink">
          <BarChart3 size={16} /> Content overview
        </div>
        <p className="mt-2">
          Manage your portfolio, blog, settings, and profile from one place.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-line px-3 py-3 text-sm text-muted transition hover:bg-page hover:text-ink"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        {theme === "dark" ? "Light mode" : "Dark mode"}
      </button>
      <button
        onClick={handleLogout}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-line px-3 py-3 text-sm text-muted transition hover:bg-page hover:text-ink"
      >
        <LogOut size={16} /> Sign out
      </button>
    </aside>
  );
}
