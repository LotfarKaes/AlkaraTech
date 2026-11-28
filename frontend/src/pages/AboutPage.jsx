import { ThemeToggle } from '../components/ThemeToggle.jsx';

/** About page — content migrated in Step 8. */
export function AboutPage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="wrap flex flex-col items-center text-center">
        <h1 className="display-head text-3xl">About</h1>
        <p className="lead-sub mx-auto mt-4 text-center">Placeholder — Step 8 builds this page.</p>
        <ThemeToggle className="mt-8" />
      </div>
    </main>
  );
}