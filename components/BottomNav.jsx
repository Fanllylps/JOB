'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { History, Home, Plus, Briefcase, Settings } from 'lucide-react';

const items = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/jobs', icon: Briefcase, label: 'Jobs' },
  { href: '/jobs/new', icon: Plus, label: 'Add' },
  { href: '/ai-history', icon: History, label: 'AI' },
  { href: '/settings', icon: Settings, label: 'Settings' }
];

export default function BottomNav() {
  const path = usePathname();
  return <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white/80 backdrop-blur md:hidden"><div className="mx-auto grid max-w-3xl grid-cols-5">{items.map((i)=> <Link key={i.href} href={i.href} className={`flex flex-col items-center gap-1 py-2 text-xs ${path.startsWith(i.href) ? 'text-black' : 'text-zinc-500'}`}><i.icon size={18}/>{i.label}</Link>)}</div></nav>;
}
