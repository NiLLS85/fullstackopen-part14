# Full Stack Open: Next.js

Ejercicios del curso [Full Stack Open: Next.js](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs) de la Universidad de Helsinki (MOOC.fi).

Es la aplicación de blogs de las partes anteriores del curso, hecha otra vez con Next.js (App Router), React Server Components y Server Actions.

## Ejercicios por capítulo

| Capítulo | Ejercicios | Contenido |
| --- | --- | --- |
| 2 | 1 a 6 | Lista de blogs, formulario con Server Action, página de cada blog, botón de "like", orden por likes y búsqueda con parámetros de la URL |
| 3 | 7 a 10 | Despliegue en Vercel, base de datos PostgreSQL (Neon) con Drizzle ORM y migraciones, usuarios y página de cada usuario con sus blogs (consulta con `relations`) |

## Cómo arrancarlo

1. Copiar `.env.example` a `.env.local` y poner en `DATABASE_URL` la dirección de la base de datos.
2. Instalar y crear las tablas:

```bash
npm install
npx drizzle-kit migrate   # aplica las migraciones de la carpeta drizzle/
npm run dev               # desarrollo en http://localhost:3000
npm run build && npm start   # versión de producción
```

## Base de datos

En Vercel la base de datos es Neon y se usa su driver por HTTP (`drizzle-orm/neon-http`), como en el material del curso. Para trabajar en local con un PostgreSQL normal (por ejemplo en Docker), `db/index.ts` usa el driver `postgres` cuando la dirección no es de Neon.

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente escribió la mayor parte del código y lo comprobó en el navegador y con las pruebas.
