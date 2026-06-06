import type { NewTaskInput, TaskPriority, TaskStatus, UpdateTaskInput } from "@/types/task";

const priorities: TaskPriority[] = ["low", "medium", "high"];
const statuses: TaskStatus[] = ["todo", "done"];

type Payload = Record<string, unknown>;

export function validateNewTask(payload: Payload): NewTaskInput {
  const title = readString(payload.title);
  const subject = readString(payload.subject);
  const priority = readString(payload.priority) || "medium";
  const dueDate = readOptionalString(payload.dueDate);
  const notes = readOptionalString(payload.notes);

  if (!title || title.length < 3) {
    throw new Error("Task title must be at least 3 characters.");
  }

  if (!subject || subject.length < 2) {
    throw new Error("Subject must be at least 2 characters.");
  }

  if (!priorities.includes(priority as TaskPriority)) {
    throw new Error("Priority must be low, medium, or high.");
  }

  return {
    title,
    subject,
    priority: priority as TaskPriority,
    dueDate,
    notes
  };
}

export function validateTaskUpdate(payload: Payload): UpdateTaskInput {
  const update: UpdateTaskInput = {};

  if ("title" in payload) {
    const title = readString(payload.title);
    if (!title || title.length < 3) {
      throw new Error("Task title must be at least 3 characters.");
    }
    update.title = title;
  }

  if ("subject" in payload) {
    const subject = readString(payload.subject);
    if (!subject || subject.length < 2) {
      throw new Error("Subject must be at least 2 characters.");
    }
    update.subject = subject;
  }

  if ("priority" in payload) {
    const priority = readString(payload.priority);
    if (!priorities.includes(priority as TaskPriority)) {
      throw new Error("Priority must be low, medium, or high.");
    }
    update.priority = priority as TaskPriority;
  }

  if ("status" in payload) {
    const status = readString(payload.status);
    if (!statuses.includes(status as TaskStatus)) {
      throw new Error("Status must be todo or done.");
    }
    update.status = status as TaskStatus;
  }

  if ("dueDate" in payload) {
    update.dueDate = readOptionalString(payload.dueDate);
  }

  if ("notes" in payload) {
    update.notes = readOptionalString(payload.notes);
  }

  if (Object.keys(update).length === 0) {
    throw new Error("Provide at least one field to update.");
  }

  return update;
}

export function parseId(value: string) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new Error("Invalid task id.");
  }
  return id;
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function readOptionalString(value: unknown) {
  const text = readString(value);
  return text.length > 0 ? text : null;
}
