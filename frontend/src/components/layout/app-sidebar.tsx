"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamepad2, LayoutDashboard, Users, Settings, FolderKanban } from "lucide-react";
import { useAuth } from "../../contexts/auth-context";
import { cn } from "../../lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["ADMIN", "PROJECT_LEAD", "DEVELOPER"] },
    { href: "/projects", label: "Projects", icon: FolderKanban, roles: ["ADMIN", "PROJECT_LEAD", "DEVELOPER"] },
    { href: "/users", label: "User Management", icon: Users, roles: ["ADMIN"] },
    { href: "/settings", label: "Settings", icon: Settings, roles: ["ADMIN", "PROJECT_LEAD", "DEVELOPER"] },
  ];

  return (
    <aside className="w-64 flex-col border-r bg-card p-4 hidden md:flex">
      <div className="flex items-center gap-2 p-4">
        <Gamepad2 className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold">PixelForge</h1>
      </div>
      <nav className="mt-8 flex flex-col gap-2">
        {navItems.map((item) =>
          user && item.roles.includes(user.role) ? (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-secondary",
                pathname.startsWith(item.href) && "bg-secondary text-primary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ) : null
        )}
      </nav>
    </aside>
  );
}
