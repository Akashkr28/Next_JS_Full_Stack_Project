import fs from "node:fs";
import path from "node:path";
import Database, { type Database as DatabaseConnection } from "better-sqlite3";

type GlobalWithDb = typeof globalThis & {
  __studyPlannerDb?: DatabaseConnection;
};

const globalForDb = globalThis as GlobalWithDb;

export function getDb() {
  if (!globalForDb.__studyPlannerDb) {
    const dbPath = resolveDatabasePath();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initialise(db);
    globalForDb.__studyPlannerDb = db;
  }

  return globalForDb.__studyPlannerDb;
}

function resolveDatabasePath() {
  const url = process.env.DATABASE_URL ?? "file:./data/study-planner.db";
  const rawPath = url.startsWith("file:") ? url.slice(5) : url;

  if (path.isAbsolute(rawPath)) {
    return rawPath;
  }

  return path.join(process.cwd(), "data", path.basename(rawPath));
}

function initialise(db: DatabaseConnection) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subject TEXT NOT NULL,
      priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
      due_date TEXT,
      status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'done')),
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      url TEXT NOT NULL,
      summary TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const taskCount = db.prepare("SELECT COUNT(*) AS count FROM tasks").get() as { count: number };
  if (taskCount.count === 0) {
    const insertTask = db.prepare(`
      INSERT INTO tasks (title, subject, priority, due_date, status, notes)
      VALUES (@title, @subject, @priority, @dueDate, @status, @notes)
    `);

    [
      {
        title: "Revise API route methods",
        subject: "Next.js",
        priority: "high",
        dueDate: "2026-06-12",
        status: "todo",
        notes: "Practice GET, POST, PATCH and DELETE with structured responses."
      },
      {
        title: "Prepare database schema notes",
        subject: "Full Stack",
        priority: "medium",
        dueDate: "2026-06-15",
        status: "todo",
        notes: "Explain how SQLite stores planner tasks."
      },
      {
        title: "Record demo walkthrough",
        subject: "Submission",
        priority: "low",
        dueDate: "2026-06-18",
        status: "done",
        notes: "Show routes, dashboard, and API testing."
      }
    ].forEach((task) => insertTask.run(task));
  }

  const resourceCount = db.prepare("SELECT COUNT(*) AS count FROM resources").get() as { count: number };
  if (resourceCount.count === 0) {
    const insertResource = db.prepare(`
      INSERT INTO resources (title, category, url, summary)
      VALUES (@title, @category, @url, @summary)
    `);

    [
      {
        title: "Next.js App Router Docs",
        category: "Framework",
        url: "https://nextjs.org/docs/app",
        summary: "Official reference for layouts, route handlers, server components, and server actions."
      },
      {
        title: "SQLite Tutorial",
        category: "Database",
        url: "https://www.sqlitetutorial.net/",
        summary: "Practical SQLite examples for tables, inserts, updates, deletes, and queries."
      },
      {
        title: "MDN HTTP Methods",
        category: "API Design",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
        summary: "Explains how GET, POST, PATCH, and DELETE should be used in HTTP APIs."
      }
    ].forEach((resource) => insertResource.run(resource));
  }
}
