"use client";
import {use, useState} from "react"; import Link from "next/link"; import {notFound} from "next/navigation"; import {statusStyle,useStore} from "@/lib/store";
import {Mail,Clock3,Archive,Trash2,Phone,MessageSquare,Video,Pencil,ArrowLeft,CalendarDays,Target} from "lucide-react";
export default function Detail({params}:{params:Promise<{id:string}>}){const {id}=use(params); const {add,friends,ready}=useStore(); const f=friends.find(x=>x.id===Number(id)); const [goal,setGoal]=useState(f?.goal??14); const [editing,setEditing]=useState(false);
if(!f&&!ready) return <div className="flex flex-col items-center py-24 gap-4"><div className="loader"/><p className="font-bold text-emerald-800">Loading friend…</p></div>; if(!f) notFound();
const actions=[{type:"Call" as const,Icon:Phone},{type:"Text" as const,Icon:MessageSquare},{type:"Video" as const,Icon:Video}];
return <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10"><Link href="/" className="font-bold text-emerald-700 inline-flex gap-1 items-center"><ArrowLeft size={16}/>Back to friends</Link>
<div className="grid lg:grid-cols-[380px_1fr] gap-6 mt-6 items-start">
<section className="card p-8 text-center lg:sticky lg:top-24"><img src={f.picture} alt={f.name} className="w-36 h-36 rounded-full object-cover mx-auto ring-8 ring-emerald-50"/>
<h1 className="text-3xl font-black mt-5">{f.name}</h1><span className={`inline-block mt-3 text-xs font-black uppercase px-3 py-1.5 rounded-full ${statusStyle(f.status)}`}>{f.status}</span>
<div className="flex flex-wrap justify-center gap-1.5 mt-4">{f.tags.map(t=><span key={t} className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{t}</span>)}</div>
<p className="text-slate-600 mt-5 leading-relaxed">{f.bio}</p><p className="font-semibold text-emerald-800 flex justify-center gap-2 mt-4"><Mail size={17}/>{f.email}</p>
<div className="grid gap-2.5 mt-7 text-left">
<button className="flex gap-2 items-center font-bold border border-emerald-100 rounded-2xl px-4 py-3 hover:bg-emerald-50"><Clock3 size={17}/>Snooze 2 Weeks</button>
<button className="flex gap-2 items-center font-bold border border-emerald-100 rounded-2xl px-4 py-3 hover:bg-emerald-50"><Archive size={17}/>Archive</button>
<button className="flex gap-2 items-center font-bold border border-red-100 text-red-600 rounded-2xl px-4 py-3 hover:bg-red-50"><Trash2 size={17}/>Delete</button></div></section>
<div className="grid gap-6">
<div className="grid sm:grid-cols-3 gap-4">
{[{label:"Days Since Contact",value:f.days_since_contact,Icon:CalendarDays},{label:"Goal (days)",value:goal,Icon:Target},{label:"Next Due Date",value:f.next_due_date,Icon:Clock3}].map(({label,value,Icon})=><div key={label} className="card p-6"><Icon className="text-emerald-600"/><p className="text-2xl font-black mt-3 break-all">{value}</p><p className="text-sm text-slate-500 font-semibold">{label}</p></div>)}
</div>
<section className="card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-xl font-black">Relationship Goal</h2><p className="text-slate-600 mt-1">Check in with {f.name.split(" ")[0]} every <b>{goal} days</b>.</p></div>
{editing?<span className="flex gap-2"><input type="number" min={1} value={goal} onChange={e=>setGoal(Number(e.target.value))} className="w-24 border rounded-xl px-3 py-2 font-bold"/><button onClick={()=>setEditing(false)} className="grad text-white font-bold px-4 rounded-xl">Save</button></span>
:<button onClick={()=>setEditing(true)} className="flex gap-2 items-center font-bold bg-emerald-50 text-emerald-800 px-4 py-2.5 rounded-full"><Pencil size={16}/>Edit</button>}</section>
<section className="card p-6 sm:p-8"><h2 className="text-xl font-black">Quick Check-In</h2><p className="text-slate-500 mt-1">Log an interaction — it appears on your Timeline instantly.</p>
<div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6">{actions.map(({type,Icon})=><button key={type} onClick={()=>add({type,title:`${type} with ${f.name}`,friend:f.name})} className="grad text-white rounded-3xl py-6 font-black flex flex-col items-center gap-2 hover:scale-[1.03] active:scale-95 transition shadow-lg shadow-emerald-600/20"><Icon size={26}/>{type}</button>)}</div></section>
</div></div></div>}
