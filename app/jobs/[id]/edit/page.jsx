'use client';
import { useParams, useRouter } from 'next/navigation';
import JobForm from '@/components/JobForm';
import { getJobById, updateJob } from '@/lib/storage';

export default function EditJobPage(){
  const { id } = useParams(); const router = useRouter(); const job = getJobById(id);
  if(!job) return <p>Data tidak ditemukan.</p>;
  return <div className="space-y-3"><h1 className="text-xl font-bold">Edit Loker</h1><JobForm defaultValues={job} onSubmit={(v)=>{updateJob(id,v); router.push(`/jobs/${id}`);}} onCancel={()=>router.push(`/jobs/${id}`)}/></div>;
}
