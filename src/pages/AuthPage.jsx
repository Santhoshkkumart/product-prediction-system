import { useState } from "react";
import { CircleFadingArrowUp, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/useAuth";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, signup } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-gradient text-white">
      <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-sky-500/30 blur-3xl" />
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-4 py-10 lg:flex-row">
        <div className="max-w-lg animate-fade-in">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-500/15 px-4 py-1 text-xs uppercase tracking-[0.2em] text-sky-200">
            <Sparkles size={14} />
            Intelligent Forecasting
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Build demand confidence with
            <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-200 bg-clip-text text-transparent"> Predex</span>
          </h1>
          <p className="mt-4 text-slate-300">
            A startup-grade product prediction system for teams that want fast and clear demand signals.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-slate-200">
            <p className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Firebase-secured authentication</p>
            <p className="inline-flex items-center gap-2"><CircleFadingArrowUp size={16} /> Real-time sales intelligence</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass w-full max-w-md rounded-3xl p-6 md:p-8"
        >
          <h2 className="text-2xl font-semibold">{isSignup ? "Create account" : "Welcome back"}</h2>
          <p className="mt-1 text-sm text-slate-300">
            {isSignup ? "Start forecasting demand in minutes." : "Login to your demand workspace."}
          </p>

          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-200">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm outline-none transition focus:border-sky-300"
                placeholder="founder@predex.io"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-200">Password</span>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm outline-none transition focus:border-sky-300"
                placeholder="At least 6 characters"
              />
            </label>
          </div>

          {error && <p className="mt-4 rounded-xl bg-rose-500/20 p-2 text-sm text-rose-200">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-3 text-sm font-semibold shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Please wait..." : isSignup ? "Create account" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => setIsSignup((prev) => !prev)}
            className="mt-4 w-full text-sm text-slate-200 transition hover:text-sky-200"
          >
            {isSignup ? "Already have an account? Login" : "No account yet? Sign up"}
          </button>
        </form>
      </div>
    </div>
  );
}
