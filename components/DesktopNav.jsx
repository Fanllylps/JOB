import Link from 'next/link';
const items = [['/dashboard','Dashboard'],['/jobs','Jobs'],['/ai-history','AI History'],['/settings','Settings']];
export default function DesktopNav(){return <aside className="sticky top-4 hidden h-fit w-56 rounded-3xl border bg-white/60 p-4 backdrop-blur md:block">{items.map(i=><Link key={i[0]} href={i[0]} className="block rounded-xl px-3 py-2 hover:bg-accent/30">{i[1]}</Link>)}</aside>;}
