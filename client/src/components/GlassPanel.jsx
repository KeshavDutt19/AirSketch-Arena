export function GlassPanel({ children, className = "" }) {
  return <section className={`border border-white/10 bg-white border-slate-300 backdrop-blur-xl shadow-sm shadow-slate-400 ${className}`}>{children}</section>;
}
