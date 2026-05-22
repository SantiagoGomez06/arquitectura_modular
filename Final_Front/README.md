# TallerPro — Frontend

Aplicación web SPA para la gestión administrativa de talleres de bicicletas en Colombia.

## Stack

- React 18+ (Vite)
- React Router v6
- Tailwind CSS v4
- Axios
- Context API + useReducer (auth)
- Recharts (dashboard)
- react-hot-toast

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
cp .env.example .env   # o editar .env directamente
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | Base URL de la API REST | `http://localhost:3000/api` |
| `VITE_USE_MOCK` | Usa datos mock locales (`true`/`false`) | `true` |

Con `VITE_USE_MOCK=true` no se requiere backend. Para integrar con el API real, pon `VITE_USE_MOCK=false` y levanta el backend en el puerto configurado.

## Credenciales demo (modo mock)

| Email | Contraseña | Rol |
|-------|------------|-----|
| admin@tallerpro.com | 1234 | administrador |
| mecanico@tallerpro.com | 1234 | mecánico |

El mecánico **no** tiene acceso a `/dashboard`.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Vista previa del build |

## Estructura del proyecto

```
src/
├── assets/
├── components/       # UI reutilizable
├── context/          # AuthContext (JWT en memoria)
├── hooks/            # useAuth, useApi, usePagination
├── layouts/          # AppLayout, AuthLayout
├── mocks/            # handlers.js (datos demo)
├── modules/
│   ├── auth/
│   ├── clientes/
│   ├── bicicletas/
│   ├── servicios/
│   └── dashboard/
├── routes/           # AppRouter, PrivateRoute, RoleRoute
├── services/         # Capa HTTP + integración mock
└── utils/
```

## Seguridad

- El **access token JWT** vive solo en memoria (Context), nunca en `localStorage` ni `sessionStorage`.
- El **refresh token** debe ir en cookie `httpOnly` (lo gestiona el backend).
- Interceptor Axios inyecta `Authorization: Bearer <token>`.
- Respuesta `401` → logout y redirección a `/login`.

## Rutas

| Ruta | Descripción | Rol |
|------|-------------|-----|
| `/login` | Inicio de sesión | Público |
| `/clientes` | Listado paginado | Todos |
| `/clientes/nuevo` | Crear cliente | Todos |
| `/clientes/:id` | Detalle + bicicletas | Todos |
| `/clientes/:id/editar` | Editar cliente | Todos |
| `/clientes/:clienteId/bicicletas/nueva` | Nueva bicicleta | Todos |
| `/clientes/:clienteId/bicicletas/:id/editar` | Editar bicicleta | Todos |
| `/bicicletas/:bicicletaId/servicios` | Historia clínica | Todos |
| `/dashboard` | Métricas y PDF | Solo administrador |

## Integración con backend

Los servicios en `src/services/` documentan cada endpoint. Al implementar el backend, usa las mismas rutas y contratos descritos en la sección siguiente y en los comentarios JSDoc de cada servicio.
