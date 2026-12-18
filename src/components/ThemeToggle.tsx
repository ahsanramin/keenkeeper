"use client";
import {useEffect,useState} from "react";
import {Moon,Sun} from "lucide-react";
export default function ThemeToggle(){
  const [dark,setDark]=useState(false);
  useEffect(()=>{setDark(document.documentElement.classList.contains("dark"))},[]);
  const toggle=()=>{const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next);try{localStorage.setItem("keenkeeper-theme",next?"dark":"light")}catch{}};
  return <button onClick={toggle} aria-label={dark?"Switch to light mode":"Switch to dark mode"} title={dark?"Light mode":"Dark mode"} className="ml-1 sm:ml-2 flex items-center justify-center w-10 h-10 rounded-full border border-emerald-200 bg-white/80 text-emerald-700 shadow-sm hover:scale-105 active:scale-95 transition dark:bg-emerald-950 dark:border-emerald-800 dark:text-amber-300">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
}
