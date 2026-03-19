"use client";import Link from "next/link";import { useState } from "react";
export default function MessagePage(){
  const[msg,setMsg]=useState("");const[sent,setSent]=useState(false);
  return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/home" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">Send a Message</h1>
    {!sent?<><textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type your message here, or say it out loud..." rows={5} className="w-full px-6 py-4 rounded-2xl border-gray-200 text-xl focus:outline-none focus:border-[#3B82F6] resize-none" style={{borderWidth:3}}/>
    <button onClick={()=>setSent(true)} disabled={!msg.trim()} className="big-btn justify-center mt-4 disabled:opacity-30" style={{backgroundColor:"#3B82F6"}}>📨 SEND MESSAGE</button></>:
    <div className="text-center py-12"><p className="text-6xl mb-4">✅</p><p className="text-3xl font-black" style={{color:"#22C55E"}}>Message Sent!</p><button onClick={()=>{setMsg("");setSent(false)}} className="big-btn justify-center mt-6" style={{backgroundColor:"#3B82F6"}}>Send Another</button></div>}
  </div></div>);
}
