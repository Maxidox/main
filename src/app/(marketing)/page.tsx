import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Zap,
  Shield,
  Users,
  BarChart3,
  MessageSquare,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Zap,
    title: "Быстро",
    description: "Создайте ТЗ за 10-15 минут вместо нескольких дней",
  },
  {
    icon: Shield,
    title: "Профессионально",
    description: "Документ, который поймут разработчики и дизайнеры",
  },
  {
    icon: FileText,
    title: "Разные форматы",
    description: "Скачивайте в PDF, DOCX или Markdown",
  },
  {
    icon: MessageSquare,
    title: "Умные вопросы",
    description: "Визард задаёт правильные вопросы и ничего не упустит",
  },
  {
    icon: Users,
    title: "Для всех",
    description: "Не нужен технический опыт — справится каждый",
  },
  {
    icon: BarChart3,
    title: "Аналитика",
    description: "Отслеживайте проекты и историю документов",
  },
];

const steps = [
  {
    step: "01",
    title: "Выберите тип проекта",
    description: "Сайт, мобильное приложение, бот или что-то другое",
  },
  {
    step: "02",
    title: "Ответьте на вопросы",
    description: "Умный визард проведёт вас через все важные аспекты",
  },
  {
    step: "03",
    title: "Получите документ",
    description: "Скачайте готовое ТЗ и отправьте разработчикам",
  },
];

const testimonials = [
  {
    quote: "Раньше на ТЗ уходила неделя, теперь — 15 минут. Разработчики счастливы.",
    author: "Алексей К.",
    role: "Владелец бизнеса",
  },
  {
    quote: "Наконец-то инструмент, который понимает, что нужно заказчику.",
    author: "Мария С.",
    role: "Маркетолог",
  },
  {
    quote: "Качество документов на уровне профессионального аналитика.",
    author: "Дмитрий П.",
    role: "Project Manager",
  },
];

const pricing = [
  {
    name: "Бесплатно",
    price: "0",
    description: "Попробовать сервис",
    features: ["3 документа", "1 проект", "PDF экспорт"],
    cta: "Начать бесплатно",
    href: "/register",
    popular: false,
  },
  {
    name: "Старт",
    price: "490",
    description: "Для фрилансеров",
    features: ["20 документов", "5 проектов", "Все форматы", "Email поддержка"],
    cta: "Выбрать",
    href: "/register?plan=start",
    popular: false,
  },
  {
    name: "Про",
    price: "990",
    description: "Для команд",
    features: [
      "Безлимит документов",
      "Безлимит проектов",
      "Приоритетная поддержка",
      "API доступ",
    ],
    cta: "Выбрать",
    href: "/register?plan=pro",
    popular: true,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-background py-20 sm:py-32">
        <div className="absolute inset-0 bg-hero-pattern opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4">Новинка: Генератор ТЗ для ботов</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Создайте{" "}
              <span className="gradient-text">профессиональное ТЗ</span>{" "}
              за 10 минут
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              PlayShot — умный помощник для создания технических заданий.
              Отвечайте на вопросы визарда, получайте готовый документ
              для разработчиков.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" asChild>
                <Link href="/wizard/website">
                  Создать ТЗ бесплатно
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="/features">Узнать больше</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Без регистрации • Без карты • Бесплатно
            </p>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { value: "10K+", label: "ТЗ создано" },
              { value: "15 мин", label: "Среднее время" },
              { value: "98%", label: "Довольных клиентов" },
              { value: "24/7", label: "Поддержка" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Всё, что нужно для создания ТЗ
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Больше не нужно быть техническим специалистом, чтобы составить
              качественное техническое задание
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-2xl border p-8 hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Как это работает
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Три простых шага до готового технического задания
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute top-8 left-full w-full h-0.5 bg-gray-200 hidden md:block" />
                )}
                <div className="relative bg-white rounded-2xl p-8 shadow-sm">
                  <span className="text-5xl font-bold text-primary-100">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <Link href="/wizard/website">
                Попробовать сейчас
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Что говорят клиенты
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border bg-white p-8"
              >
                <div className="flex gap-1 text-warning">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-6">
                  <p className="font-semibold">{item.author}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Простые и понятные тарифы
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Начните бесплатно, переходите на платный план когда понадобится
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-primary-500 text-white ring-4 ring-primary-500 ring-offset-2"
                    : "bg-white border"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-primary-600">
                    Популярный
                  </Badge>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className={`mt-1 text-sm ${plan.popular ? "text-primary-100" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
                <p className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}₽</span>
                  <span className={`text-sm ${plan.popular ? "text-primary-100" : "text-muted-foreground"}`}>
                    /месяц
                  </span>
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle2 className={`h-5 w-5 ${plan.popular ? "text-primary-200" : "text-success"}`} />
                      <span className="text-sm">{feature}</span>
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

          <div className="mt-8 text-center">
            <Link href="/pricing" className="text-primary-600 hover:underline">
              Сравнить все тарифы →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary-600 px-8 py-16 sm:px-16 sm:py-24">
            <div className="absolute inset-0 bg-hero-pattern opacity-10" />
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Готовы создать своё первое ТЗ?
              </h2>
              <p className="mt-4 text-lg text-primary-100">
                Присоединяйтесь к тысячам предпринимателей, которые экономят
                время с PlayShot
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/wizard/website">
                    Создать ТЗ бесплатно
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
