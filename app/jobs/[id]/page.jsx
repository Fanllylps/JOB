'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import JobDetailCard from '@/components/JobDetailCard';
import AIActionPanel from '@/components/AIActionPanel';
import ConfirmModal from '@/components/ConfirmModal';
import { deleteJob, getJobById, getProfile, updateJob } from '@/lib/storage';

export default function JobDetailPage(){
  const { id } = useParams(); const router = useRouter(); const [confirm, setConfirm] = useState(false);
  const job = getJobById(id); const profile = getProfile();
  if(!job) return <p>Data tidak ditemukan.</p>;
  return <div className="space-y-3"><JobDetailCard job={job}/><div className="flex flex-wrap gap-2"><Link href={`/jobs/${id}/edit`} className="rounded-xl bg-accent px-3 py-2">Edit</Link><button onClick={()=>setConfirm(true)} className="rounded-xl border border-red-300 px-3 py-2 text-red-700">Delete</button>{job.link && <a href={job.link} target="_blank" className="rounded-xl border px-3 py-2">Open Link</a>}{job.link && <button onClick={()=>navigator.clipboard.writeText(job.link)} className="rounded-xl border px-3 py-2">Copy Link</button>}<button onClick={()=>updateJob(id,{followUpStatus:'sudah dikirim'})} className="rounded-xl border px-3 py-2">Mark Follow-up Sent</button></div><div className="flex flex-wrap gap-2">{['belum dilamar','sudah dilamar','interview','ditolak','diterima'].map((s)=><button key={s} onClick={()=>updateJob(id,{status:s})} className="rounded-xl border px-3 py-1 text-xs">{s}</button>)}</div><AIActionPanel job={job} profile={profile}/><ConfirmModal open={confirm} title="Hapus loker" message="Data akan dihapus permanen." onClose={()=>setConfirm(false)} onConfirm={()=>{deleteJob(id); router.push('/jobs');}}/></div>;
}
