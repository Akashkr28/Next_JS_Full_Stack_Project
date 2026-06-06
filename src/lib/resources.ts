import { getDb } from "@/lib/db";

export type Resource = {
  id: number;
  title: string;
  category: string;
  url: string;
  summary: string;
  createdAt: string;
};

type ResourceRow = {
  id: number;
  title: string;
  category: string;
  url: string;
  summary: string;
  created_at: string;
};

export function listResources() {
  const rows = getDb()
    .prepare(
      `SELECT id, title, category, url, summary, created_at
       FROM resources
       ORDER BY category ASC, id ASC`
    )
    .all() as ResourceRow[];

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    url: row.url,
    summary: row.summary,
    createdAt: row.created_at
  }));
}
