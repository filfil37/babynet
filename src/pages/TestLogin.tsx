import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { getCurrentUser, logIn, logOut, type User } from "../data/community";

export default function TestLogin() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      setUser(await getCurrentUser());
    }
    loadUser();
  }, []);

  async function handleLogIn(e: FormEvent) {
    e.preventDefault();
    try {
      await logIn(email, password);
      setUser(await getCurrentUser());
      setPassword("");
      setError("");
    } catch {
      setError("Wrong email or password.");
    }
  }

  async function handleLogOut() {
    await logOut();
    setUser(null);
  }

  return (
    <div className="min-h-screen bg-community-background px-4 py-16 font-community text-community-text">
      <div className="mx-auto max-w-sm rounded-2xl border border-community-border bg-white p-6">
        <h1 className="text-xl font-semibold">Test login</h1>
        <p className="mt-1 text-sm text-community-muted">Temporary page for testing Community.</p>

        {user !== null ? (
          <div className="mt-5">
            <p className="text-[15px]">
              Logged in as <span className="font-semibold">{user.name}</span>
            </p>
            <div className="mt-4 flex gap-3">
              <Link
                to="/community"
                className="rounded-[10px] bg-community-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-community-primary-hover"
              >
                Go to community
              </Link>
              <button
                onClick={handleLogOut}
                className="cursor-pointer rounded-[10px] border border-community-border px-4 py-2.5 text-sm font-semibold hover:bg-community-light"
              >
                Log out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLogIn} className="mt-5 flex flex-col gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              aria-label="Email"
              className="h-11 rounded-[10px] border border-community-border px-3 outline-none focus:border-community-primary"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              aria-label="Password"
              className="h-11 rounded-[10px] border border-community-border px-3 outline-none focus:border-community-primary"
            />
            {error !== "" && <p className="text-sm text-rose-600">{error}</p>}
            <button
              type="submit"
              className="h-11 cursor-pointer rounded-[10px] bg-community-primary font-semibold text-white hover:bg-community-primary-hover"
            >
              Log in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
