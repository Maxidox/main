import { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, Eye, Trash2, Plus } from "lucide-react";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Документы",
};

async function getDocuments(userId: string) {
  return db.document.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      wizardSession: {
        include: { wizardTree: true },
      },
    },
  });
}

const formatBadgeVariant = (format: string) => {
  switch (format) {
    case "PDF":
      return "destructive" as const;
    case "DOCX":
      return "default" as const;
    default:
      return "secondary" as const;
  }
};

export default async function DocumentsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const documents = await getDocuments(session.user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Мои документы"
        description={`Всего документов: ${documents.length}`}
      >
        <Button asChild>
          <Link href="/wizard/website">
            <Plus className="mr-2 h-4 w-4" />
            Создать ТЗ
          </Link>
        </Button>
      </PageHeader>

      {documents.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              icon={FileText}
              title="Нет документов"
              description="Создайте первое техническое задание с помощью нашего визарда"
              action={{
                label: "Создать ТЗ",
                href: "/wizard/website",
              }}
            />
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Название
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Тип
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Формат
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Дата создания
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y bg-white">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                          <FileText className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {doc.wizardSession?.wizardTree?.name || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">{doc.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={formatBadgeVariant(doc.format)}>
                        {doc.format}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(doc.createdAt)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/dashboard/documents/${doc.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        {doc.fileUrl && (
                          <Button variant="ghost" size="icon" asChild>
                            <a href={doc.fileUrl} download>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
