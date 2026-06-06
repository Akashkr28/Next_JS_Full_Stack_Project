export const topics = [
  {
    slug: "app-router",
    title: "App Router and Layouts",
    summary: "Use nested folders to create pages, layouts, route handlers, and shared UI.",
    points: ["File based routing", "Root layout", "Nested route segments"]
  },
  {
    slug: "rendering",
    title: "Rendering Strategies",
    summary: "Choose SSR, SSG, or ISR based on when the data should be generated.",
    points: ["SSR for request-time dashboard data", "SSG for static learning topics", "ISR for refreshable resources"]
  },
  {
    slug: "full-stack-crud",
    title: "Full Stack CRUD",
    summary: "Connect route handlers and server actions to a database-backed planner.",
    points: ["SQLite connection", "Structured API responses", "Server action form submission"]
  }
];

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug) ?? null;
}
