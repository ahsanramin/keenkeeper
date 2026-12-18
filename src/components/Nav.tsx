"use client";
import Link from "next/link"; import {usePathname} from "next/navigation"; import {Home,Clock3,ChartPie,HeartHandshake,Info,Newspaper,Mail} from "lucide-react";
const links=[{href:"/",label:"Home",Icon:Home},{href:"/timeline",label:"Timeline",Icon:Clock3},{href:"/stats",label:"Stats",Icon:ChartPie},{href:"/about",label:"About",Icon:Info},{href:"/blog",label:"Blog",Icon:Newspaper},{href:"/contact",label:"Contact",Icon:Mail}];
export default function Nav(){const p=usePathname();return <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-emerald-100"><div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
<Link href="/" className="flex items-center gap-2 font-black text-xl text-emerald-950"><span className="grad text-white p-2 rounded-xl"><HeartHandshake size={20}/></span>Keen<span className="text-emerald-600">Keeper</span></Link>
<nav className="flex gap-1 sm:gap-2">{links.map(({href,label,Icon})=>{const a=href==="/"?p==="/"||p.startsWith("/friends"):p.startsWith(href);return <Link key={href} href={href} className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-sm font-bold transition ${a?"grad text-white shadow-lg shadow-emerald-600/25":"text-emerald-950 hover:bg-emerald-50"}`}><Icon size={16}/><span className="hidden sm:inline">{label}</span></Link>})}</nav>
</div></header>}
