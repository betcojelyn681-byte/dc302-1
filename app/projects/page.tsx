export const metadata = {
  title: "Projects | Jelyn Betco",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="mt-4 space-y-2">
        {[
          { slug: "portfolio", name: "Portfolio" },
          { slug: "todo-app", name: "Todo App" },
          { slug: "weather-app", name: "Weather App" },
        ].map((p) => (
          <li key={p.slug}>
            <a href={`/projects/${p.slug}`} className="underline">
              {p.name}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
