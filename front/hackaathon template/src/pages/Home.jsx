import { Link } from 'react-router-dom';

export function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-3xl text-center">
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Welcome to <span className="text-[var(--accent)]">PocketBase App</span>
        </h1>
        <p className="mb-10 text-lg text-[var(--text)] sm:text-xl">
          A modern React Router application with PocketBase integration.
          Built with Vite, Tailwind CSS, and React 19.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/account"
            className="rounded-lg bg-[var(--accent)] px-8 py-3 text-base font-medium text-white shadow-[var(--shadow)] transition-all hover:bg-[var(--accent)]/90 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
          >
            Go to Account
          </Link>
          <Link
            href="https://pocketbase.io/docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-8 py-3 text-base font-medium text-[var(--text-h)] transition-all hover:bg-[var(--code-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
          >
            PocketBase Docs
          </Link>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="React Router v7"
            description="Modern client-side routing with data loading and mutations."
            icon={<RouteIcon />}
          />
          <FeatureCard
            title="PocketBase"
            description="Open source backend with auth, database, and realtime subscriptions."
            icon={<DatabaseIcon />}
          />
          <FeatureCard
            title="Tailwind CSS v4"
            description="Utility-first CSS framework for rapid UI development."
            icon={<CodeIcon />}
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ title, description, icon }) {
  return (
    <article className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left shadow-sm transition-shadow hover:shadow-[var(--shadow)]">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[var(--text-h)]">{title}</h3>
      <p className="text-[var(--text)]">{description}</p>
    </article>
  );
}

function RouteIcon() {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}