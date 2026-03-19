"use client";import { motion } from "framer-motion";import Link from "next/link";import { useState } from "react";
export default function HelpPage(){
  const[question,setQuestion]=useState("");const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);
  const ask=async()=>{if(!question.trim())return;setLoading(true);try{const res=await fetch("/api/simplify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question})});setResult(await res.json())}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/home" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-4 text-center">How Can We Help?</h1>
    {!result&&!loading&&<><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Type your question, like: How do I make the text bigger?" rows={4} className="w-full px-6 py-4 rounded-2xl border-gray-200 text-xl focus:outline-none focus:border-[#F97316] resize-none" style={{borderWidth:3}}/>
    <button onClick={ask} disabled={!question.trim()} className="big-btn justify-center mt-4 disabled:opacity-30" style={{backgroundColor:"#F97316"}}>🔍 FIND ANSWER</button>
    <div className="mt-6 space-y-3"><p className="text-center text-lg text-gray-400 mb-2">Or call for help:</p><a href="tel:911" className="big-btn justify-center" style={{backgroundColor:"#EF4444"}}>📞 Call 911 (Emergency)</a></div></>}
    {loading&&<div className="text-center py-12"><p className="text-xl text-gray-400">Finding the answer for you...</p></div>}
    {result&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
      <div className="rounded-2xl p-6 bg-blue-50 border-blue-200" style={{borderWidth:3}}>{result.steps?.map((s:string,i:number)=>(<p key={i} className="text-xl mb-3 leading-relaxed">{s}</p>))}</div>
      <p className="text-center text-xl font-bold" style={{color:"#22C55E"}}>{result.encouragement}</p>
      <button onClick={()=>{setResult(null);setQuestion("")}} className="big-btn justify-center" style={{backgroundColor:"#F97316"}}>Ask Another Question</button>
    </motion.div>}
  </div></div>);
}
