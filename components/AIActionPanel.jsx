'use client';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { AI_TYPES } from '@/lib/constants';
import { offlineTemplate } from '@/lib/geminiPrompts';
import { saveAIOutput } from '@/lib/storage';
import AIResultBox from '@/components/AIResultBox';

export default function AIActionPanel({ job, profile }) {
  const [loading, setLoading] = useState(false); const [result, setResult] = useState(''); const [type, setType] = useState('chat_hr');
  const run = async (t) => {
    setType(t); setLoading(true); setResult('');
    try {
      const res = await fetch('/api/gemini', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:t, job, profile }) });
      const data = await res.json();
      const text = data.success ? data.result : offlineTemplate(t, job, profile);
      setResult(text);
      saveAIOutput({ type:t, jobId:job?.id || null, title:`${job?.position || 'Tanpa Job'} - ${t}`, result:text });
    } catch { setResult(offlineTemplate(t, job, profile)); }
    setLoading(false);
  };
  return <section className="space-y-3 rounded-3xl border bg-white/70 p-4"><h3 className="font-semibold">AI Action Panel</h3><div className="grid grid-cols-2 gap-2">{AI_TYPES.map((t)=><button key={t.value} onClick={()=>run(t.value)} className="rounded-xl border px-3 py-2 text-sm text-left"><Sparkles size={14} className="inline"/> {t.label}</button>)}</div>{loading && <div className="animate-pulse rounded-xl bg-zinc-100 p-4 text-sm">Membuat konten AI...</div>}<AIResultBox title={type} result={result}/></section>;
}
