import Link from 'next/link';
import { Copy, ExternalLink } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { formatDate } from '@/lib/dateUtils';

export default function JobCard({ job }) {
  const copy = async () => job.link && navigator.clipboard.writeText(job.link);
  return <article className="rounded-2xl border bg-white/70 p-4 shadow-sm backdrop-blur"><div className="flex items-start justify-between"><div><h3 className="font-semibold">{job.position}</h3><p className="text-sm text-zinc-600">{job.company} • {job.location || '-'}</p><p className="text-xs text-zinc-500">{job.platform || '-'}</p></div><StatusBadge status={job.status}/></div><p className="mt-2 text-xs text-zinc-500">Deadline: {formatDate(job.deadline)}</p>{job.link && <p className="mt-2 truncate text-xs text-blue-700">{job.link}</p>}<div className="mt-3 flex flex-wrap gap-2"><Link href={`/jobs/${job.id}`} className="rounded-xl bg-accent px-3 py-2 text-sm font-medium">Detail</Link>{job.link && <a className="rounded-xl border px-3 py-2 text-sm" href={job.link} target="_blank"><ExternalLink size={14} className="inline"/> Open</a>}{job.link && <button onClick={copy} className="rounded-xl border px-3 py-2 text-sm"><Copy size={14} className="inline"/> Copy</button>}</div></article>;
}
