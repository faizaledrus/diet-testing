"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/meals", label: "Makanan", icon: "🍽️" },
  { href: "/exercises", label: "Olahraga", icon: "🏃" },
  { href: "/body-log", label: "Berat Badan", icon: "⚖️" },
  { href: "/daily-log", label: "Log Harian", icon: "📝" },
  { href: "/profile", label: "Profil", icon: "👤" },
];

export function UserNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-dark text-white flex flex-col z-50">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold">
          <span className="text-primary">Diet</span>Track
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-primary text-dark font-semibold"
                : "text-white/70 hover:text-white hover:bg-white/10"
            )}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
          >
            🚪 Keluar
          </Button>
        </form>
      </div>
    </aside>
  );
}
