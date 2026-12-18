"use client";
import {useStore} from "@/lib/store"; import {PieChart,Pie,Cell,ResponsiveContainer,Tooltip,Legend} from "recharts"; import {Phone,MessageSquare,Video} from "lucide-react";
const colors=["#059669","#f59e0b","#8b5cf6"];
export default function Stats(){const {entries}=useStore(); const data=["Call","Text","Video"].map((name,i)=>({name,value:entries.filter(e=>e.type===name).length,fill:colors[i]}));
const cards=[{label:"Calls",Icon:Phone,v:data[0].value},{label:"Texts",Icon:MessageSquare,v:data[1].value},{label:"Video Calls",Icon:Video,v:data[2].value}];
return <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12"><h1 className="text-4xl sm:text-5xl font-black text-emerald-950 text-center">Friendship Analytics</h1><p className="text-slate-500 mt-2 text-center">How you stay in touch with the people who matter.</p>
<div className="grid sm:grid-cols-3 gap-4 mt-10">{cards.map(({label,Icon,v})=><div key={label} className="card p-6 text-center"><Icon className="mx-auto text-emerald-600"/><p className="text-3xl font-black mt-2">{v}</p><p className="font-semibold text-slate-500">{label}</p></div>)}</div>
<section className="card p-6 sm:p-10 mt-6"><h2 className="text-xl font-black text-center">Interactions by Type</h2><div className="h-[380px]"><ResponsiveContainer><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={80} outerRadius={135} paddingAngle={4} label>{data.map(d=><Cell key={d.name} fill={d.fill}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div>
<p className="text-center font-bold text-emerald-800">{entries.length} total check-ins logged</p></section></div>}
