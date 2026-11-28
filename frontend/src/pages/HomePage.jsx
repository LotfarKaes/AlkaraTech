/** Landing page — full home sections arrive in Steps 5–7. */
export function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#00f5d4]">Step 1 of 10</p>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
        AlkaraTech <span className="text-[#f59e0b]">React</span> app
      </h1>
      <p className="mt-4 text-lg text-[#c4cbe2]">
        Scaffold is ready. Next: Tailwind theme + design tokens (Step 2), then layout components.
      </p>
    </main>
  );
}