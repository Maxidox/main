#!/bin/bash
set -e

BACKUP_DIR="/backups"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP_FILE="$BACKUP_DIR/playshot_$DATE.sql"

echo "Creating backup..."

# Create backup directory
mkdir -p $BACKUP_DIR

# Dump database
docker-compose -f docker-compose.prod.yml exec -T postgres \
  pg_dump -U postgres playshot > $BACKUP_FILE

# Compress
gzip $BACKUP_FILE

# Remove old backups (keep last 7 days)
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete

echo "Backup complete: ${BACKUP_FILE}.gz"
