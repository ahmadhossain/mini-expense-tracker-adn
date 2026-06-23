#!/bin/sh
set -e

echo "Waiting for database and running migrations..."
attempt=0
max_attempts=30

until npx prisma migrate deploy; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge "$max_attempts" ]; then
    echo "Failed to connect to database after $max_attempts attempts"
    exit 1
  fi
  echo "Database not ready, retrying in 2s... (attempt $attempt/$max_attempts)"
  sleep 2
done

echo "Starting server..."
exec node src/server.js
