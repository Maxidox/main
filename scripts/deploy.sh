#!/bin/bash
set -e

echo "Deploying PlayShot..."

# Pull latest code
git pull origin main

# Build and restart
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d

# Run migrations
docker-compose -f docker-compose.prod.yml exec app npx prisma migrate deploy

echo "Deployment complete!"
