import { PrismaClient, UserRole, SubscriptionPlan } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Создать админа
  const adminPassword = await hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@playshot.ru" },
    update: {},
    create: {
      email: "admin@playshot.ru",
      name: "Администратор",
      password: adminPassword,
      role: UserRole.ADMIN,
      emailVerified: new Date(),
      subscription: {
        create: {
          plan: SubscriptionPlan.AGENCY,
          status: "ACTIVE",
          currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        },
      },
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Создать тестового пользователя
  const userPassword = await hash("user123", 12);
  const user = await prisma.user.upsert({
    where: { email: "user@test.ru" },
    update: {},
    create: {
      email: "user@test.ru",
      name: "Тестовый пользователь",
      password: userPassword,
      role: UserRole.USER,
      emailVerified: new Date(),
      subscription: {
        create: {
          plan: SubscriptionPlan.FREE,
          status: "ACTIVE",
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      },
    },
  });
  console.log("✅ Test user created:", user.email);

  // Создать FAQ
  const faqItems = [
    {
      category: "general",
      question: "Что такое PlayShot?",
      answer:
        "PlayShot — это умный помощник для создания технических заданий на IT-проекты. Система задаёт правильные вопросы и формирует профессиональный документ, который можно отправить разработчикам.",
      order: 1,
    },
    {
      category: "general",
      question: "Для кого подходит PlayShot?",
      answer:
        "Для предпринимателей, маркетологов, менеджеров проектов — всех, кому нужно создать ТЗ на сайт, приложение или бот, но нет технического опыта для этого.",
      order: 2,
    },
    {
      category: "general",
      question: "Сколько времени занимает создание ТЗ?",
      answer:
        "В среднем 10-15 минут. Вы отвечаете на вопросы визарда, а система автоматически формирует документ.",
      order: 3,
    },
    {
      category: "pricing",
      question: "Есть ли бесплатный тариф?",
      answer:
        "Да! На бесплатном тарифе вы можете создать до 3 документов и попробовать все основные функции.",
      order: 1,
    },
    {
      category: "pricing",
      question: "Как работает подписка?",
      answer:
        "Подписка оформляется на месяц и автоматически продлевается. Вы можете отменить её в любой момент в личном кабинете.",
      order: 2,
    },
    {
      category: "pricing",
      question: "Какие способы оплаты доступны?",
      answer:
        "Банковские карты (Visa, MasterCard, МИР), СБП, ЮMoney и другие способы через ЮKassa.",
      order: 3,
    },
    {
      category: "documents",
      question: "В каких форматах можно скачать документ?",
      answer: "PDF, DOCX и Markdown. Все форматы доступны на любом тарифе.",
      order: 1,
    },
    {
      category: "documents",
      question: "Можно ли редактировать готовое ТЗ?",
      answer:
        "Да, вы можете скачать документ в формате DOCX и редактировать его в Word или Google Docs.",
      order: 2,
    },
    {
      category: "technical",
      question: "Мои данные в безопасности?",
      answer:
        "Абсолютно. Все данные хранятся на защищённых серверах в России. Мы используем шифрование и не передаём информацию третьим лицам.",
      order: 1,
    },
    {
      category: "technical",
      question: "Работает ли сервис на мобильных устройствах?",
      answer:
        "Да, сайт полностью адаптивен и работает на любых устройствах — смартфонах, планшетах, компьютерах.",
      order: 2,
    },
  ];

  for (const item of faqItems) {
    await prisma.faqItem.upsert({
      where: { id: `faq-${item.category}-${item.order}` },
      update: item,
      create: { id: `faq-${item.category}-${item.order}`, ...item },
    });
  }
  console.log("✅ FAQ items created:", faqItems.length);

  // Создать Wizard Tree для сайтов
  const websiteTree = await prisma.wizardTree.upsert({
    where: { slug: "website" },
    update: {},
    create: {
      slug: "website",
      name: "Создание сайта",
      description: "Помощник по выбору типа сайта и формированию ТЗ",
      category: "website",
      published: true,
      content: {
        initialStepId: "goal",
        steps: [
          {
            id: "goal",
            type: "question",
            title: "Какая главная цель вашего сайта?",
            description: "Выберите основную задачу, которую должен решать сайт",
            options: [
              {
                id: "sell-products",
                label: "Продавать товары онлайн",
                description: "Интернет-магазин с каталогом и корзиной",
                icon: "ShoppingCart",
                nextStepId: "products-count",
              },
              {
                id: "sell-services",
                label: "Продавать услуги",
                description: "Сайт для записи, бронирования, консультаций",
                icon: "Briefcase",
                nextStepId: "service-type",
              },
              {
                id: "present-company",
                label: "Представить компанию",
                description: "Корпоративный сайт или сайт-визитка",
                icon: "Building",
                nextStepId: "company-size",
              },
              {
                id: "collect-leads",
                label: "Собирать заявки",
                description: "Лендинг для рекламных кампаний",
                icon: "Target",
                nextStepId: "landing-features",
              },
            ],
          },
          {
            id: "products-count",
            type: "question",
            title: "Сколько товаров планируете продавать?",
            options: [
              {
                id: "few",
                label: "До 50 товаров",
                nextStepId: "shop-features",
                data: { shopSize: "small" },
              },
              {
                id: "medium",
                label: "50-500 товаров",
                nextStepId: "shop-features",
                data: { shopSize: "medium" },
              },
              {
                id: "many",
                label: "Более 500 товаров",
                nextStepId: "shop-features",
                data: { shopSize: "large" },
              },
            ],
          },
          {
            id: "shop-features",
            type: "multi-select",
            title: "Какие функции нужны магазину?",
            minSelections: 1,
            maxSelections: 10,
            options: [
              { id: "payment", label: "Онлайн-оплата" },
              { id: "delivery", label: "Расчёт доставки" },
              { id: "account", label: "Личный кабинет" },
              { id: "reviews", label: "Отзывы" },
              { id: "filters", label: "Фильтры и поиск" },
              { id: "promo", label: "Промокоды и акции" },
              { id: "crm", label: "Интеграция с CRM" },
              { id: "1c", label: "Интеграция с 1С" },
            ],
            nextStepId: "design-style",
          },
          {
            id: "service-type",
            type: "question",
            title: "Какой тип услуг?",
            options: [
              { id: "booking", label: "Услуги по записи", nextStepId: "booking-features" },
              { id: "consulting", label: "Консультации", nextStepId: "design-style" },
              { id: "education", label: "Обучение", nextStepId: "design-style" },
            ],
          },
          {
            id: "booking-features",
            type: "multi-select",
            title: "Функции для записи",
            minSelections: 1,
            options: [
              { id: "calendar", label: "Онлайн-календарь" },
              { id: "specialists", label: "Выбор специалиста" },
              { id: "prepayment", label: "Предоплата" },
              { id: "reminders", label: "Напоминания" },
            ],
            nextStepId: "design-style",
          },
          {
            id: "company-size",
            type: "question",
            title: "Размер компании?",
            options: [
              { id: "freelancer", label: "Фрилансер / ИП", nextStepId: "design-style" },
              { id: "small", label: "До 20 человек", nextStepId: "design-style" },
              { id: "medium", label: "20-100 человек", nextStepId: "design-style" },
              { id: "large", label: "Более 100 человек", nextStepId: "design-style" },
            ],
          },
          {
            id: "landing-features",
            type: "multi-select",
            title: "Элементы лендинга",
            minSelections: 1,
            options: [
              { id: "form", label: "Форма захвата" },
              { id: "quiz", label: "Квиз-опрос" },
              { id: "calculator", label: "Калькулятор" },
              { id: "video", label: "Видео" },
              { id: "testimonials", label: "Отзывы" },
              { id: "countdown", label: "Таймер" },
            ],
            nextStepId: "design-style",
          },
          {
            id: "design-style",
            type: "question",
            title: "Стиль дизайна",
            options: [
              { id: "minimal", label: "Минимализм", nextStepId: "budget" },
              { id: "corporate", label: "Корпоративный", nextStepId: "budget" },
              { id: "creative", label: "Креативный", nextStepId: "budget" },
              { id: "premium", label: "Премиум", nextStepId: "budget" },
            ],
          },
          {
            id: "budget",
            type: "slider",
            title: "Бюджет на сайт",
            min: 30000,
            max: 1000000,
            step: 10000,
            unit: "₽",
            nextStepId: "timeline",
          },
          {
            id: "timeline",
            type: "question",
            title: "Когда нужен сайт?",
            options: [
              { id: "asap", label: "Срочно (1-2 недели)", nextStepId: "contact" },
              { id: "month", label: "В течение месяца", nextStepId: "contact" },
              { id: "quarter", label: "В течение квартала", nextStepId: "contact" },
              { id: "no-rush", label: "Не спешим", nextStepId: "contact" },
            ],
          },
          {
            id: "contact",
            type: "input",
            title: "Контактные данные",
            fields: [
              { id: "name", label: "Имя", type: "text", required: true },
              { id: "email", label: "Email", type: "email", required: true },
              { id: "phone", label: "Телефон", type: "tel", required: false },
              { id: "company", label: "Компания", type: "text", required: false },
            ],
            nextStepId: "result",
          },
          {
            id: "result",
            type: "result",
            title: "Готово! Ваше ТЗ сформировано",
            description: "Скачайте документ или отправьте на email",
          },
        ],
      },
    },
  });
  console.log("✅ Website wizard tree created:", websiteTree.slug);

  // Создать статью
  const article = await prisma.article.upsert({
    where: { slug: "kak-sostavit-tz-na-sajt" },
    update: {},
    create: {
      slug: "kak-sostavit-tz-na-sajt",
      title: "Как составить ТЗ на сайт: полное руководство",
      excerpt:
        "Пошаговая инструкция по созданию технического задания, которое поймут разработчики и которое защитит ваши интересы.",
      content: `
# Как составить ТЗ на сайт: полное руководство

Техническое задание (ТЗ) — это документ, который описывает, каким должен быть ваш будущий сайт. Хорошее ТЗ экономит время, деньги и нервы.

## Зачем нужно ТЗ?

1. **Фиксирует договорённости** — разработчик не скажет "а вы не говорили"
2. **Помогает оценить стоимость** — точное ТЗ = точная смета
3. **Ускоряет разработку** — меньше вопросов и переделок
4. **Защищает от срыва сроков** — всё расписано заранее

## Что должно быть в ТЗ?

### 1. Общая информация
- Название проекта
- Цели и задачи сайта
- Целевая аудитория
- Конкуренты и референсы

### 2. Функциональные требования
- Структура сайта (карта страниц)
- Описание каждой страницы
- Интерактивные элементы
- Интеграции (CRM, платёжные системы)

### 3. Требования к дизайну
- Стиль и настроение
- Цветовая гамма
- Примеры понравившихся сайтов
- Требования к адаптивности

### 4. Технические требования
- Выбор CMS или фреймворка
- Хостинг и домен
- SEO-требования
- Безопасность

### 5. Контент
- Кто готовит тексты?
- Кто делает фотографии?
- Сколько страниц?

## Типичные ошибки

❌ "Сделайте красиво" — что такое красиво?
❌ "Как у Apple, но бюджет 50 000" — нереалистичные ожидания
❌ "Потом добавим" — размытые границы проекта

## Как упростить задачу?

Используйте **PlayShot** — наш визард задаст правильные вопросы и автоматически сформирует профессиональное ТЗ.

[Создать ТЗ бесплатно →](/wizard/website)
      `,
      category: "guides",
      tags: ["ТЗ", "разработка", "сайт"],
      published: true,
      publishedAt: new Date(),
    },
  });
  console.log("✅ Article created:", article.slug);

  // Настройки
  await prisma.setting.upsert({
    where: { key: "site" },
    update: {},
    create: {
      key: "site",
      value: {
        name: "PlayShot",
        description: "Генератор ТЗ для IT-проектов",
        email: "hello@playshot.ru",
        phone: "+7 (999) 123-45-67",
      },
    },
  });
  console.log("✅ Settings created");

  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
