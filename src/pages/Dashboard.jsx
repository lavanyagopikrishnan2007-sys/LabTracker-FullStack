import { Activity, Clock3, FlaskConical, Users } from "lucide-react";
import { Card } from "../components/ui";
import { Link } from "react-router-dom";
const stats=[["Registered patients","248",Users],["Samples today","128",FlaskConical],["Tests in progress","24",Activity],["Awaiting review","8",Clock3]];
export default function Dashboard({ patientCount }) {
  return <div className="animate-[fadeIn_.35s_ease-out]">
    <div className="mb-7"><p className="text-sm text-slate-500">Workspace / Overview</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Dashboard</h1><p className="mt-1 text-sm text-slate-500">A quick view of your laboratory operations.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label,value,Icon],i)=><Card key={label} className="p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className="rounded-xl bg-brand-50 p-2.5 text-brand-700"><Icon size={19}/></span></div><p className="mt-4 text-3xl font-bold text-slate-900">{i===0?patientCount:value}</p><p className="mt-1 text-xs text-slate-500">{i===0?"Stored in this browser":"Illustrative dashboard figure"}</p></Card>)}</div>
    <Card className="mt-6 p-6"><h2 className="font-bold text-slate-900">Welcome to LabTrack</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Start by adding patients to your workspace. In later stages, we will connect patient records to sample collection, testing, result entry and report approval.</p><Link to="/patients" className="mt-5 inline-flex rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md">Open patient management</Link></Card>
  </div>;
}