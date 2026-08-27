import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { pb } from "../lib/pocketbase";

export function Account() {
  const { userID } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const userAuthID = pb.authStore.record?.id;
      if (!userAuthID) {
        navigate("/login");
        return;
      }
      if (userAuthID !== userID) {
        navigate(`/account/${userAuthID}`);
        return;
      }
      setUser(pb.authStore.record);
    } catch {
      navigate("/login");
    }
  }, [userID, navigate]);

  const handleLogout = () => {
    pb.authStore.clear();
    setUser(null);
    setSuccess("Logged out successfully");
    navigate("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 shadow-sm">
          <h1 className="mb-6 text-center text-2xl font-bold text-[var(--text-h)]">
            Hi autherized user!!
          </h1>

          {(error || success) && (
            <div className="mb-4 rounded-lg p-3 text-sm" role="alert">
              {error && (
                <div className="text-red-600 dark:text-red-400">{error}</div>
              )}
              {success && (
                <div className="text-green-600 dark:text-green-400">
                  {success}
                </div>
              )}
            </div>
          )}

          <div className="space-y-4">
            <div className="rounded-lg bg-[var(--code-bg)] p-4">
              <h2 className="mb-2 text-sm font-medium text-[var(--text-h)]">
                User Info
              </h2>
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[var(--text)]">Email</dt>
                  <dd className="font-mono text-[var(--text-h)]">
                    {user.email}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--text)]">ID</dt>
                  <dd className="font-mono text-[var(--text-h)]">{user.id}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--text)]">Verified</dt>
                  <dd className="text-[var(--text-h)]">
                    {user.verified ? "Yes" : "No"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--text)]">Created</dt>
                  <dd className="font-mono text-[var(--text-h)]">
                    {new Date(user.created).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              onClick={handleLogout}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--text-h)] transition-colors hover:bg-[var(--code-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
            >
              Log Out
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--text)]">
          Powered by{" "}
          <a
            href="https://pocketbase.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            PocketBase
          </a>
        </p>
      </div>
    </main>
  );
}
