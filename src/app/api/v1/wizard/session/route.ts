import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

const createSchema = z.object({
  wizardTreeId: z.string(),
  currentStepId: z.string(),
  answers: z.record(z.string(), z.unknown()).optional(),
});

const updateSchema = z.object({
  id: z.string(),
  currentStepId: z.string().optional(),
  answers: z.record(z.string(), z.unknown()).optional(),
  status: z.enum(["IN_PROGRESS", "COMPLETED", "ABANDONED"]).optional(),
  completedAt: z.string().optional(),
});

// Создание новой сессии
export async function POST(req: Request) {
  try {
    const session = await auth();
    const body = await req.json();
    const data = createSchema.parse(body);

    // Гостевой ID если не авторизован
    const guestId = !session?.user ? uuidv4() : null;

    const wizardSession = await db.wizardSession.create({
      data: {
        userId: session?.user?.id,
        guestId,
        wizardTreeId: data.wizardTreeId,
        currentStepId: data.currentStepId,
        answers: (data.answers || {}) as object,
        status: "IN_PROGRESS",
      },
    });

    return NextResponse.json(wizardSession);
  } catch (error) {
    console.error("Session create error:", error);
    return NextResponse.json(
      { error: "Ошибка создания сессии" },
      { status: 500 }
    );
  }
}

// Обновление сессии
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const data = updateSchema.parse(body);

    const updateData: Record<string, unknown> = {};
    if (data.currentStepId) updateData.currentStepId = data.currentStepId;
    if (data.answers) updateData.answers = data.answers;
    if (data.status) updateData.status = data.status;
    if (data.completedAt) updateData.completedAt = new Date(data.completedAt);

    const wizardSession = await db.wizardSession.update({
      where: { id: data.id },
      data: updateData,
    });

    return NextResponse.json(wizardSession);
  } catch (error) {
    console.error("Session update error:", error);
    return NextResponse.json(
      { error: "Ошибка обновления сессии" },
      { status: 500 }
    );
  }
}
