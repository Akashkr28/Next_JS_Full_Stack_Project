# StudyFlow Planner

StudyFlow Planner is a small full-stack Next.js app for managing study tasks. It is intentionally compact so the core class concepts are easy to review: routing, layouts, SSR, SSG, ISR, API routes, database CRUD, server actions, structured responses, and error handling.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- SQLite using `better-sqlite3`
- Global CSS styling

## Features Implemented

- Study task dashboard with create, read, update, and delete operations
- SQLite database connection with seed data
- JSON API routes with structured success/error responses
- Server Action form for quick task creation
- Server Action for clearing completed tasks
- Static concept pages generated at build time
- ISR resource page revalidated every 60 seconds
- SSR dashboard for fresh request-time database data

## How To Run Locally

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Environment Variables

```bash
DATABASE_URL=file:./data/study-planner.db
```

The app creates the SQLite file automatically on first run. The `data` folder is ignored by git so local database data is not committed.

## Database Setup

No manual migration command is required for this assignment project. The database schema is created in `src/lib/db.ts` when the first request touches the database.

Tables:

- `tasks`: stores planner tasks with title, subject, priority, due date, status, notes, and timestamps
- `resources`: stores reference links shown on the ISR page

## Routes And Pages

- `/`: Home page with project overview and task summary
- `/dashboard`: SSR dashboard for database-backed tasks
- `/topics`: SSG page listing static class concepts
- `/topics/[slug]`: SSG dynamic route generated with `generateStaticParams`
- `/resources`: ISR page listing seeded reference resources

## API Routes

- `GET /api/tasks`: returns all tasks
- `POST /api/tasks`: creates a task
- `GET /api/tasks/:id`: returns one task
- `PATCH /api/tasks/:id`: updates part of a task
- `PUT /api/tasks/:id`: also updates a task, included to show PUT support
- `DELETE /api/tasks/:id`: deletes a task

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Tasks fetched.",
  "data": []
}
```

Errors use the same shape with `success: false`, an error message, and optional details.

## Server Actions Used

Server Actions are defined in `src/app/actions.ts` with the `"use server"` directive.

- `createTaskAction`: handles the dashboard quick-add form without writing client-side fetch code
- `clearCompletedAction`: clears completed tasks and revalidates the dashboard

The difference from API Routes is intentional:

- API Routes expose JSON endpoints for browser/client integrations and external tools.
- Server Actions handle trusted form mutations directly from React components on the server.

## Rendering Strategies

- SSR: `/dashboard` uses `dynamic = "force-dynamic"` because it should show the latest task data at request time.
- SSG: `/topics` and `/topics/[slug]` use static data and `generateStaticParams`, so they can be generated at build time.
- ISR: `/resources` exports `revalidate = 60`, so the page is cached but refreshed periodically.

## Concepts Covered

- Next.js project setup
- File based routing
- Layouts in Next.js
- Multiple pages and route groups
- Dynamic routes
- Server Side Rendering
- Static Site Generation
- Incremental Static Regeneration
- API route handlers
- GET, POST, PUT/PATCH, and DELETE operations
- Database connection
- Structured API responses
- Proper error handling
- Server Actions
- `use server` directive
- Clear API Routes vs Server Actions use cases

## Assumptions And Limitations

- This project uses local SQLite for simple assignment review and local development.
- A public GitHub link and live deployed link should be added after pushing and deploying.
- For production hosting, use a platform that supports SQLite persistence or replace SQLite with a hosted database.

## Submission Links

- Public GitHub repository: add after pushing
- Live deployed link: add after deployment, if available
- Demo video link: add if required by the platform
