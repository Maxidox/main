import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// Публичный API - список доступных визардов
export async function GET() {
  try {
    const wizards = await db.wizardTree.findMany({
      where: { published: true },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        category: true,
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(wizards);
  } catch (error) {
    console.error("Wizards list error:", error);
    return NextResponse.json(
      { error: "Ошибка получения списка" },
      { status: 500 }
    );
  }
}
