import { listResources } from "@/lib/resources";

export const revalidate = 60;

export default function ResourcesPage() {
  const resources = listResources();

  return (
    <section className="page-shell stack">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ISR Route</p>
          <h1>Submission resources</h1>
          <p>
            This page is statically generated and revalidated every 60 seconds, which fits reference
            data that changes occasionally.
          </p>
        </div>
      </div>

      <div className="resource-list">
        {resources.map((resource) => (
          <article className="resource-row" key={resource.id}>
            <div>
              <span className="badge blue">{resource.category}</span>
              <h2>{resource.title}</h2>
              <p>{resource.summary}</p>
            </div>
            <a className="button ghost" href={resource.url} target="_blank" rel="noreferrer">
              Open
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
