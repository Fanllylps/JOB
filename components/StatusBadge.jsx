const colorMap = {
  'belum dilamar': 'bg-zinc-200 text-zinc-700',
  'sudah dilamar': 'bg-blue-100 text-blue-700',
  interview: 'bg-amber-100 text-amber-700',
  ditolak: 'bg-red-100 text-red-700',
  diterima: 'bg-green-100 text-green-700'
};

export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorMap[status] || 'bg-zinc-100 text-zinc-700'}`}>{status}</span>;
}
