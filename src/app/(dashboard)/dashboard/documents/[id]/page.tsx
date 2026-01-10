import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, FileText, Calendar, Clock } from "lucide-react";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface DocumentPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: DocumentPageProps) {
  const { id } = await params;
  const document = await db.document.findUnique({
    where: { id },
  });

  if (!document) return { title: "Документ не найден" };

  return {
    title: document.title,
  };
}

export default async function DocumentPage({ params }: DocumentPageProps) {
  const session = await auth();
  if (!session?.user) return null;

  const { id } = await params;

  const document = await db.document.findUnique({
    where: { id, userId: session.user.id },
    include: {
      wizardSession: {
        include: { wizardTree: true },
      },
    },
  });

  if (!document) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/documents">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{document.title}</h1>
          <p className="text-muted-foreground">
            {document.wizardSession?.wizardTree?.name}
          </p>
        </div>
        <Badge variant="secondary">{document.format}</Badge>
        <Button asChild>
          <a href={`/api/v1/documents/${document.id}/download`} download>
            <Download className="mr-2 h-4 w-4" />
            Скачать
          </a>
        </Button>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Создан: {formatDate(document.createdAt)}
        </div>
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Тип: {document.type}
        </div>
        {document.fileSize && (
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Размер: {Math.round(document.fileSize / 1024)} KB
          </div>
        )}
      </div>

      {/* Content */}
      <Card>
        <CardHeader>
          <CardTitle>Содержимое документа</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded-lg text-sm overflow-auto">
              {typeof document.content === "string"
                ? document.content
                : JSON.stringify(document.content, null, 2)}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Answers */}
      {document.wizardSession?.answers && (
        <Card>
          <CardHeader>
            <CardTitle>Ответы из визарда</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                document.wizardSession.answers as Record<string, unknown>
              ).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-muted-foreground">
                    {key}
                  </span>
                  <span className="text-sm">
                    {Array.isArray(value)
                      ? value.join(", ")
                      : String(value)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" asChild>
          <Link href={`/wizard/${document.wizardSession?.wizardTree?.slug}`}>
            Создать новый документ
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/dashboard/documents">
            Все документы
          </Link>
        </Button>
      </div>
    </div>
  );
}
