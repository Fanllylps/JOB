'use client';
import { useRouter } from 'next/navigation';
import JobForm from '@/components/JobForm';
import { addJob } from '@/lib/storage';

export default function NewJobPage(){
  const router = useRouter();
  return <div className="space-y-3"><h1 className="text-xl font-bold">Tambah Loker</h1><JobForm onSubmit={(v)=>{const job = addJob({...v, followUpStatus:'belum dikirim'}); router.push(`/jobs/${job.id}`);}} onCancel={()=>router.push('/jobs')}/></div>;
}
