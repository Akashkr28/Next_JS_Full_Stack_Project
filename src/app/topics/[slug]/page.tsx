import { notFound } from "next/navigation";
import { getTopic, topics } from "@/lib/topics";

export const dynamic = "force-static";

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export default async function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);

  if (!topic) {
    notFound();
  }

  return (
    <section className="page-shell stack narrow">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Generated at build time</p>
          <h1>{topic.title}</h1>
          <p>{topic.summary}</p>
        </div>
      </div>

      <div className="panel">
        <h2>What this project shows</h2>
        <ul className="check-list">
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
