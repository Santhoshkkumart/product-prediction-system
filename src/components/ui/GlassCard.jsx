export default function GlassCard({ title, subtitle, children, className = "" }) {
  return (
    <section className={`glass rounded-2xl p-5 md:p-6 ${className}`}>
      {(title || subtitle) && (
        <header className="mb-4">
          {title && <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  );
}
