import { Menu, Bell } from "lucide-react";
export default function Topbar({ onMenu }) {
  return <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">
    <div className="flex items-center gap-3"><button onClick={onMenu} aria-label="Open menu" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu size={21}/></button><div><p className="text-xs text-slate-500">LabTrack workspace</p><p className="text-lg font-bold text-slate-900">Laboratory operations</p></div></div>
    <div className="flex items-center gap-3"><button aria-label="Notifications" className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500"/></button><div className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">AD</div></div>
  </header>;
}