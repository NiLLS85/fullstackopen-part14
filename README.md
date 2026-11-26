# Full Stack Open: Next.js

Ejercicios del curso [Full Stack Open: Next.js](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs) de la Universidad de Helsinki (MOOC.fi).

Es la aplicación de blogs de las partes anteriores del curso, hecha otra vez con Next.js (App Router), React Server Components y Server Actions.

**App publicada en Vercel:** <https://fullstackopen-part14-sand.vercel.app>

## Ejercicios por capítulo

| Capítulo | Ejercicios | Contenido |
| --- | --- | --- |
| 2 | 1 a 6 | Lista de blogs, formulario con Server Action, página de cada blog, botón de "like", orden por likes y búsqueda con parámetros de la URL |
| 3 | 7 a 10 | Despliegue en Vercel, base de datos PostgreSQL (Neon) con Drizzle ORM y migraciones, usuarios y página de cada usuario con sus blogs (consulta con `relations`) |
| 4 | 11 a 25 | Login con NextAuth y bcryptjs, registro con validaciones (`useActionState`), notificaciones con React Context, estilos con Tailwind CSS, página "me" con token para la API, `/api/me` con `Authorization: Bearer`, lista de lectura, portada en MDX, rutas para las pruebas y pruebas E2E oficiales con Playwright en GitHub Actions |

## Cómo arrancarlo

1. Copiar `.env.example` a `.env.local` y rellenar `DATABASE_URL` (dirección de la base de datos) y `AUTH_SECRET` (se genera con `npx auth secret`).
2. Instalar y crear las tablas:

```bash
npm install
npx drizzle-kit migrate   # aplica las migraciones de la carpeta drizzle/
npm run dev               # desarrollo en http://localhost:3000
npm run build && npm start   # versión de producción (fuera de Vercel necesita AUTH_URL)
```

## Qué hace

- Lista de blogs ordenada por likes, con búsqueda por título (`/blogs?filter=...`).
- Página de cada blog con botón de "like" y botón para añadirlo a la lista de lectura.
- Registro (`/register`), inicio y cierre de sesión. Las contraseñas se guardan con `bcryptjs`.
- Crear blogs solo con la sesión iniciada; los errores de cada campo salen debajo del campo.
- Página `/me` con los datos del usuario, su token para la API y su lista de lectura (sin leer y leídos).
- `GET /api/me` devuelve el usuario si la petición lleva `Authorization: Bearer <token>`, y 401 si no.
- La portada es un archivo MDX (`app/homepage.mdx`).

## Pruebas

Son las pruebas oficiales del curso ([next-js-tests](https://github.com/fullstack-hy2020/next-js-tests)), con Playwright, en `tests/`.

- En local: crear `.env.test` con `DATABASE_URL` de una base de datos solo para pruebas, `NEXTAUTH_SECRET`, `NEXTAUTH_URL=http://localhost:3000` y `NODE_ENV=test`, y lanzar `npm run test:e2e`.
- En GitHub Actions las lanza el workflow `.github/workflows/playwright.yml` en cada *push*. En vez de una base de datos de Neon con secretos del repositorio (como propone el README de las pruebas), el workflow levanta un PostgreSQL desechable como servicio y crea las tablas con `drizzle-kit push`, así que no hace falta configurar nada.
- Las rutas `DELETE /api/testing/reset` y `POST /api/testing/users` solo funcionan fuera de producción (en producción responden 403). Las usan las pruebas para vaciar la base de datos y crear usuarios.

## Despliegue en Vercel

El proyecto se importa en Vercel desde GitHub. La base de datos de producción es Neon, conectada desde la pestaña Storage del proyecto (Vercel añade sola la variable `DATABASE_URL`). Además hay que poner `AUTH_SECRET` en Settings > Environment Variables.

Vercel usa el script `vercel-build` (`drizzle-kit migrate && next build`), así que las migraciones se aplican solas en cada despliegue.

## Base de datos

En Vercel la base de datos es Neon y se usa su driver por HTTP (`drizzle-orm/neon-http`), como en el material del curso. Para trabajar en local con un PostgreSQL normal (por ejemplo en Docker), `db/index.ts` usa el driver `postgres` cuando la dirección no es de Neon.

Tablas: `users`, `blogs` y `reading_list` (usuario, blog y si está leído). Las migraciones están en `drizzle/`.

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente escribió la mayor parte del código y lo comprobó en el navegador y con las pruebas.
