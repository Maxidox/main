import { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  FolderOpen,
  TrendingUp,
  Clock,
  ArrowRight,
  Plus,
} from "lucide-react";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Обзор",
};

async function getDashboardData(userId: string) {
  const [documentsCount, projectsCount, recentDocuments, subscription] = await Promise.all([
    db.document.count({ where: { userId } }),
    db.wizardSession.count({ where: { userId, status: "COMPLETED" } }),
    db.document.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { wizardSession: { include: { wizardTree: true } } },
    }),
    db.subscription.findUnique({ where: { userId } }),
  ]);

  return { documentsCount, projectsCount, recentDocuments, subscription };
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const { documentsCount, projectsCount, recentDocuments, subscription } =
    await getDashboardData(session.user.id);

  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {greeting}, {session.user.name?.split(" ")[0] || "друг"}!
          </h1>
          <p className="text-muted-foreground">
            Вот что происходит с вашими проектами
          </p>
        </div>
        <Button asChild>
          <Link href="/wizard/website">
            <Plus className="mr-2 h-4 w-4" />
            Новый проект
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Всего документов"
          value={documentsCount}
          icon={FileText}
          description="за всё время"
        />
        <StatCard
          title="Проектов"
          value={projectsCount}
          icon={FolderOpen}
          description="завершённых"
        />
        <StatCard
          title="Тариф"
          value={subscription?.plan || "FREE"}
          icon={TrendingUp}
          description={
            subscription?.plan === "FREE"
              ? "Перейти на PRO"
              : `до ${formatDate(subscription?.currentPeriodEnd || new Date())}`
          }
        />
        <StatCard
          title="Осталось документов"
          value={getDocumentsLeft(subscription?.plan || "FREE", documentsCount)}
          icon={Clock}
          description="в этом месяце"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <QuickActionCard
          title="Создать ТЗ на сайт"
          description="Интернет-магазин, лендинг или корпоративный сайт"
          href="/wizard/website"
          icon="🌐"
        />
        <QuickActionCard
          title="Создать ТЗ на бота"
          description="Telegram, WhatsApp или другой мессенджер"
          href="/wizard/bot"
          icon="🤖"
        />
        <QuickActionCard
          title="Создать ТЗ на приложение"
          description="iOS, Android или кроссплатформенное"
          href="/wizard/app"
          icon="📱"
        />
      </div>

      {/* Recent Documents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Последние документы</h2>
          <Link
            href="/dashboard/documents"
            className="text-sm text-primary-600 hover:underline flex items-center gap-1"
          >
            Все документы
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentDocuments.length === 0 ? (
          <Card>
            <CardContent className="py-8">
              <EmptyState
                icon={FileText}
                title="Пока нет документов"
                description="Создайте свой первый проект, и документы появятся здесь"
                action={{
                  label: "Создать проект",
                  href: "/wizard/website",
                }}
              />
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {recentDocuments.map((doc) => (
              <Card key={doc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="flex items-center gap-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                    <FileText className="h-5 w-5 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{doc.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {doc.wizardSession?.wizardTree?.name} • {formatDate(doc.createdAt)}
                    </p>
                  </div>
                  <Badge variant="secondary">{doc.format}</Badge>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/dashboard/documents/${doc.id}`}>
                      Открыть
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Upgrade Banner (for free users) */}
      {(!subscription || subscription?.plan === "FREE") && (
        <Card className="bg-gradient-to-r from-primary-500 to-primary-600 text-white border-0">
          <CardContent className="flex flex-col md:flex-row items-center justify-between gap-4 py-6">
            <div>
              <h3 className="text-lg font-semibold">Переходите на PRO!</h3>
              <p className="text-primary-100">
                Безлимит документов, приоритетная поддержка и API доступ
              </p>
            </div>
            <Button variant="secondary" asChild>
              <Link href="/dashboard/billing">
                Улучшить тариф
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
}) {
  return (
    <Link href={href}>
      <Card className="hover:border-primary-200 hover:shadow-md transition-all cursor-pointer h-full">
        <CardContent className="pt-6">
          <span className="text-3xl">{icon}</span>
          <h3 className="mt-4 font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return "Доброй ночи";
  if (hour < 12) return "Доброе утро";
  if (hour < 18) return "Добрый день";
  return "Добрый вечер";
}

function getDocumentsLeft(plan: string, used: number): string {
  const limits: Record<string, number> = {
    FREE: 3,
    START: 20,
    PRO: -1,
    AGENCY: -1,
  };
  const limit = limits[plan] || 3;
  if (limit === -1) return "∞";
  return String(Math.max(0, limit - used));
}
