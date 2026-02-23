import { MoonStar, SunMedium } from "lucide-react";

export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:scale-105 hover:border-sky-300/50 hover:bg-sky-500/20 dark:text-slate-100"
    >
      {dark ? <SunMedium size={16} /> : <MoonStar size={16} />}
      {dark ? "Light" : "Dark"}
    </button>
  );
}
