import { Activity, ClipboardList, LayoutDashboard, Users, X, ClipboardCheck, FileText } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to:"/", label:"Dashboard", icon:LayoutDashboard },
  { to:"/patients", label:"Patients", icon:Users },
  { to:"/samples", label:"Samples", icon:ClipboardList },
  { to:"/tests", label:"Tests", icon:ClipboardCheck },
  { to:"/results", label:"Results & Reports", icon:FileText }
];

export default function Sidebar({ open, onClose }) {
  return <>
    {open && <button aria-label="Close navigation overlay" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"/>}
    <aside className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0`}>
      <div className="flex h-20 items-center justify-between px-6">
        <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><Activity size={22}/></div><div><p className="text-lg font-bold text-slate-900">LabTrack</p><p className="text-xs text-slate-500">Laboratory workspace</p></div></div>
        <button onClick={onClose} className="p-2 text-slate-500 lg:hidden" aria-label="Close sidebar"><X size={18}/></button>
      </div>
      <nav className="space-y-1 px-4 pt-7">{links.map(({to,label,icon:Icon})=><NavLink key={to} to={to} end className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 hover:translate-x-1 ${isActive?"bg-brand-50 text-brand-700":"text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`} onClick={onClose}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="mt-auto border-t border-slate-100 p-4"><div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">AD</div><div><p className="text-sm font-semibold text-slate-800">Lab Administrator</p><p className="text-xs text-slate-500">Demo workspace</p></div></div></div>
    </aside>
  </>;
}