import { cn } from "../lib/utils";

export function Button({ children, variant="default", className="", ...props }) {
  const styles = {
    default:"bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
    outline:"border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    ghost:"text-slate-600 hover:bg-slate-100",
    danger:"bg-rose-50 text-rose-700 hover:bg-rose-100"
  };
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-50",styles[variant],className)} {...props}>{children}</button>;
}
export function Card({ children, className="" }) {
  return <section className={cn("rounded-2xl border border-slate-200 bg-white shadow-soft",className)}>{children}</section>;
}
export function Input({ label, className="", ...props }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span><input className={cn("w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10",className)} {...props}/></label>;
}
export function Select({ label, children, ...props }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span><select className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10" {...props}>{children}</select></label>;
}
export function Badge({ children }) {
  return <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">{children}</span>;
}