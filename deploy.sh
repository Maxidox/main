#!/bin/bash

# Скрипт развертывания PlayShot на сервере
# Использование: ./deploy.sh [production|staging]

ENV=${1:-production}

echo "🚀 Развертывание PlayShot ($ENV)"

# Проверка Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен"
    exit 1
fi

# Остановка старых контейнеров
echo "📦 Остановка старых контейнеров..."
docker compose down

# Получение последних изменений (если используется Git)
if [ -d .git ]; then
    echo "📥 Обновление кода..."
    git pull
fi

# Установка зависимостей
echo "📦 Установка зависимостей..."
npm install

# Генерация Prisma Client
echo "🔧 Генерация Prisma Client..."
npx prisma generate

# Сборка Docker образа
echo "🏗️  Сборка Docker образа..."
docker compose build app

# Запуск базы данных
echo "🗄️  Запуск базы данных..."
docker compose up -d postgres redis

# Ожидание готовности БД
echo "⏳ Ожидание готовности базы данных..."
sleep 10

# Применение миграций
echo "🔄 Применение миграций..."
npx prisma migrate deploy

# Заполнение начальными данными (только для первого запуска)
# echo "🌱 Заполнение базы данных..."
# npx prisma db seed

# Запуск приложения
echo "🚀 Запуск приложения..."
docker compose up -d app

# Запуск Nginx (если есть)
if [ -f "nginx.conf" ]; then
    echo "🌐 Запуск Nginx..."
    docker compose up -d nginx
fi

echo ""
echo "✅ Развертывание завершено!"
echo ""
docker compose ps
echo ""
echo "📝 Логи: docker compose logs -f app"
echo "🔍 Статус: docker compose ps"
echo "🛑 Остановка: docker compose down"
