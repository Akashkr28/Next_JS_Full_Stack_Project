import Link from "next/link";
import { getTaskStats } from "@/lib/tasks";

export const dynamic = "force-static";

export default function HomePage() {
  const stats = getTaskStats();

  return (
    <section className="page-shell home-grid">
      <div className="intro">
        <p className="eyebrow">Next.js Full Stack Assignment</p>
        <h1>StudyFlow Planner</h1>
        <p>
          A compact study planner that demonstrates routing, layouts, rendering strategies, API CRUD,
          SQLite database integration, and server actions in one connected project.
        </p>
        <div className="button-row">
          <Link className="button primary" href="/dashboard">
            Open dashboard
          </Link>
          <Link className="button secondary" href="/topics">
            View concepts
          </Link>
        </div>
      </div>

      <div className="stat-grid" aria-label="Planner summary">
        <article className="stat">
          <strong>{stats.total}</strong>
          <span>Total tasks</span>
        </article>
        <article className="stat">
          <strong>{stats.open}</strong>
          <span>Open tasks</span>
        </article>
        <article className="stat">
          <strong>{stats.done}</strong>
          <span>Completed</span>
        </article>
      </div>
    </section>
  );
}
