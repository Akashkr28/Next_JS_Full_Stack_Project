import { getDb } from "@/lib/db";
import type { NewTaskInput, Task, UpdateTaskInput } from "@/types/task";

type TaskRow = {
  id: number;
  title: string;
  subject: string;
  priority: Task["priority"];
  due_date: string | null;
  status: Task["status"];
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export function listTasks() {
  const rows = getDb()
    .prepare(
      `SELECT id, title, subject, priority, due_date, status, notes, created_at, updated_at
       FROM tasks
       ORDER BY status ASC, due_date IS NULL, due_date ASC, id DESC`
    )
    .all() as TaskRow[];

  return rows.map(mapTask);
}

export function listOpenTasks() {
  const rows = getDb()
    .prepare(
      `SELECT id, title, subject, priority, due_date, status, notes, created_at, updated_at
       FROM tasks
       WHERE status = 'todo'
       ORDER BY due_date IS NULL, due_date ASC, id DESC`
    )
    .all() as TaskRow[];

  return rows.map(mapTask);
}

export function getTask(id: number) {
  const row = getDb()
    .prepare(
      `SELECT id, title, subject, priority, due_date, status, notes, created_at, updated_at
       FROM tasks
       WHERE id = ?`
    )
    .get(id) as TaskRow | undefined;

  return row ? mapTask(row) : null;
}

export function createTask(input: NewTaskInput) {
  const result = getDb()
    .prepare(
      `INSERT INTO tasks (title, subject, priority, due_date, notes)
       VALUES (@title, @subject, @priority, @dueDate, @notes)`
    )
    .run({
      title: input.title,
      subject: input.subject,
      priority: input.priority,
      dueDate: input.dueDate ?? null,
      notes: input.notes ?? null
    });

  return getTask(Number(result.lastInsertRowid));
}

export function updateTask(id: number, input: UpdateTaskInput) {
  const current = getTask(id);
  if (!current) {
    return null;
  }

  const next = {
    title: input.title ?? current.title,
    subject: input.subject ?? current.subject,
    priority: input.priority ?? current.priority,
    dueDate: input.dueDate === undefined ? current.dueDate : input.dueDate,
    status: input.status ?? current.status,
    notes: input.notes === undefined ? current.notes : input.notes,
    id
  };

  getDb()
    .prepare(
      `UPDATE tasks
       SET title = @title,
           subject = @subject,
           priority = @priority,
           due_date = @dueDate,
           status = @status,
           notes = @notes,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = @id`
    )
    .run(next);

  return getTask(id);
}

export function deleteTask(id: number) {
  const result = getDb().prepare("DELETE FROM tasks WHERE id = ?").run(id);
  return result.changes > 0;
}

export function deleteCompletedTasks() {
  return getDb().prepare("DELETE FROM tasks WHERE status = 'done'").run().changes;
}

export function getTaskStats() {
  const rows = getDb()
    .prepare("SELECT status, COUNT(*) AS count FROM tasks GROUP BY status")
    .all() as Array<{ status: Task["status"]; count: number }>;

  const stats = { todo: 0, done: 0 };
  rows.forEach((row) => {
    stats[row.status] = row.count;
  });

  return {
    open: stats.todo,
    done: stats.done,
    total: stats.todo + stats.done
  };
}

function mapTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    subject: row.subject,
    priority: row.priority,
    dueDate: row.due_date,
    status: row.status,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
