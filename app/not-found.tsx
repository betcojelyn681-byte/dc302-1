export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Project Not Found</h1>
      <p className="mt-2">
        The project you are looking for does not exist.
      </p>
      <a href="/" className="mt-4 inline-block underline">
        Back home
      </a>
    </main>
  );
}
