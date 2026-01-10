import { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  CreditCard,
  Check,
  Crown,
  Zap,
  AlertCircle,
  Calendar,
  Receipt
} from "lucide-react";

import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Подписка",
};

const plans = [
  {
    id: "FREE",
    name: "Бесплатно",
    price: 0,
    features: ["3 документа", "1 проект", "PDF экспорт"],
  },
  {
    id: "START",
    name: "Старт",
    price: 490,
    features: ["20 документов", "5 проектов", "Все форматы", "Email поддержка"],
  },
  {
    id: "PRO",
    name: "Про",
    price: 990,
    features: ["Безлимит", "Приоритетная поддержка", "История версий"],
    popular: true,
  },
  {
    id: "AGENCY",
    name: "Агентство",
    price: 2990,
    features: ["Всё из Про", "API доступ", "Белый лейбл", "Персональный менеджер"],
  },
];

export default async function BillingPage() {
  const session = await auth();
  if (!session?.user) return null;

  const userId = session.user.id;

  const [subscription, payments, documentsCount] = await Promise.all([
    db.subscription.findUnique({ where: { userId } }),
    db.payment.findMany({
      where: { userId, status: "SUCCEEDED" },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    db.document.count({ where: { userId } }),
  ]);

  const currentPlan = plans.find((p) => p.id === subscription?.plan) || plans[0];
  const now = new Date();
  const daysLeft = subscription?.currentPeriodEnd
    ? Math.max(
        0,
        Math.ceil(
          (new Date(subscription.currentPeriodEnd).getTime() - now.getTime()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  const limits: Record<string, { documents: number; projects: number }> = {
    FREE: { documents: 3, projects: 1 },
    START: { documents: 20, projects: 5 },
    PRO: { documents: -1, projects: -1 },
    AGENCY: { documents: -1, projects: -1 },
  };

  const limit = limits[subscription?.plan || "FREE"];
  const isLimitReached = limit.documents !== -1 && documentsCount >= limit.documents;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Подписка и оплата"
        description="Управление тарифным планом"
      />

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary-500" />
            Текущий план
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
                {currentPlan.id !== "FREE" && (
                  <Badge className="bg-green-100 text-green-700">Активен</Badge>
                )}
              </div>
              <p className="text-muted-foreground mt-1">
                {currentPlan.price === 0
                  ? "Бесплатный план"
                  : `${formatPrice(currentPlan.price)}/месяц`}
              </p>

              {subscription?.currentPeriodEnd && currentPlan.id !== "FREE" && (
                <div className="flex items-center gap-2 mt-4 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Следующее списание:{" "}
                    {formatDate(subscription.currentPeriodEnd)}
                  </span>
                  <Badge variant="secondary">{daysLeft} дней</Badge>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {currentPlan.id === "FREE" ? (
                <Button asChild>
                  <Link href="#plans">
                    <Zap className="mr-2 h-4 w-4" />
                    Улучшить план
                  </Link>
                </Button>
              ) : (
                <>
                  <Button variant="outline">Изменить план</Button>
                  <Button variant="ghost" className="text-red-500">
                    Отменить подписку
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Usage */}
          <div className="mt-6 pt-6 border-t">
            <h4 className="font-medium mb-4">Использование</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Документы</span>
                  <span className="font-semibold">
                    {documentsCount} / {limit.documents === -1 ? "∞" : limit.documents}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isLimitReached ? "bg-red-500" : "bg-primary-500"
                    }`}
                    style={{
                      width:
                        limit.documents === -1
                          ? "10%"
                          : `${Math.min((documentsCount / limit.documents) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {isLimitReached && (
              <div className="mt-4 flex items-center gap-2 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                Лимит достигнут. Улучшите план для создания новых документов.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div id="plans">
        <h2 className="text-xl font-semibold mb-6">Выберите план</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => {
            const isCurrent = plan.id === (subscription?.plan || "FREE");
            return (
              <Card
                key={plan.id}
                className={`relative ${
                  plan.popular
                    ? "border-primary-500 ring-2 ring-primary-500"
                    : ""
                } ${isCurrent ? "bg-primary-50" : ""}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Популярный
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">
                      {plan.price === 0 ? "0" : formatPrice(plan.price)}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-muted-foreground">/мес</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={isCurrent ? "secondary" : plan.popular ? "default" : "outline"}
                    disabled={isCurrent}
                  >
                    {isCurrent ? "Текущий план" : "Выбрать"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            История платежей
          </CardTitle>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Платежей пока нет
            </p>
          ) : (
            <div className="divide-y">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between py-4"
                >
                  <div>
                    <p className="font-medium">
                      {payment.type === "SUBSCRIPTION"
                        ? "Оплата подписки"
                        : "Платёж"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(payment.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      {formatPrice(payment.amount / 100)}
                    </p>
                    <Badge className="bg-green-100 text-green-700">Оплачено</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Способы оплаты
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Мы принимаем банковские карты через ЮKassa
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-8 w-12 rounded bg-gray-100 flex items-center justify-center text-xs font-medium">
                VISA
              </div>
              <div className="h-8 w-12 rounded bg-gray-100 flex items-center justify-center text-xs font-medium">
                MC
              </div>
              <div className="h-8 w-12 rounded bg-gray-100 flex items-center justify-center text-xs font-medium">
                МИР
              </div>
              <div className="h-8 w-12 rounded bg-gray-100 flex items-center justify-center text-xs font-medium">
                СБП
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
