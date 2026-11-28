import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link className="mt-4 text-[#00f5d4] underline" to="/">
        Back home
      </Link>
    </main>
  );
}