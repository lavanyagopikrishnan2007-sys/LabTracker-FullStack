import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { CheckCircle2, FlaskConical, Plus } from "lucide-react";
import { Card } from "../components/ui";
import FormField from "../components/FormField";

const schema = z.object({
  patientName: z.string().trim().min(2, "Enter the patient's full name.").max(80, "Name must be 80 characters or fewer."),
  patientId: z.string().trim().min(3, "Enter a valid patient ID (at least 3 characters)."),
  sampleType: z.enum(["Blood", "Urine", "Saliva", "Tissue"], { required_error: "Choose a sample type." }),
  collectedAt: z.string().min(1, "Select the collection date and time."),
  priority: z.enum(["Routine", "Urgent"], { required_error: "Choose a priority." }),
  notes: z.string().max(250, "Notes must be 250 characters or fewer.").optional()
});
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100";
const readSamples = () => { try { return JSON.parse(localStorage.getItem("labtrack.samples") || "[]"); } catch { return []; } };
export default function Samples() {
  const [samples, setSamples] = useState(readSamples);
  const [success, setSuccess] = useState("");
  useEffect(() => localStorage.setItem("labtrack.samples", JSON.stringify(samples)), [samples]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { priority: "Routine", notes: "" } });
  const submit = (values) => {
    const record = { ...values, id: `S-${Date.now().toString().slice(-6)}`, status: "Collected" };
    setSamples(current => [record, ...current]);
    setSuccess(`Sample ${record.id} was registered successfully.`);
    reset({ priority: "Routine", notes: "" });
    window.setTimeout(() => setSuccess(""), 5000);
  };
  return <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
    <p className="text-sm text-slate-500">Workspace / Samples</p><div className="mt-1 flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold text-slate-900">Sample management</h1><p className="mt-1 text-sm text-slate-500">Register and track laboratory specimens.</p></div><span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">{samples.length} registered</span></div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)]">
      <Card className="p-5 sm:p-7"><div className="mb-6 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700"><FlaskConical size={20}/></div><div><h2 className="font-bold text-slate-900">Register a new sample</h2><p className="text-xs text-slate-500">Fields marked below must be completed.</p></div></div>
        {success && <div role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800"><CheckCircle2 size={18}/>{success}</div>}
        <form noValidate onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2"><FormField label="Patient full name *" error={errors.patientName?.message}><input className={inputClass} placeholder="e.g. Alex Morgan" {...register("patientName")}/></FormField><FormField label="Patient ID *" error={errors.patientId?.message}><input className={inputClass} placeholder="e.g. PT-1004" {...register("patientId")}/></FormField>
          <FormField label="Sample type *" error={errors.sampleType?.message}><select className={inputClass} defaultValue="" {...register("sampleType")}><option value="" disabled>Select sample type</option>{["Blood","Urine","Saliva","Tissue"].map(x=><option key={x}>{x}</option>)}</select></FormField>
          <FormField label="Collection date & time *" error={errors.collectedAt?.message}><input type="datetime-local" className={inputClass} {...register("collectedAt")}/></FormField>
          <FormField label="Priority *" error={errors.priority?.message}><select className={inputClass} {...register("priority")}><option>Routine</option><option>Urgent</option></select></FormField>
          <FormField label="Additional notes" error={errors.notes?.message}><input className={inputClass} placeholder="Optional collection notes" {...register("notes")}/></FormField></div>
          <button disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-60"><Plus size={17}/> Register sample</button>
        </form></Card>
      <Card className="p-5 sm:p-6"><h2 className="font-bold text-slate-900">Recently registered samples</h2><p className="mt-1 text-sm text-slate-500">Saved in this browser for this demo.</p><div className="mt-5 space-y-3">{samples.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">No samples registered yet.</div> : samples.slice(0,8).map(s=><div key={s.id} className="rounded-xl border border-slate-100 p-3 transition hover:border-brand-200 hover:shadow-sm"><div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-slate-800">{s.id} · {s.sampleType}</p><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{s.status}</span></div><p className="mt-1 text-sm text-slate-600">{s.patientName} <span className="text-slate-400">({s.patientId})</span></p><p className="mt-1 text-xs text-slate-400">{s.priority} priority · {s.collectedAt.replace("T", " ")}</p></div>)}</div></Card>
    </div>
  </motion.div>;
}
