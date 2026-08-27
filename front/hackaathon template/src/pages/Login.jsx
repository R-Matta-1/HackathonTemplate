import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { pb } from "../lib/pocketbase";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const authData = await pb
        .collection("users")
        .authWithPassword(email, password);
      setSuccess("Logged in successfully!");
      navigate(`/account/${authData.record.id}`);
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await pb
        .collection("users")
        .create({ email, password, passwordConfirm: password });
      const authData = await pb
        .collection("users")
        .authWithPassword(email, password);
      setSuccess("Account created and logged in!");
      navigate(`/account/${authData.record.id}`);
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  };

  const handleSwitchMode = () => {
    setIsRegister(!isRegister);
    setError("");
    setSuccess("");
  };

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 shadow-sm">
          <h1 className="mb-6 text-center text-2xl font-bold text-[var(--text-h)]">
            {isRegister ? "Create Account" : "Sign In"}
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

          <form
            onSubmit={isRegister ? handleRegister : handleLogin}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="email"
                className="block mb-1 text-sm font-medium text-[var(--text-h)]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete={isRegister ? "email" : "email"}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-[var(--text-h)] placeholder-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block mb-1 text-sm font-medium text-[var(--text-h)]"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={isRegister ? 8 : undefined}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-[var(--text-h)] placeholder-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent)]/90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
            >
              {isRegister ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-[var(--text)]">
            {isRegister ? (
              <>
                Already have an account?{" "}
                <button
                  onClick={handleSwitchMode}
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  onClick={handleSwitchMode}
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  Create Account
                </button>
              </>
            )}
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
