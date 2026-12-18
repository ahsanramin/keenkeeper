"use client";
import {useState} from "react"; import {X,UserPlus} from "lucide-react"; import {useStore} from "@/lib/store";
export default function AddFriend({open,onClose}:{open:boolean;onClose:()=>void}){
 const {addFriend}=useStore();
 const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [tags,setTags]=useState(""); const [bio,setBio]=useState(""); const [goal,setGoal]=useState(14); const [status,setStatus]=useState("on-track");
 if(!open) return null;
 const submit=(e:React.FormEvent)=>{e.preventDefault(); addFriend({name,email,bio:bio||"A friend worth keeping close.",goal:Math.max(1,goal),status,tags:tags.split(",").map(t=>t.trim()).filter(Boolean).slice(0,4)}); setName("");setEmail("");setTags("");setBio("");setGoal(14);setStatus("on-track"); onClose();};
 const input="w-full border border-emerald-100 rounded-2xl px-4 py-3 font-semibold outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-400 bg-white";
 return <div className="fixed inset-0 z-[60] bg-emerald-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3" onClick={onClose}>
 <form onSubmit={submit} onClick={e=>e.stopPropagation()} className="bg-white w-full max-w-lg rounded-[2rem] p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
 <div className="flex items-center justify-between"><h2 className="text-2xl font-black text-emerald-950 flex items-center gap-2"><UserPlus className="text-emerald-600"/>Add a Friend</h2><button type="button" onClick={onClose} aria-label="Close" className="p-2 rounded-full hover:bg-emerald-50"><X/></button></div>
 <div className="grid gap-4 mt-6">
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Friend's full name" className={input}/></label>
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="friend@example.com" className={input}/></label>
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Tags (comma separated)<input value={tags} onChange={e=>setTags(e.target.value)} placeholder="school, close friend" className={input}/></label>
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Bio<textarea value={bio} onChange={e=>setBio(e.target.value)} rows={3} placeholder="How do you know them?" className={input}/></label>
 <div className="grid grid-cols-2 gap-4">
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Goal (days)<input required type="number" min={1} value={goal} onChange={e=>setGoal(Number(e.target.value))} className={input}/></label>
 <label className="grid gap-1.5 text-sm font-black text-slate-700">Status<select value={status} onChange={e=>setStatus(e.target.value)} className={input}><option value="on-track">On Track</option><option value="almost due">Almost Due</option><option value="overdue">Overdue</option></select></label>
 </div>
 <button className="grad text-white font-black py-3.5 rounded-full shadow-xl shadow-emerald-600/25 hover:scale-[1.02] active:scale-95 transition">Save Friend</button>
 </div></form></div>;
}
