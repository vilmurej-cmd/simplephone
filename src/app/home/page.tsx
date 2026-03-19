"use client";import Link from "next/link";import { useEffect, useState } from "react";import { getUserName } from "@/lib/store";
export default function HomePage(){
  const[name,setName]=useState("");const[date,setDate]=useState("");
  useEffect(()=>{setName(getUserName());setDate(new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}))},[]);
  return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
    <div className="text-center mb-8"><p className="text-3xl font-black">Good {new Date().getHours()<12?"morning":new Date().getHours()<17?"afternoon":"evening"}, {name}!</p><p className="text-lg text-gray-400 mt-2">{date}</p></div>
    <div className="space-y-4">
      <Link href="/call" className="big-btn" style={{backgroundColor:"#22C55E"}}>📞 <span>CALL FAMILY</span></Link>
      <Link href="/message" className="big-btn" style={{backgroundColor:"#3B82F6"}}>💬 <span>SEND MESSAGE</span></Link>
      <Link href="/medicine" className="big-btn" style={{backgroundColor:"#EF4444"}}>💊 <span>MY MEDICINE</span></Link>
      <Link href="/help" className="big-btn" style={{backgroundColor:"#F97316"}}>🆘 <span>GET HELP</span></Link>
    </div>
  </div></div>);
}
