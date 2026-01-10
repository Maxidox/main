import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const generateSchema = z.object({
  wizardSessionId: z.string(),
  type: z.enum(["tz", "plan"]),
  format: z.enum(["PDF", "DOCX", "MD"]),
});

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const data = generateSchema.parse(body);

    // Получаем сессию визарда
    const wizardSession = await db.wizardSession.findUnique({
      where: { id: data.wizardSessionId },
      include: { wizardTree: true },
    });

    if (!wizardSession) {
      return NextResponse.json(
        { error: "Сессия не найдена" },
        { status: 404 }
      );
    }

    // Проверяем лимиты
    const subscription = await db.subscription.findUnique({
      where: { userId: session.user.id },
    });

    const limits: Record<string, number> = {
      FREE: 3,
      START: 20,
      PRO: -1,
      AGENCY: -1,
    };

    const limit = limits[subscription?.plan || "FREE"];
    if (limit !== -1) {
      const count = await db.document.count({
        where: { userId: session.user.id },
      });
      if (count >= limit) {
        return NextResponse.json(
          { error: "Достигнут лимит документов. Улучшите тариф." },
          { status: 403 }
        );
      }
    }

    // Генерируем заголовок
    const answers = wizardSession.answers as Record<string, unknown>;
    const contact = answers.contact as Record<string, string> | undefined;
    const title = `ТЗ - ${wizardSession.wizardTree.name} - ${
      contact?.company || contact?.name || "Без названия"
    }`;

    // Создаём документ
    const document = await db.document.create({
      data: {
        userId: session.user.id,
        wizardSessionId: data.wizardSessionId,
        title,
        type: data.type,
        format: data.format,
        content: wizardSession.answers ?? {},
      },
    });

    // Здесь была бы генерация файла (PDF/DOCX)
    // Для простоты возвращаем документ без файла

    return NextResponse.json(document);
  } catch (error) {
    console.error("Document generate error:", error);
    return NextResponse.json(
      { error: "Ошибка генерации документа" },
      { status: 500 }
    );
  }
}
