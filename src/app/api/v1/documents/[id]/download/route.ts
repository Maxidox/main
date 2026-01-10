import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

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
      return NextResponse.json(
        { error: "Документ не найден" },
        { status: 404 }
      );
    }

    // Генерируем markdown содержимое
    const answers = document.content as Record<string, unknown>;
    const markdown = generateMarkdown(document.title, document.wizardSession?.wizardTree?.name || "", answers);

    // Определяем content-type и расширение
    const format = document.format.toLowerCase();
    let contentType = "text/markdown";
    let extension = "md";

    if (format === "pdf") {
      // Для PDF возвращаем markdown (настоящая генерация PDF требует библиотеки)
      contentType = "text/markdown";
      extension = "md";
    } else if (format === "docx") {
      contentType = "text/markdown";
      extension = "md";
    }

    const filename = `${document.title.replace(/[^a-zA-Zа-яА-Я0-9]/g, "_")}.${extension}`;

    return new Response(markdown, {
      headers: {
        "Content-Type": `${contentType}; charset=utf-8`,
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      },
    });
  } catch (error) {
    console.error("Document download error:", error);
    return NextResponse.json(
      { error: "Ошибка скачивания документа" },
      { status: 500 }
    );
  }
}

function generateMarkdown(
  title: string,
  wizardName: string,
  answers: Record<string, unknown>
): string {
  const lines: string[] = [];

  lines.push(`# ${title}`);
  lines.push("");
  lines.push(`**Тип проекта:** ${wizardName}`);
  lines.push(`**Дата создания:** ${new Date().toLocaleDateString("ru-RU")}`);
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Содержание");
  lines.push("");

  // Группируем ответы по секциям
  for (const [key, value] of Object.entries(answers)) {
    const sectionTitle = formatSectionTitle(key);
    lines.push(`### ${sectionTitle}`);
    lines.push("");

    if (typeof value === "object" && value !== null) {
      if (Array.isArray(value)) {
        for (const item of value) {
          lines.push(`- ${item}`);
        }
      } else {
        for (const [subKey, subValue] of Object.entries(value as Record<string, unknown>)) {
          lines.push(`**${formatSectionTitle(subKey)}:** ${subValue}`);
        }
      }
    } else {
      lines.push(String(value));
    }

    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("*Документ сгенерирован в PlayShot*");

  return lines.join("\n");
}

function formatSectionTitle(key: string): string {
  const titles: Record<string, string> = {
    projectType: "Тип проекта",
    siteType: "Тип сайта",
    pages: "Страницы",
    features: "Функционал",
    design: "Дизайн",
    integration: "Интеграции",
    contact: "Контактная информация",
    budget: "Бюджет",
    deadline: "Сроки",
    description: "Описание",
  };

  return titles[key] || key.charAt(0).toUpperCase() + key.slice(1);
}
