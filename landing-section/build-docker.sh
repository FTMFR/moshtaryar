#!/bin/bash
# بیلد و اجرای پروژه با Docker
# با npm: بیلد محلی + تصویر سبک
# بدون npm: بیلد کامل داخل Docker (مناسب سرور)
set -e

if command -v npm &> /dev/null; then
  echo ">>> نصب وابستگی‌ها..."
  npm ci --no-audit --no-fund

  echo ">>> در حال بیلد پروژه..."
  npm run build

  echo ">>> ساخت تصویر (با خروجی از پیش بیلدشده)..."
  docker compose -f docker-compose.serve.yml build
  echo ">>> تمام شد. برای اجرا: docker compose -f docker-compose.serve.yml up -d"
else
  echo ">>> npm یافت نشد. بیلد کامل داخل Docker..."
  docker compose build
  echo ">>> تمام شد. برای اجرا: docker compose up -d"
fi
