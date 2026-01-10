# Развертывание PlayShot на сервере

## Быстрый старт

### 1. Подготовка сервера

```bash
# Обновить систему
sudo apt update && sudo apt upgrade -y

# Установить Docker и Docker Compose
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Установить Docker Compose
sudo apt install docker-compose-plugin -y
```

### 2. Загрузка проекта

```bash
# Клонировать или загрузить проект
cd /var/www
git clone <your-repo> playshot
cd playshot

# Или загрузить через scp/rsync
# rsync -avz --exclude node_modules --exclude .next /path/to/playshot/ user@server:/var/www/playshot/
```

### 3. Настройка окружения

```bash
# Создать .env файл
nano .env
```

Добавить:
```env
DATABASE_URL="postgresql://postgres:your_strong_password@postgres:5432/playshot?schema=public"

NEXTAUTH_SECRET="your_generated_secret_here"
NEXTAUTH_URL="https://your-domain.com"

GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"

YOOKASSA_SHOP_ID="your_shop_id"
YOOKASSA_SECRET_KEY="your_secret_key"

NEXT_PUBLIC_APP_URL="https://your-domain.com"
```

### 4. Запуск

```bash
# Запустить базу данных
docker compose up -d postgres redis

# Дождаться готовности БД (10-15 секунд)
sleep 15

# Применить миграции
npm install
npx prisma migrate deploy
npx prisma db seed

# Собрать и запустить приложение
docker compose up -d app
```

## Полный docker-compose.yml для production

Создайте `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: playshot-postgres
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: playshot
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - playshot-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: playshot-redis
    restart: always
    volumes:
      - redis_data:/data
    networks:
      - playshot-network
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: playshot-app
    restart: always
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
      - NEXTAUTH_URL=${NEXTAUTH_URL}
      - GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID}
      - GOOGLE_CLIENT_SECRET=${GOOGLE_CLIENT_SECRET}
      - YOOKASSA_SHOP_ID=${YOOKASSA_SHOP_ID}
      - YOOKASSA_SECRET_KEY=${YOOKASSA_SECRET_KEY}
      - NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    networks:
      - playshot-network

  nginx:
    image: nginx:alpine
    container_name: playshot-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certs:/etc/nginx/certs:ro
    depends_on:
      - app
    networks:
      - playshot-network

volumes:
  postgres_data:
  redis_data:

networks:
  playshot-network:
    driver: bridge
```

## Конфигурация Nginx

Создайте `nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    upstream nextjs {
        server app:3000;
    }

    server {
        listen 80;
        server_name your-domain.com www.your-domain.com;

        location / {
            proxy_pass http://nextjs;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }
    }

    # Для SSL добавьте:
    # server {
    #     listen 443 ssl http2;
    #     server_name your-domain.com;
    #     
    #     ssl_certificate /etc/nginx/certs/fullchain.pem;
    #     ssl_certificate_key /etc/nginx/certs/privkey.pem;
    #     
    #     location / {
    #         proxy_pass http://nextjs;
    #         # ... остальные proxy настройки
    #     }
    # }
}
```

## SSL сертификат (Let's Encrypt)

```bash
# Установить certbot
sudo apt install certbot python3-certbot-nginx -y

# Получить сертификат
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Автообновление
sudo certbot renew --dry-run
```

## Команды управления

```bash
# Запуск
docker compose -f docker-compose.prod.yml up -d

# Остановка
docker compose -f docker-compose.prod.yml down

# Просмотр логов
docker compose -f docker-compose.prod.yml logs -f app

# Перезапуск после изменений
docker compose -f docker-compose.prod.yml up -d --build app

# Миграции
docker compose -f docker-compose.prod.yml exec app npx prisma migrate deploy

# Бэкап БД
docker exec playshot-postgres pg_dump -U postgres playshot > backup_$(date +%Y%m%d).sql

# Восстановление БД
docker exec -i playshot-postgres psql -U postgres playshot < backup.sql
```

## Мониторинг

```bash
# Статус контейнеров
docker ps

# Использование ресурсов
docker stats

# Проверка здоровья
docker inspect playshot-postgres | grep -A 10 Health
```

## Безопасность

1. **Изменить пароли** в `.env`
2. **Настроить firewall**:
   ```bash
   sudo ufw allow 22
   sudo ufw allow 80
   sudo ufw allow 443
   sudo ufw enable
   ```
3. **Настроить fail2ban** для защиты от брутфорса
4. **Регулярные бэкапы** БД

## Обновление проекта

```bash
# Получить новую версию
git pull

# Пересобрать и перезапустить
docker compose -f docker-compose.prod.yml up -d --build app

# Применить миграции если есть
docker compose -f docker-compose.prod.yml exec app npx prisma migrate deploy
```

## Troubleshooting

### Проблемы с БД
```bash
# Проверить подключение
docker exec playshot-postgres psql -U postgres -c "SELECT 1"

# Пересоздать БД
docker compose -f docker-compose.prod.yml down -v
docker compose -f docker-compose.prod.yml up -d
```

### Проблемы с приложением
```bash
# Логи
docker logs playshot-app --tail 100 -f

# Перезапуск
docker restart playshot-app
```
