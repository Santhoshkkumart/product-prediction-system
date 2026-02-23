const toneClasses = {
  emerald:
    "border-emerald-300/60 bg-emerald-500/20 text-emerald-700 dark:border-emerald-300/50 dark:bg-emerald-500/20 dark:text-emerald-100",
  amber:
    "border-amber-300/60 bg-amber-500/20 text-amber-700 dark:border-amber-300/50 dark:bg-amber-500/20 dark:text-amber-100",
  rose: "border-rose-300/60 bg-rose-500/20 text-rose-700 dark:border-rose-300/50 dark:bg-rose-500/20 dark:text-rose-100",
};

export default function DemandBadge({ demand }) {
  const tone = demand?.tone || "rose";

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${toneClasses[tone]}`}
    >
      {demand?.label || "Low demand"}
    </span>
  );
}
