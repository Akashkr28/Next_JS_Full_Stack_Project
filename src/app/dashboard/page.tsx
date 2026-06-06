import { ApiTaskBoard } from "@/components/ApiTaskBoard";
import { ClearCompletedForm } from "@/components/ClearCompletedForm";
import { TaskCreateForm } from "@/components/TaskCreateForm";
import { getTaskStats, listTasks } from "@/lib/tasks";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const tasks = listTasks();
  const stats = getTaskStats();

  return (
    <section className="page-shell dashboard-shell">
      <div className="dashboard-titlebar">
        <div>
          <p className="eyebrow">SSR Dashboard</p>
          <h1>Today&apos;s planner</h1>
          <p>Plan assignments, track API changes, and keep the submission work moving.</p>
        </div>
        <ClearCompletedForm />
      </div>

      <div className="stat-grid dashboard-stats">
        <article className="stat">
          <strong>{stats.open}</strong>
          <span>Open</span>
        </article>
        <article className="stat">
          <strong>{stats.done}</strong>
          <span>Done</span>
        </article>
        <article className="stat">
          <strong>{stats.total}</strong>
          <span>Total</span>
        </article>
      </div>

      <div className="dashboard-grid">
        <TaskCreateForm />
        <ApiTaskBoard initialTasks={tasks} />
      </div>
    </section>
  );
}
