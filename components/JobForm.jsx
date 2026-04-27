'use client';
import { useState } from 'react';
import { JOB_STATUSES } from '@/lib/constants';
import { validateJob } from '@/lib/validators';

const initial = { company:'', position:'', location:'', platform:'', link:'', status:'belum dilamar', notes:'', deadline:'', followUpDate:'' };

export default function JobForm({ defaultValues = initial, onSubmit, onCancel }) {
  const [values, setValues] = useState({ ...initial, ...defaultValues });
  const [errors, setErrors] = useState({});
  const submit = (e) => { e.preventDefault(); const err = validateJob(values); setErrors(err); if (Object.keys(err).length) return; onSubmit(values); };
  const set = (k,v)=>setValues((p)=>({...p,[k]:v}));
  return <form onSubmit={submit} className="space-y-3 rounded-3xl border bg-white/70 p-4">
    {['company','position','location','platform','link'].map((f)=><div key={f}><input className="w-full rounded-xl border p-3" placeholder={f} value={values[f]} onChange={(e)=>set(f,e.target.value)}/>{errors[f]&&<p className="text-xs text-red-600">{errors[f]}</p>}</div>)}
    <select className="w-full rounded-xl border p-3" value={values.status} onChange={(e)=>set('status',e.target.value)}>{JOB_STATUSES.map((s)=><option key={s}>{s}</option>)}</select>
    <textarea className="w-full rounded-xl border p-3" placeholder="notes" value={values.notes} onChange={(e)=>set('notes',e.target.value)}/>
    <div className="grid grid-cols-2 gap-2"><input type="date" className="rounded-xl border p-3" value={values.deadline} onChange={(e)=>set('deadline',e.target.value)}/><input type="date" className="rounded-xl border p-3" value={values.followUpDate} onChange={(e)=>set('followUpDate',e.target.value)}/></div>
    <div className="flex gap-2"><button className="rounded-xl bg-accent px-4 py-2 font-semibold">Simpan</button><button type="button" onClick={onCancel} className="rounded-xl border px-4 py-2">Batal</button></div>
  </form>;
}
