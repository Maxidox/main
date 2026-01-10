"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderOpen,
  FileText,
  CreditCard,
  Settings,
  Sparkles,
  Plus,
  HelpCircle,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

interface DashboardSidebarProps {
  user: {
    name: string | null;
    email: string;
    image: string | null;
  };
}

const navigation = [
  { name: "Обзор", href: "/dashboard", icon: LayoutDashboard },
  { name: "Проекты", href: "/dashboard/projects", icon: FolderOpen },
  { name: "Документы", href: "/dashboard/documents", icon: FileText },
  { name: "Подписка", href: "/dashboard/billing", icon: CreditCard },
  { name: "Настройки", href: "/dashboard/settings", icon: Settings },
];

const secondaryNavigation = [
  { name: "Помощь", href: "/faq", icon: HelpCircle },
];

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 flex-col border-r bg-white lg:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">PlayShot</span>
        </Link>
      </div>

      {/* New Project Button */}
      <div className="p-4">
        <Button asChild className="w-full">
          <Link href="/wizard/website">
            <Plus className="mr-2 h-4 w-4" />
            Новый проект
          </Link>
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-primary-600" : "text-gray-400")} />
              {item.name}
            </Link>
          );
        })}

        <div className="my-4 border-t" />

        {secondaryNavigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            <item.icon className="h-5 w-5 text-gray-400" />
            {item.name}
          </Link>
        ))}
      </nav>

      {/* User Menu */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={user.image || undefined} />
            <AvatarFallback>{getInitials(user.name || user.email)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name || "Пользователь"}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
          <form action="/api/auth/signout" method="POST">
            <button
              type="submit"
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
