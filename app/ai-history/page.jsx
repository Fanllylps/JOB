'use client';
import { useMemo, useState } from 'react';
import ConfirmModal from '@/components/ConfirmModal';
import { AI_TYPES } from '@/lib/constants';
import { clearAIHistory, deleteAIOutput, getAIHistory } from '@/lib/storage';
import { downloadFile, exportAIOutputToTXT } from '@/lib/exportUtils';

export default function AIHistoryPage(){
  const [q,setQ]=useState(''); const [type,setType]=useState(''); const [open,setOpen]=useState(false);
  const list = useMemo(()=>getAIHistory().filter((i)=>(!type||i.type===type)&&`${i.title} ${i.result}`.toLowerCase().includes(q.toLowerCase())),[q,type]);
  return <div className="space-y-3"><h1 className="text-xl font-bold">Riwayat AI</h1><div className="grid grid-cols-2 gap-2"><input className="rounded-xl border p-2" placeholder="Cari" value={q} onChange={(e)=>setQ(e.target.value)}/><select className="rounded-xl border p-2" value={type} onChange={(e)=>setType(e.target.value)}><option value="">Semua tipe</option>{AI_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></div><button onClick={()=>setOpen(true)} className="rounded-xl border border-red-300 px-3 py-2 text-sm text-red-700">Clear all</button><div className="space-y-2">{list.map((i)=><article key={i.id} className="rounded-2xl border bg-white/70 p-3"><h3 className="font-semibold">{i.title}</h3><p className="mt-1 line-clamp-4 whitespace-pre-wrap text-sm">{i.result}</p><div className="mt-2 flex gap-2"><button onClick={()=>navigator.clipboard.writeText(i.result)} className="rounded-xl border px-2 py-1 text-xs">Copy</button><button onClick={()=>downloadFile(`${i.type}-${i.id}.txt`, exportAIOutputToTXT(i), 'text/plain')} className="rounded-xl border px-2 py-1 text-xs">Export TXT</button><button onClick={()=>deleteAIOutput(i.id)} className="rounded-xl border px-2 py-1 text-xs text-red-700">Delete</button></div></article>)}</div><ConfirmModal open={open} title="Hapus semua riwayat" onClose={()=>setOpen(false)} onConfirm={()=>{clearAIHistory(); setOpen(false);}}/></div>;
}
