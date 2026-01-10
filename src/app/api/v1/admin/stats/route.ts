import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [
      usersCount,
      documentsCount,
      activeSubscriptions,
      monthlyRevenue,
      newUsersThisMonth,
    ] = await Promise.all([
      db.user.count(),
      db.document.count(),
      db.subscription.count({
        where: { status: "ACTIVE", plan: { not: "FREE" } },
      }),
      db.payment.aggregate({
        where: {
          status: "SUCCEEDED",
          createdAt: { gte: new Date(new Date().setDate(1)) },
        },
        _sum: { amount: true },
      }),
      db.user.count({
        where: { createdAt: { gte: new Date(new Date().setDate(1)) } },
      }),
    ]);

    return NextResponse.json({
      users: {
        total: usersCount,
        newThisMonth: newUsersThisMonth,
      },
      documents: {
        total: documentsCount,
      },
      subscriptions: {
        active: activeSubscriptions,
      },
      revenue: {
        monthlyTotal: (monthlyRevenue._sum.amount || 0) / 100,
      },
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Ошибка получения статистики" },
      { status: 500 }
    );
  }
}
