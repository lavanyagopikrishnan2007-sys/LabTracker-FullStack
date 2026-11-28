import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
export default function AppLayout({ children }) {
  const [open,setOpen] = useState(false);
  return <div className="min-h-screen bg-slate-50 lg:flex"><Sidebar open={open} onClose={()=>setOpen(false)}/><div className="min-w-0 flex-1"><Topbar onMenu={()=>setOpen(true)}/><main className="mx-auto max-w-[1450px] p-4 sm:p-7">{children}</main></div></div>;
}