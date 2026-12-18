"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
import seedFriends from "@/data/friends.json";
export type Entry={id:number;type:"Call"|"Text"|"Video";title:string;date:string;friend:string};
export type Friend={id:number;name:string;picture:string;email:string;days_since_contact:number;status:string;tags:string[];bio:string;goal:number;next_due_date:string};
const seed:Entry[]=[
{id:1,type:"Call",title:"Call with Arafat Hasan",date:"2026-12-15",friend:"Arafat Hasan"},
{id:2,type:"Text",title:"Text with Sarah Johnson",date:"2026-12-16",friend:"Sarah Johnson"},
{id:3,type:"Video",title:"Video with Emily Chen",date:"2026-12-17",friend:"Emily Chen"},
{id:4,type:"Text",title:"Text with Nusrat Jahan",date:"2026-12-17",friend:"Nusrat Jahan"},
{id:5,type:"Call",title:"Call with Rifat Chowdhury",date:"2026-12-16",friend:"Rifat Chowdhury"}];
type CtxType={entries:Entry[];add:(e:Omit<Entry,"id"|"date">)=>void;toast:string;friends:Friend[];addFriend:(f:Omit<Friend,"id"|"picture"|"days_since_contact"|"next_due_date">)=>void;showToast:(m:string)=>void;ready:boolean};
const Ctx=createContext<CtxType>({entries:seed,add:()=>{},toast:"",friends:seedFriends as Friend[],addFriend:()=>{},showToast:()=>{},ready:false});
export function Provider({children}:{children:ReactNode}){
 const [entries,setEntries]=useState<Entry[]>(seed); const [toast,setToast]=useState(""); const [friends,setFriends]=useState<Friend[]>(seedFriends as Friend[]); const [ready,setReady]=useState(false);
 useEffect(()=>{try{const s=localStorage.getItem("keenkeeper-timeline"); if(s)setEntries(JSON.parse(s)); const f=localStorage.getItem("keenkeeper-friends"); if(f)setFriends(JSON.parse(f));}catch{} setReady(true);},[]);
 const showToast=(m:string)=>{setToast(m); setTimeout(()=>setToast(""),3200);};
 const add=(e:Omit<Entry,"id"|"date">)=>{const n={...e,id:Date.now(),date:new Date().toISOString().slice(0,10)}; setEntries(p=>{const v=[n,...p]; localStorage.setItem("keenkeeper-timeline",JSON.stringify(v)); return v;}); showToast(`${e.type} logged with ${e.friend}`);};
 const addFriend=(f:Omit<Friend,"id"|"picture"|"days_since_contact"|"next_due_date">)=>{const due=new Date(); due.setDate(due.getDate()+f.goal); const n:Friend={...f,id:Date.now(),picture:`https://i.pravatar.cc/300?u=${encodeURIComponent(f.email)}`,days_since_contact:0,next_due_date:due.toISOString().slice(0,10)}; setFriends(p=>{const v=[n,...p]; localStorage.setItem("keenkeeper-friends",JSON.stringify(v)); return v;}); showToast(`${f.name} added to your friends`);};
 return <Ctx.Provider value={{entries,add,toast,friends,addFriend,showToast,ready}}>{children}{toast&&<div className="fixed bottom-6 right-6 z-[70] bg-emerald-950 text-white px-5 py-3 rounded-2xl shadow-2xl font-semibold">✓ {toast}</div>}</Ctx.Provider>;
}
export const useStore=()=>useContext(Ctx);
export const statusStyle=(s:string)=>s==="overdue"?"bg-red-500 text-white":s==="almost due"?"bg-amber-400 text-amber-950":"bg-emerald-500 text-white";
