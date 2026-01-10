import { Metadata } from "next";
import {
  Users,
  CreditCard,
  FileText,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice, formatNumber } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Админ-панель",
};

async function getAdminStats() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalUsers,
    usersThisMonth,
    usersLastMonth,
    totalDocuments,
    documentsThisMonth,
    activeSubscriptions,
    revenue,
    revenueLastMonth,
  ] = await Promise.all([
    db.user.count(),
    db.user.count({ where: { createdAt: { gte: startOfMonth } } }),
    db.user.count({
      where: { createdAt: { gte: startOfLastMonth, lte: endOfLastMonth } },
    }),
    db.document.count(),
    db.document.count({ where: { createdAt: { gte: startOfMonth } } }),
    db.subscription.count({
      where: { status: "ACTIVE", plan: { not: "FREE" } },
    }),
    db.payment.aggregate({
      where: { status: "SUCCEEDED", createdAt: { gte: startOfMonth } },
      _sum: { amount: true },
    }),
    db.payment.aggregate({
      where: {
        status: "SUCCEEDED",
        createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
      },
      _sum: { amount: true },
    }),
  ]);

  return {
    totalUsers,
    usersThisMonth,
    usersTrend: usersLastMonth > 0
      ? Math.round(((usersThisMonth - usersLastMonth) / usersLastMonth) * 100)
      : 100,
    totalDocuments,
    documentsThisMonth,
    activeSubscriptions,
    revenue: revenue._sum.amount || 0,
    revenueTrend: (revenueLastMonth._sum.amount || 0) > 0
      ? Math.round((((revenue._sum.amount || 0) - (revenueLastMonth._sum.amount || 0)) / (revenueLastMonth._sum.amount || 1)) * 100)
      : 100,
  };
}

async function getRecentUsers() {
  return db.user.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      subscription: { select: { plan: true } },
    },
  });
}

async function getRecentPayments() {
  return db.payment.findMany({
    where: { status: "SUCCEEDED" },
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
    },
  });
}

export default async function AdminDashboardPage() {
  const [stats, recentUsers, recentPayments] = await Promise.all([
    getAdminStats(),
    getRecentUsers(),
    getRecentPayments(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Обзор</h1>
        <p className="text-muted-foreground">Статистика за текущий месяц</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Всего пользователей"
          value={formatNumber(stats.totalUsers)}
          change={stats.usersTrend}
          subtitle={`+${stats.usersThisMonth} за месяц`}
          icon={Users}
        />
        <StatsCard
          title="Активные подписки"
          value={formatNumber(stats.activeSubscriptions)}
          subtitle="платных аккаунтов"
          icon={CreditCard}
        />
        <StatsCard
          title="Документов создано"
          value={formatNumber(stats.totalDocuments)}
          subtitle={`+${stats.documentsThisMonth} за месяц`}
          icon={FileText}
        />
        <StatsCard
          title="Выручка"
          value={formatPrice(stats.revenue / 100)}
          change={stats.revenueTrend}
          subtitle="за текущий месяц"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Users */}
        <Card>
          <CardHeader>
            <CardTitle>Новые пользователи</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{user.name || "Без имени"}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100">
                    {user.subscription?.plan || "FREE"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle>Последние платежи</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.length === 0 ? (
                <p className="text-muted-foreground">Нет платежей</p>
              ) : (
                recentPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{payment.user.name || payment.user.email}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(payment.createdAt).toLocaleDateString("ru-RU")}
                      </p>
                    </div>
                    <span className="font-semibold text-green-600">
                      +{formatPrice(payment.amount / 100)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  change,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string;
  change?: number;
  subtitle: string;
  icon: React.ElementType;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-2">
          <p className="text-3xl font-bold">{value}</p>
          <div className="mt-1 flex items-center gap-2 text-sm">
            {change !== undefined && (
              <span
                className={`flex items-center ${
                  change >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {change >= 0 ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {Math.abs(change)}%
              </span>
            )}
            <span className="text-muted-foreground">{subtitle}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
