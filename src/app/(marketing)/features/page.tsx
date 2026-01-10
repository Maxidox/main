import Link from "next/link";
import {
  Wand2,
  FileText,
  Download,
  Clock,
  Shield,
  Zap,
  Users,
  BarChart3,
  MessageSquare,
  Palette,
  Globe,
  Bot,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Wand2,
    title: "Умный визард",
    description:
      "Система задаёт правильные вопросы в нужном порядке. Вы отвечаете — она строит ТЗ.",
    color: "text-primary-500",
    bg: "bg-primary-50",
  },
  {
    icon: FileText,
    title: "Профессиональные шаблоны",
    description:
      "Готовые шаблоны для сайтов, приложений, ботов. Структурированные и понятные разработчикам.",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    icon: Download,
    title: "Экспорт в любой формат",
    description:
      "Скачивайте документы в PDF, DOCX или Markdown. Редактируйте в любом редакторе.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: Clock,
    title: "Быстрое создание",
    description:
      "10-15 минут вместо нескольких дней. Визард не забудет важные вопросы.",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Shield,
    title: "Защита данных",
    description:
      "Все данные хранятся на защищённых серверах. Шифрование и резервное копирование.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Users,
    title: "Для всех",
    description:
      "Не нужен технический опыт. Простые вопросы на понятном языке.",
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    icon: BarChart3,
    title: "История проектов",
    description:
      "Все документы сохраняются в личном кабинете. Возвращайтесь к ним в любой момент.",
    color: "text-cyan-500",
    bg: "bg-cyan-50",
  },
  {
    icon: MessageSquare,
    title: "Поддержка",
    description:
      "Помощь по email и в Telegram. На платных тарифах — приоритетная поддержка.",
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    icon: Zap,
    title: "Интеграции",
    description:
      "API для интеграции с вашими системами. Автоматизируйте создание ТЗ.",
    color: "text-red-500",
    bg: "bg-red-50",
  },
];

const projectTypes = [
  {
    icon: Globe,
    title: "Сайты",
    items: [
      "Интернет-магазины",
      "Корпоративные сайты",
      "Landing pages",
      "Сайты-визитки",
      "Порталы",
      "Блоги",
    ],
  },
  {
    icon: Bot,
    title: "Боты",
    items: [
      "Telegram боты",
      "WhatsApp боты",
      "Чат-боты для сайта",
      "Боты для поддержки",
      "Боты для продаж",
    ],
  },
  {
    icon: Palette,
    title: "Приложения",
    items: [
      "iOS приложения",
      "Android приложения",
      "Кроссплатформенные",
      "PWA",
      "Мини-приложения",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <Badge className="mb-4">Возможности</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Всё для создания идеального ТЗ
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            PlayShot помогает превратить идею в структурированный документ,
            который поймут разработчики
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/wizard/website">
              Попробовать бесплатно
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border p-8 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg}`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Types */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Какие проекты поддерживаются</h2>
            <p className="mt-4 text-muted-foreground">
              Визарды для разных типов IT-проектов
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {projectTypes.map((type) => (
              <div key={type.title} className="rounded-2xl bg-white p-8 border">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50">
                  <type.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{type.title}</h3>
                <ul className="mt-4 space-y-2">
                  {type.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Как это работает</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: "1", title: "Выберите тип проекта", desc: "Сайт, бот или приложение" },
              { step: "2", title: "Ответьте на вопросы", desc: "Визард проведёт по всем этапам" },
              { step: "3", title: "Проверьте результат", desc: "Просмотрите сформированное ТЗ" },
              { step: "4", title: "Скачайте документ", desc: "PDF, DOCX или Markdown" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-500 text-white text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-3xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold">Готовы создать своё первое ТЗ?</h2>
          <p className="mt-4 text-primary-100">
            Бесплатно, без регистрации, за 10 минут
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8"
            asChild
          >
            <Link href="/wizard/website">
              Начать сейчас
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
