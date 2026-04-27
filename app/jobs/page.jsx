'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import JobCard from '@/components/JobCard';
import EmptyState from '@/components/EmptyState';
import SearchFilterBar from '@/components/SearchFilterBar';
import { searchJobs } from '@/lib/storage';

export default function JobsPage(){
  const [query,setQuery] = useState(''); const [status,setStatus]=useState(''); const [platform,setPlatform]=useState(''); const [sort,setSort]=useState('newest');
  const jobs = useMemo(()=>searchJobs(query,{status,platform,sort}),[query,status,platform,sort]);
  return <div className="space-y-4"><div className="flex items-center justify-between"><h1 className="text-xl font-bold">Daftar Loker</h1><Link href="/jobs/new" className="rounded-xl bg-accent px-3 py-2">Tambah</Link></div><SearchFilterBar {...{query,setQuery,status,setStatus,platform,setPlatform,sort,setSort}}/>{jobs.length? <div className="space-y-2">{jobs.map((job)=><JobCard key={job.id} job={job}/>)}</div> : <EmptyState title="Belum ada loker. Yuk tambah dulu!"/>}</div>;
}
