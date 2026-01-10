import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// Публичный API - FAQ
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const faqItems = await db.faqItem.findMany({
      where: {
        published: true,
        ...(category && { category }),
      },
      orderBy: [{ category: "asc" }, { order: "asc" }],
      select: {
        id: true,
        question: true,
        answer: true,
        category: true,
      },
    });

    return NextResponse.json(faqItems);
  } catch (error) {
    console.error("FAQ list error:", error);
    return NextResponse.json(
      { error: "Ошибка получения FAQ" },
      { status: 500 }
    );
  }
}
