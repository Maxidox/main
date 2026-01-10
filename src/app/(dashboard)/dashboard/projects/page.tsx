import { Metadata } from "next";
import Link from "next/link";
import { FolderOpen, Play, CheckCircle2, Clock, Plus, ArrowRight } from "lucide-react";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Проекты",
};

async function getProjects(userId: string) {
  return db.wizardSession.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      wizardTree: true,
      documents: true,
    },
  });
}

const statusConfig = {
  IN_PROGRESS: {
    label: "В работе",
    variant: "secondary" as const,
    icon: Clock,
  },
  COMPLETED: {
    label: "Завершён",
    variant: "default" as const,
    icon: CheckCircle2,
  },
  ABANDONED: {
    label: "Отменён",
    variant: "outline" as const,
    icon: Clock,
  },
};

export default async function ProjectsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const projects = await getProjects(session.user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Мои проекты"
        description="История прохождения визарда и созданные ТЗ"
      >
        <Button asChild>
          <Link href="/wizard/website">
            <Plus className="mr-2 h-4 w-4" />
            Новый проект
          </Link>
        </Button>
      </PageHeader>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              icon={FolderOpen}
              title="Нет проектов"
              description="Начните создание первого технического задания"
              action={{
                label: "Создать проект",
                href: "/wizard/website",
              }}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const status = statusConfig[project.status];
            const StatusIcon = status.icon;

            return (
              <Card
                key={project.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-2xl">
                      {project.wizardTree.category === "website" ? "🌐" : "🤖"}
                    </div>
                    <Badge variant={status.variant}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {status.label}
                    </Badge>
                  </div>

                  <h3 className="mt-4 font-semibold">{project.wizardTree.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.wizardTree.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatDate(project.createdAt)}</span>
                    <span>{project.documents.length} док.</span>
                  </div>

                  <div className="mt-4 pt-4 border-t flex gap-2">
                    {project.status === "IN_PROGRESS" ? (
                      <Button asChild className="flex-1">
                        <Link href={`/wizard/${project.wizardTree.slug}?session=${project.id}`}>
                          <Play className="mr-2 h-4 w-4" />
                          Продолжить
                        </Link>
                      </Button>
                    ) : (
                      <>
                        <Button variant="outline" asChild className="flex-1">
                          <Link href={`/dashboard/projects/${project.id}`}>
                            Подробнее
                          </Link>
                        </Button>
                        {project.documents.length > 0 && (
                          <Button asChild className="flex-1">
                            <Link href={`/dashboard/documents/${project.documents[0].id}`}>
                              Документ
                            </Link>
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Quick Start */}
      <Card className="bg-gray-50 border-dashed">
        <CardContent className="pt-6">
          <h2 className="font-semibold">Быстрый старт</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Выберите тип проекта для создания ТЗ
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/wizard/website">
                🌐 Сайт
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/wizard/bot">
                🤖 Telegram бот
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/wizard/mobile">
                📱 Приложение
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
