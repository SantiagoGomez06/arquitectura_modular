# TallerPro — Guía de integración completa

## Requisitos

- Node.js 20+
- PostgreSQL 15+
- npm
- `psql` en el PATH (cliente de PostgreSQL)

## Paso 1 — Base de datos

```bash
createdb tallerpro
export DATABASE_URL=postgresql://postgres:password@localhost:5432/tallerpro
bash database/setup.sh
```

En Windows (Git Bash o WSL), usa la misma variable `DATABASE_URL` antes de ejecutar `bash database/setup.sh`.

## Paso 2 — Backend (este repositorio)

```bash
cp .env.example .env
# Editar .env: DATABASE_URL, JWT_SECRET, CORS_ORIGIN, etc.
npm install
npm run dev
```

Verificar conexión:

```bash
npm run test:connection
```

Health check:

```bash
curl http://localhost:3000/api/health
```

## Paso 3 — Frontend

En el repositorio del frontend React (hermano de este proyecto):

```bash
cp .env.example .env
# VITE_API_URL=http://localhost:3000/api
# VITE_USE_MOCK=false
npm install
npm run dev
```

Abrir http://localhost:5173

## Credenciales de prueba

| Email                  | Contraseña | Rol           |
|------------------------|------------|---------------|
| admin@tallerpro.com    | Admin1234  | Administrador |
| mecanico@tallerpro.com | Meca1234   | Mecánico      |

## Verificación de integración

1. Login con **admin** → debe ver el Dashboard con datos del seed.
2. Login con **mecánico** → NO debe ver el Dashboard (redirige a `/clientes`).
3. Crear un cliente nuevo → debe aparecer en el listado.
4. Registrar un servicio → debe aparecer en el historial de la bicicleta.
5. Cambiar estado a **finalizado** → las métricas del dashboard deben actualizarse.

## Scripts útiles

| Comando | Descripción |
|---------|-------------|
| `bash database/setup.sh` | Aplica `schema.sql` + `seed.sql` |
| `psql $DATABASE_URL -f database/schema.sql` | Solo esquema |
| `psql $DATABASE_URL -f database/seed.sql` | Solo datos de prueba |
| `node database/hash-passwords.js` | Regenerar hashes bcrypt para el seed |
