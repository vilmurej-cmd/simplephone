"use client";import { motion } from "framer-motion";import Link from "next/link";import { useEffect, useState } from "react";import { getMedicines, saveMedicines, type Medicine } from "@/lib/store";
const demoMeds:Medicine[]=[{name:"Blood Pressure Pill",dosage:"10mg",time:"8:00 AM",taken:false},{name:"Vitamin D",dosage:"1000 IU",time:"8:00 AM",taken:false},{name:"Heart Medicine",dosage:"25mg",time:"6:00 PM",taken:false}];
export default function MedicinePage(){
  const[meds,setMeds]=useState<Medicine[]>([]);
  useEffect(()=>{const m=getMedicines();setMeds(m.length>0?m:demoMeds)},[]);
  const toggle=(i:number)=>{const next=[...meds];next[i].taken=!next[i].taken;setMeds(next);saveMedicines(next)};
  return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/home" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">My Medicine Today</h1>
    <div className="space-y-4">{meds.map((m,i)=>(<motion.button key={i} onClick={()=>toggle(i)} whileTap={{scale:0.97}}
      className={`w-full rounded-2xl p-6 text-left flex items-center gap-4 transition-all ${m.taken?"bg-green-50 border-green-200":"bg-red-50 border-red-200"}`} style={{borderWidth:3}}>
      <span className="text-4xl">{m.taken?"✅":"💊"}</span>
      <div className="flex-1"><p className="text-2xl font-black">{m.name}</p><p className="text-lg text-gray-500">{m.dosage} · {m.time}</p></div>
      <p className="text-lg font-bold" style={{color:m.taken?"#22C55E":"#EF4444"}}>{m.taken?"TAKEN":"TAP WHEN TAKEN"}</p>
    </motion.button>))}</div>
  </div></div>);
}
