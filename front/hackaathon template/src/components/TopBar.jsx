import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { pb } from "../lib/pocketbase";

export function TopBar() {
  const location = useLocation();
  const [navItems, setNavItems] = useState([{ path: "/", label: "Home" }]);

  useEffect(() => {
    const updateNavItems = () => {
      const baseItems = [{ path: "/", label: "Home" }];
      if (pb.authStore.isValid && pb.authStore.record) {
        setNavItems([
          ...baseItems,
          { path: `/account/${pb.authStore.record.id}`, label: "Account" },
        ]);
      } else {
        setNavItems([...baseItems, { path: "/login", label: "Login" }]);
      }
    };

    updateNavItems();
    pb.authStore.onChange(updateNavItems);
    return () => pb.authStore.onChange(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/60">
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-xl font-semibold text-[var(--text-h)]"
              aria-label="Go to homepage"
            >
              PocketBase App
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path ||
                  (item.path.startsWith("/account/") &&
                    location.pathname.startsWith("/account/"))
                    ? "text-[var(--accent)] bg-[var(--accent-bg)]"
                    : "text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--code-bg)]"
                }`}
                aria-current={
                  location.pathname === item.path ||
                  (item.path.startsWith("/account/") &&
                    location.pathname.startsWith("/account/"))
                    ? "page"
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--code-bg)]"
              aria-label="Toggle menu"
              aria-expanded="false"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
