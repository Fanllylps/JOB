import Link from 'next/link';
export default function EmptyState({ title, cta='/jobs/new' }) { return <div className="rounded-2xl border border-dashed bg-white/60 p-6 text-center"><p className="font-semibold">{title}</p><Link className="mt-2 inline-block rounded-xl bg-accent px-4 py-2" href={cta}>Tambah Loker</Link></div>; }
