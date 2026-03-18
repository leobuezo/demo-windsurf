# Demo Windsurf

Aplicación demo construida con Next.js (App Router) y Tailwind CSS. Incluye un API mock servido con Bun para exponer posts y talks, y pruebas con Jest + React Testing Library.

## Requisitos previos
- Node.js 18+ y npm
- Bun 1.x (solo necesario para correr el API local)

## Instalación
```bash
npm install
```

## Frontend (Next.js)
- Desarrollo: `npm run dev` levanta la app en http://localhost:3000.
- Build de producción: `npm run build`.
- Servir el build: `npm run start` (requiere haber ejecutado el build).
- Linter: `npm run lint`.

## Backend local (API con Bun)
- Datos servidos desde `lib/posts.ts` y `lib/talks.ts`.
- Endpoints disponibles:
  - `GET /posts`
  - `GET /posts/:slug`
  - `GET /talks`
  - `GET /talks/:slug`
- Puerto por defecto: `4000` (puedes sobrescribir con la variable `PORT`).
- Ejecutar en local (requiere Bun):
```bash
npm run bun:server
# o directamente
bun run server.ts
```
Mantén este proceso en otra terminal si también ejecutas el frontend.

## Pruebas (Jest + React Testing Library)
- Ejecutar una vez: `npm test`.
- Modo watch: `npm run test:watch`.
- Filtrar por nombre: `npm test -- <pattern>` (usa el patrón de Jest, p. ej. `npm test -- PostCard`).
Los tests viven en `__tests__/` y corren en entorno `jsdom`.

## Pruebas E2E (Playwright)
- Ubicación: `__tests__/e2e`. Configuración en `playwright.config.ts`.
- Requisitos:
  1. Instalar navegadores de Playwright (una vez): `npx playwright install --with-deps`
  2. Servidor Next en marcha: `npm run dev` (usa baseURL `http://localhost:3000/`).
  3. Backend Bun en marcha: `npm run bun:server` (sirve el API en `http://localhost:4000/`).
- Ejecutar toda la suite: `npm run test:e2e`
- Ejecutar un archivo específico: `npx playwright test __tests__/e2e/blog.spec.ts`
- Ejecutar en un proyecto/device puntual:
  - Chromium (desktop): `npx playwright test __tests__/e2e/blog.spec.ts --project=chromium`
  - Firefox (desktop): `npx playwright test __tests__/e2e/blog.spec.ts --project=firefox`
  - Safari (desktop WebKit): `npx playwright test __tests__/e2e/blog.spec.ts --project=webkit`
  - Safari móvil emulado (iPhone 15 Pro): `npx playwright test __tests__/e2e/blog.spec.ts --project=mobile-safari`
  - Chrome móvil emulado (Pixel 7): `npx playwright test __tests__/e2e/blog.spec.ts --project=mobile-chrome`
- Reporte HTML: `npx playwright show-report`
- Ver un trace de un fallo: `npx playwright show-trace test-results/<ruta-del-trace>.zip`
- UI runner (opcional): `npx playwright test --ui`


## Scripts disponibles
| Script | Comando | Uso |
| --- | --- | --- |
| `dev` | `next dev` | Servidor frontend en desarrollo |
| `build` | `next build` | Compilación de producción |
| `start` | `next start` | Servir la build generada |
| `lint` | `eslint` | Revisar lint del proyecto |
| `test` | `jest` | Ejecutar la suite de tests una vez |
| `test:watch` | `jest --watch` | Ejecutar tests en modo watch |
| `bun:server` | `bun run server.ts` | Servir el API mock con Bun |

## FAQ rápida
- ¿Puedo correr frontend y backend a la vez? Sí: ejecuta `npm run dev` y `npm run bun:server` en terminales separadas.
