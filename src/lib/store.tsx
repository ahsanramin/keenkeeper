"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
export type Entry={id:number;type:"Call"|"Text"|"Video";title:string;date:string;friend:string};
const seed:Entry[]=[
{id:1,type:"Call",title:"Call with Arafat Hasan",date:"2026-12-15",friend:"Arafat Hasan"},
{id:2,type:"Text",title:"Text with Sarah Johnson",date:"2026-12-16",friend:"Sarah Johnson"},
{id:3,type:"Video",title:"Video with Emily Chen",date:"2026-12-17",friend:"Emily Chen"},
{id:4,type:"Text",title:"Text with Nusrat Jahan",date:"2026-12-17",friend:"Nusrat Jahan"},
{id:5,type:"Call",title:"Call with Rifat Chowdhury",date:"2026-12-16",friend:"Rifat Chowdhury"}];
const Ctx=createContext<{entries:Entry[];add:(e:Omit<Entry,"id"|"date">)=>void;toast:string}>({entries:seed,add:()=>{},toast:""});
export function Provider({children}:{children:ReactNode}){
 const [entries,setEntries]=useState<Entry[]>(seed); const [toast,setToast]=useState("");
 useEffect(()=>{try{const s=localStorage.getItem("keenkeeper-timeline"); if(s)setEntries(JSON.parse(s));}catch{}},[]);
 const add=(e:Omit<Entry,"id"|"date">)=>{const n={...e,id:Date.now(),date:new Date().toISOString().slice(0,10)}; setEntries(p=>{const v=[n,...p]; localStorage.setItem("keenkeeper-timeline",JSON.stringify(v)); return v;}); setToast(`${e.type} logged with ${e.friend}`); setTimeout(()=>setToast(""),3200);};
 return <Ctx.Provider value={{entries,add,toast}}>{children}{toast&&<div className="fixed bottom-6 right-6 z-50 bg-emerald-950 text-white px-5 py-3 rounded-2xl shadow-2xl font-semibold">✓ {toast}</div>}</Ctx.Provider>;
}
export const useStore=()=>useContext(Ctx);
export const statusStyle=(s:string)=>s==="overdue"?"bg-red-500 text-white":s==="almost due"?"bg-amber-400 text-amber-950":"bg-emerald-500 text-white";
