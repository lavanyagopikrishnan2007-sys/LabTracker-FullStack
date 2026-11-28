export default function FormField({ label, error, hint, children }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>{children}{hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}{error && <span role="alert" className="mt-1 block text-xs font-medium text-rose-600">{error}</span>}</label>;
}
