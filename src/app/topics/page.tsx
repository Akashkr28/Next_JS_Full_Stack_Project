import Link from "next/link";
import { topics } from "@/lib/topics";

export const dynamic = "force-static";

export default function TopicsPage() {
  return (
    <section className="page-shell stack">
      <div className="page-heading">
        <div>
          <p className="eyebrow">SSG Route</p>
          <h1>Class concepts</h1>
          <p>Static pages are generated for stable learning notes that do not depend on request-time data.</p>
        </div>
      </div>

      <div className="topic-grid">
        {topics.map((topic) => (
          <Link className="topic-card" href={`/topics/${topic.slug}`} key={topic.slug}>
            <span>{topic.title}</span>
            <p>{topic.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
