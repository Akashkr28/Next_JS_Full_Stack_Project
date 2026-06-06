"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Task } from "@/types/task";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  details?: unknown;
};

export function ApiTaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [status, setStatus] = useState("Ready");
  const openCount = useMemo(() => tasks.filter((task) => task.status === "todo").length, [tasks]);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  async function refreshTasks() {
    const response = await fetch("/api/tasks");
    const json = (await response.json()) as ApiResponse<Task[]>;
    if (!json.success) {
      setStatus(json.message);
      return;
    }
    setTasks(json.data);
    setStatus("Fetched tasks with GET /api/tasks");
  }

  async function createViaApi(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        subject: formData.get("subject"),
        priority: formData.get("priority"),
        dueDate: formData.get("dueDate"),
        notes: formData.get("notes")
      })
    });

    const json = (await response.json()) as ApiResponse<Task>;
    if (!json.success) {
      setStatus(`${json.message} ${String(json.details ?? "")}`);
      return;
    }

    event.currentTarget.reset();
    setTasks((current) => [json.data, ...current]);
    setStatus("Created task with POST /api/tasks");
  }

  async function toggleTask(task: Task) {
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: task.status === "todo" ? "done" : "todo" })
    });
    const json = (await response.json()) as ApiResponse<Task>;

    if (!json.success) {
      setStatus(json.message);
      return;
    }

    setTasks((current) => current.map((item) => (item.id === task.id ? json.data : item)));
    setStatus("Updated task with PATCH /api/tasks/:id");
  }

  async function removeTask(id: number) {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    const json = (await response.json()) as ApiResponse<{ id: number }>;

    if (!json.success) {
      setStatus(json.message);
      return;
    }

    setTasks((current) => current.filter((task) => task.id !== id));
    setStatus("Deleted task with DELETE /api/tasks/:id");
  }

  return (
    <section className="panel task-board">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">API Routes</p>
          <h2>Planner tasks</h2>
        </div>
        <button className="button ghost" type="button" onClick={refreshTasks}>
          Refresh
        </button>
      </div>

      <form className="compact-form" onSubmit={createViaApi}>
        <input className="api-title" name="title" placeholder="Create through API" required minLength={3} />
        <input className="api-subject" name="subject" placeholder="Subject" required minLength={2} />
        <select className="api-priority" name="priority" defaultValue="medium" aria-label="Priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input className="api-date" name="dueDate" type="date" aria-label="Due date" />
        <input className="api-notes" name="notes" placeholder="Notes" aria-label="Notes" />
        <button className="button secondary api-submit" type="submit">
          POST
        </button>
      </form>

      <div className="board-status">
        <span>{openCount} open</span>
        <span>{status}</span>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <article className={`task-card ${task.status} priority-${task.priority}`} key={task.id}>
            <div>
              <div className="task-topline">
                <p className="task-subject">{task.subject}</p>
                <span className={`status-pill ${task.status}`}>{task.status === "todo" ? "Open" : "Done"}</span>
              </div>
              <h3>{task.title}</h3>
              {task.notes ? <p>{task.notes}</p> : null}
              <div className="meta-row">
                <span className={`badge ${task.priority}`}>{task.priority}</span>
                <span>{task.dueDate ? `Due ${task.dueDate}` : "No due date"}</span>
              </div>
            </div>

            <div className="task-actions">
              <button className="button ghost" type="button" onClick={() => toggleTask(task)}>
                {task.status === "todo" ? "Done" : "Reopen"}
              </button>
              <button className="button danger" type="button" onClick={() => removeTask(task.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
