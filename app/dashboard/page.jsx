'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import HeroHeader from '@/components/HeroHeader';
import StatCard from '@/components/StatCard';
import JobCard from '@/components/JobCard';
import { exportAllData, getJobs, getStats } from '@/lib/storage';
import { downloadFile, exportAllToJSON } from '@/lib/exportUtils';

export default function DashboardPage(){
  const jobs = useMemo(()=>getJobs(),[]);
  const stats = useMemo(()=>getStats(),[]);
  const recent = jobs.slice(0,3);
  return <div className="space-y-4"><HeroHeader title="Selamat datang di LokerMate AI" subtitle="Tracker loker + AI assistant tanpa login"/><div className="grid grid-cols-2 gap-2 md:grid-cols-3"><StatCard label="Total" value={stats.total}/><StatCard label="Belum dilamar" value={stats['belum dilamar']}/><StatCard label="Sudah dilamar" value={stats['sudah dilamar']}/><StatCard label="Interview" value={stats.interview}/><StatCard label="Ditolak" value={stats.ditolak}/><StatCard label="Diterima" value={stats.diterima}/></div><div className="grid grid-cols-2 gap-2"><Link href="/jobs/new" className="rounded-xl bg-accent px-3 py-3 text-sm font-semibold">Tambah Loker</Link><Link href="/jobs" className="rounded-xl border px-3 py-3 text-sm">Generate Chat HR</Link><Link href="/ai-history" className="rounded-xl border px-3 py-3 text-sm">Lihat Riwayat AI</Link><button onClick={()=>downloadFile('lokermate-backup.json', exportAllToJSON(exportAllData()), 'application/json')} className="rounded-xl border px-3 py-3 text-sm">Export Data</button></div><section className="space-y-2"><h2 className="font-semibold">Recent Jobs</h2>{recent.length? recent.map((j)=><JobCard key={j.id} job={j}/>):<p className="text-sm text-zinc-500">Belum ada data.</p>}</section></div>;
}
