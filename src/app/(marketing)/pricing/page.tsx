import Link from "next/link";
import { Check, X, HelpCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Бесплатно",
    price: 0,
    description: "Попробовать сервис",
    features: [
      { name: "3 документа", included: true },
      { name: "1 проект", included: true },
      { name: "PDF экспорт", included: true },
      { name: "Базовые шаблоны", included: true },
      { name: "Email поддержка", included: false },
      { name: "DOCX экспорт", included: false },
      { name: "История версий", included: false },
      { name: "API доступ", included: false },
    ],
    cta: "Начать бесплатно",
    href: "/register",
    popular: false,
  },
  {
    name: "Старт",
    price: 490,
    description: "Для фрилансеров и малого бизнеса",
    features: [
      { name: "20 документов", included: true },
      { name: "5 проектов", included: true },
      { name: "PDF экспорт", included: true },
      { name: "Все шаблоны", included: true },
      { name: "Email поддержка", included: true },
      { name: "DOCX экспорт", included: true },
      { name: "История версий", included: false },
      { name: "API доступ", included: false },
    ],
    cta: "Выбрать план",
    href: "/register?plan=start",
    popular: false,
  },
  {
    name: "Про",
    price: 990,
    description: "Для агентств и команд",
    features: [
      { name: "Безлимит документов", included: true },
      { name: "Безлимит проектов", included: true },
      { name: "PDF экспорт", included: true },
      { name: "Все шаблоны", included: true },
      { name: "Приоритетная поддержка", included: true },
      { name: "DOCX + MD экспорт", included: true },
      { name: "История версий", included: true },
      { name: "API доступ", included: false },
    ],
    cta: "Выбрать план",
    href: "/register?plan=pro",
    popular: true,
  },
  {
    name: "Агентство",
    price: 2990,
    description: "Для крупных компаний",
    features: [
      { name: "Безлимит документов", included: true },
      { name: "Безлимит проектов", included: true },
      { name: "Все форматы экспорта", included: true },
      { name: "Кастомные шаблоны", included: true },
      { name: "Персональный менеджер", included: true },
      { name: "Белый лейбл", included: true },
      { name: "История версий", included: true },
      { name: "API доступ", included: true },
    ],
    cta: "Связаться",
    href: "/contacts",
    popular: false,
  },
];

const faqItems = [
  {
    question: "Как оплатить подписку?",
    answer:
      "Мы принимаем банковские карты (Visa, MasterCard, МИР), СБП и ЮMoney. Оплата проходит через защищённую систему ЮKassa.",
  },
  {
    question: "Можно ли отменить подписку?",
    answer:
      "Да, вы можете отменить подписку в любой момент в личном кабинете. Доступ сохранится до конца оплаченного периода.",
  },
  {
    question: "Есть ли пробный период?",
    answer:
      "Бесплатный тариф — это и есть пробный период без ограничения по времени. Вы можете создать до 3 документов бесплатно.",
  },
  {
    question: "Что происходит с документами после отмены?",
    answer:
      "Все ваши документы сохраняются. Вы можете просматривать их, но для создания новых нужно будет оформить подписку.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <Badge className="mb-4">Тарифы</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Простые и прозрачные цены
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Начните бесплатно, переходите на платный план когда понадобится больше возможностей
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-primary-500 text-white ring-4 ring-primary-500 ring-offset-2 scale-105"
                    : "bg-white border"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-primary-600">
                    Популярный
                  </Badge>
                )}

                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p
                  className={`mt-1 text-sm ${
                    plan.popular ? "text-primary-100" : "text-muted-foreground"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6">
                  <span className="text-4xl font-bold">{plan.price}₽</span>
                  {plan.price > 0 && (
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-primary-100" : "text-muted-foreground"
                      }`}
                    >
                      /месяц
                    </span>
                  )}
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check
                          className={`h-5 w-5 ${
                            plan.popular ? "text-primary-200" : "text-green-500"
                          }`}
                        />
                      ) : (
                        <X
                          className={`h-5 w-5 ${
                            plan.popular ? "text-primary-300" : "text-gray-300"
                          }`}
                        />
                      )}
                      <span
                        className={`text-sm ${
                          !feature.included &&
                          (plan.popular ? "text-primary-200" : "text-gray-400")
                        }`}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`mt-8 w-full ${
                    plan.popular
                      ? "bg-white text-primary-600 hover:bg-primary-50"
                      : ""
                  }`}
                  variant={plan.popular ? "secondary" : "default"}
                  asChild
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Часто задаваемые вопросы
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border bg-white p-6"
              >
                <h3 className="font-semibold flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary-500" />
                  {item.question}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold">Остались вопросы?</h2>
          <p className="mt-4 text-muted-foreground">
            Напишите нам, и мы поможем выбрать подходящий тариф
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/contacts">Связаться с нами</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://t.me/playshot" target="_blank">
                Telegram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
