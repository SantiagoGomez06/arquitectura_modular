#!/bin/bash
set -e
echo "=== TallerPro DB Setup ==="
echo "1. Aplicando esquema..."
psql "$DATABASE_URL" -f database/schema.sql
echo "2. Cargando datos de prueba..."
psql "$DATABASE_URL" -f database/seed.sql
echo "3. Verificando tablas..."
psql "$DATABASE_URL" -c "\dt"
echo "=== Setup completado ==="
