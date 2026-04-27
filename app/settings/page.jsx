'use client';
import { useState } from 'react';
import ConfirmModal from '@/components/ConfirmModal';
import InstallPWAHint from '@/components/InstallPWAHint';
import { DEFAULT_PROFILE } from '@/lib/constants';
import { downloadFile, exportAllToJSON, exportJobsToCSV, importJSON } from '@/lib/exportUtils';
import { exportAllData, getJobs, getProfile, importAllData, resetAllData, saveProfile } from '@/lib/storage';

export default function SettingsPage(){
  const [profile, setProfile] = useState(getProfile()); const [open,setOpen]=useState(false);
  const save = ()=>saveProfile(profile);
  const doImport = async (e)=>{const file=e.target.files?.[0]; if(!file) return; const json = await importJSON(file); importAllData(json); alert('Import berhasil');};
  return <div className="space-y-3"><h1 className="text-xl font-bold">Settings</h1><p className="rounded-2xl border bg-amber-50 p-3 text-sm">Data disimpan lokal di browser perangkat ini. Jika browser data/cache dihapus, data bisa hilang. Gunakan Export JSON untuk backup.</p><InstallPWAHint/><section className="space-y-2 rounded-2xl border bg-white/70 p-4">{Object.keys(DEFAULT_PROFILE).map((k)=><input key={k} className="w-full rounded-xl border p-2" value={profile[k]||''} onChange={(e)=>setProfile((p)=>({...p,[k]:e.target.value}))} placeholder={k}/>) }<button onClick={save} className="rounded-xl bg-accent px-3 py-2">Simpan Profil</button></section><div className="flex flex-wrap gap-2"><button onClick={()=>downloadFile('lokermate-data.json', exportAllToJSON(exportAllData()), 'application/json')} className="rounded-xl border px-3 py-2">Export JSON</button><label className="rounded-xl border px-3 py-2">Import JSON<input type="file" accept="application/json" className="hidden" onChange={doImport}/></label><button onClick={()=>downloadFile('lokermate-jobs.csv', exportJobsToCSV(getJobs()), 'text/csv')} className="rounded-xl border px-3 py-2">Export Jobs CSV</button><button onClick={()=>setOpen(true)} className="rounded-xl border border-red-300 px-3 py-2 text-red-700">Reset Semua Data</button></div><ConfirmModal open={open} title="Reset semua data" message="Semua data lokal akan dihapus." onClose={()=>setOpen(false)} onConfirm={()=>{resetAllData(); setProfile(DEFAULT_PROFILE); setOpen(false);}}/></div>;
}
