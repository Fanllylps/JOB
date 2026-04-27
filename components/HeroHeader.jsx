export default function HeroHeader({ title, subtitle }) {
  return <div className="relative overflow-hidden rounded-3xl border bg-yellow-200/40 p-5 shadow-sm backdrop-blur"><div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-300/40"/><h1 className="text-2xl font-bold">{title}</h1><p className="mt-1 text-zinc-700">{subtitle}</p></div>;
}
