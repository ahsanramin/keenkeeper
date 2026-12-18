"use client";
import {useEffect,useState} from "react"; import Link from "next/link"; import friends from "@/data/friends.json"; import {statusStyle} from "@/lib/store";
import {UserPlus,Users,AlertCircle,Clock3,CheckCircle2,CalendarDays} from "lucide-react";
export default function Home(){const [loading,setLoading]=useState(true); useEffect(()=>{const t=setTimeout(()=>setLoading(false),900);return()=>clearTimeout(t)},[]);
const summary=[{label:"Total Friends",value:friends.length,Icon:Users,c:"text-emerald-600 bg-emerald-50"},{label:"Overdue",value:friends.filter(f=>f.status==="overdue").length,Icon:AlertCircle,c:"text-red-600 bg-red-50"},{label:"Almost Due",value:friends.filter(f=>f.status==="almost due").length,Icon:Clock3,c:"text-amber-600 bg-amber-50"},{label:"On Track",value:friends.filter(f=>f.status==="on-track").length,Icon:CheckCircle2,c:"text-teal-600 bg-teal-50"}];
return <div className="max-w-7xl mx-auto px-4 sm:px-6">
<section className="text-center py-14 sm:py-20 relative overflow-hidden"><div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,#bbf7d0,transparent_60%)]"/>
<p className="font-bold tracking-[.25em] text-emerald-600 text-xs">KEENKEEPER</p>
<h1 className="text-4xl sm:text-6xl font-black text-emerald-950 mt-3">Friends to keep close,<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400">moments to keep alive.</span></h1>
<p className="text-slate-600 max-w-xl mx-auto mt-5">See who needs a check-in, log calls, texts and video chats, and never let a great friendship fade.</p>
<button className="grad text-white font-bold px-6 py-3 rounded-full mt-7 inline-flex items-center gap-2 shadow-xl shadow-emerald-600/25 hover:scale-105 transition"><UserPlus size={18}/>Add a Friend</button>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 text-left">{summary.map(({label,value,Icon,c})=><div key={label} className="card p-5 hover:-translate-y-1 transition"><span className={`inline-flex p-2.5 rounded-xl ${c}`}><Icon size={20}/></span><p className="text-3xl font-black mt-3">{value}</p><p className="text-sm text-slate-500 font-semibold">{label}</p></div>)}</div></section>
<section className="pb-8"><h2 className="text-2xl sm:text-3xl font-black text-emerald-950">Your Friends</h2><p className="text-slate-500 mt-1">Click a card to view details and check in.</p>
{loading?<div className="flex flex-col items-center py-24 gap-4"><div className="loader"/><p className="font-bold text-emerald-800">Loading friends…</p></div>:
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">{friends.map(f=><Link key={f.id} href={`/friends/${f.id}`} className="card p-6 text-center hover:-translate-y-1.5 hover:shadow-2xl transition group">
<img src={f.picture} alt={f.name} className="w-24 h-24 rounded-full object-cover mx-auto ring-4 ring-emerald-100 group-hover:ring-emerald-300 transition"/>
<h3 className="font-black text-lg mt-4">{f.name}</h3><p className="text-sm text-slate-500 flex justify-center items-center gap-1 mt-1"><CalendarDays size={14}/>{f.days_since_contact} days since contact</p>
<div className="flex flex-wrap justify-center gap-1.5 mt-3">{f.tags.map(t=><span key={t} className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{t}</span>)}</div>
<span className={`inline-block mt-4 text-xs font-black uppercase tracking-wide px-3 py-1.5 rounded-full ${statusStyle(f.status)}`}>{f.status}</span></Link>)}</div>}
</section></div>}
