import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  Phone,
  Pill,
} from "lucide-react";
import type { ReactNode } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navItems = [
  {
    path: "/home",
    label: "Home",
    icon: Home,
    ocid: "nav.home.link",
  },
  {
    path: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard.link",
  },
  {
    path: "/reminders",
    label: "Reminders",
    icon: Bell,
    ocid: "nav.reminders.link",
  },
  {
    path: "/medicines",
    label: "Medicines",
    icon: Pill,
    ocid: "nav.medicines.link",
  },
  {
    path: "/contacts",
    label: "Contacts",
    icon: Phone,
    ocid: "nav.contacts.link",
  },
  { path: "/notes", label: "Notes", icon: BookOpen, ocid: "nav.notes.link" },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { clear } = useInternetIdentity();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const isActive = (path: string) => {
    if (path === "/home") return currentPath === "/home";
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-sidebar border-r border-sidebar-border fixed top-0 left-0 h-full z-30">
        {/* Brand */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-warm">
              <Heart
                className="w-7 h-7 text-primary-foreground"
                fill="currentColor"
              />
            </div>
            <span className="font-display text-3xl font-bold text-sidebar-foreground">
              Memora
            </span>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                data-ocid={item.ocid}
                className={cn(
                  "flex items-center gap-4 px-4 py-4 rounded-xl text-xl font-semibold transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-warm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-7 h-7 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <button
            type="button"
            onClick={clear}
            className="flex items-center gap-4 w-full px-4 py-4 rounded-xl text-xl font-semibold text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
            data-ocid="nav.logout.button"
          >
            <LogOut className="w-7 h-7" />
            Sign Out
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            caffeine.ai
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-72 pb-24 lg:pb-8">{children}</main>

      {/* Mobile Bottom Nav — 6 items, smaller labels */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-30">
        <div className="flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                data-ocid={item.ocid}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className={cn("w-6 h-6", active && "text-primary")} />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
