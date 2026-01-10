import { db } from "@/lib/db";
import { HelpCircle, MessageCircle, Mail } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const categoryNames: Record<string, string> = {
  general: "Общие вопросы",
  pricing: "Тарифы и оплата",
  documents: "Документы",
  technical: "Технические вопросы",
};

export default async function FaqPage() {
  const faqItems = await db.faqItem.findMany({
    where: { published: true },
    orderBy: [{ category: "asc" }, { order: "asc" }],
  });

  // Группировка по категориям
  const grouped = faqItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof faqItems>);

  return (
    <>
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <Badge className="mb-4">FAQ</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Часто задаваемые вопросы
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ответы на популярные вопросы о сервисе PlayShot
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4">
          {Object.keys(grouped).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">FAQ пока пуст</p>
            </div>
          ) : (
            <div className="space-y-12">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <h2 className="text-2xl font-bold mb-6">
                    {categoryNames[category] || category}
                  </h2>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <details
                        key={item.id}
                        className="group rounded-xl border bg-white"
                      >
                        <summary className="flex cursor-pointer items-center justify-between p-6 font-medium">
                          <span className="flex items-center gap-3">
                            <HelpCircle className="h-5 w-5 text-primary-500" />
                            {item.question}
                          </span>
                          <span className="ml-4 shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                            ▼
                          </span>
                        </summary>
                        <div className="px-6 pb-6 pt-0 text-muted-foreground">
                          {item.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold">Не нашли ответ?</h2>
          <p className="mt-4 text-muted-foreground">
            Напишите нам, и мы обязательно поможем
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <a href="https://t.me/playshot" target="_blank">
                <MessageCircle className="mr-2 h-4 w-4" />
                Telegram
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:support@playshot.ru">
                <Mail className="mr-2 h-4 w-4" />
                support@playshot.ru
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
