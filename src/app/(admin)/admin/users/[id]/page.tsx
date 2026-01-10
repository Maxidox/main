import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate, formatPrice, getInitials } from "@/lib/utils";
import { UserActions } from "./_components/user-actions";

export const metadata: Metadata = {
  title: "Пользователь — Админ",
};

async function getUser(id: string) {
  return db.user.findUnique({
    where: { id },
    include: {
      subscription: true,
      payments: { orderBy: { createdAt: "desc" }, take: 10 },
      documents: { orderBy: { createdAt: "desc" }, take: 10 },
      wizardSessions: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
}

export default async function AdminUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/users">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.name || user.email}</h1>
          <p className="text-muted-foreground">
            Зарегистрирован {formatDate(user.createdAt)}
          </p>
        </div>
        <UserActions user={user} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Info */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Информация</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.image || undefined} />
                <AvatarFallback className="text-2xl">
                  {getInitials(user.name || user.email)}
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Имя:</span>
                <span className="font-medium">{user.name || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Роль:</span>
                <Badge variant={user.role === "ADMIN" ? "destructive" : "secondary"}>
                  {user.role}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Тариф:</span>
                <Badge>{user.subscription?.plan || "FREE"}</Badge>
              </div>
              {user.subscription && user.subscription.plan !== "FREE" && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Подписка до:</span>
                  <span>{formatDate(user.subscription.currentPeriodEnd)}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Статистика</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-2xl font-bold">{user.documents.length}</p>
                <p className="text-sm text-muted-foreground">Документов</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-2xl font-bold">{user.wizardSessions.length}</p>
                <p className="text-sm text-muted-foreground">Проектов</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-2xl font-bold">
                  {formatPrice(
                    user.payments.reduce((sum, p) => sum + p.amount, 0) / 100
                  )}
                </p>
                <p className="text-sm text-muted-foreground">Потрачено</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payments */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>История платежей</CardTitle>
          </CardHeader>
          <CardContent>
            {user.payments.length === 0 ? (
              <p className="text-muted-foreground">Нет платежей</p>
            ) : (
              <div className="space-y-2">
                {user.payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div>
                      <p className="font-medium">
                        {payment.type === "SUBSCRIPTION"
                          ? "Подписка"
                          : payment.type === "RENEWAL"
                          ? "Продление"
                          : "Платёж"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(payment.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {formatPrice(payment.amount / 100)}
                      </p>
                      <Badge
                        variant={
                          payment.status === "SUCCEEDED"
                            ? "default"
                            : payment.status === "PENDING"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
