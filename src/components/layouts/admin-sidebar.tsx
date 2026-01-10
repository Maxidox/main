"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Settings,
  Sparkles,
  Wand2,
  BarChart3,
  MessageSquare,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
  { name: "Обзор", href: "/admin", icon: LayoutDashboard },
  { name: "Пользователи", href: "/admin/users", icon: Users },
  { name: "Подписки", href: "/admin/subscriptions", icon: CreditCard },
  { name: "Контент", href: "/admin/content", icon: FileText },
  { name: "Визарды", href: "/admin/wizards", icon: Wand2 },
  { name: "Статистика", href: "/admin/stats", icon: BarChart3 },
  { name: "FAQ", href: "/admin/faq", icon: MessageSquare },
  { name: "Настройки", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r bg-gray-900 lg:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-gray-800 px-6">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white">PlayShot</span>
            <span className="ml-2 text-xs text-gray-400">Admin</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-500 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Back to Dashboard */}
      <div className="border-t border-gray-800 p-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          ← Вернуться в Dashboard
        </Link>
      </div>
    </aside>
  );
}
