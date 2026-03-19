"use client";import { useRouter } from "next/navigation";import { useState } from "react";import { getUserName, setUserName } from "@/lib/store";
export default function HomePage(){
  const router=useRouter();const existing=getUserName();
  const[name,setName]=useState(existing);
  if(!existing)return(<div className="min-h-screen bg-white flex items-center justify-center px-6"><div className="max-w-md w-full space-y-8 text-center">
    <h1 className="text-4xl font-black" style={{color:"#3B82F6"}}>SIMPLE PHONE</h1>
    <p className="text-xl text-gray-500">Let&apos;s set up your phone to be easy to use.</p>
    <div><p className="text-lg font-bold mb-2">Your Name</p><input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" className="w-full px-6 py-5 rounded-2xl border-3 border-gray-200 text-2xl font-bold text-center focus:outline-none focus:border-[#3B82F6]" style={{borderWidth:3}}/></div>
    <button onClick={()=>{if(name){setUserName(name);router.push("/home")}}} disabled={!name} className="big-btn justify-center disabled:opacity-30" style={{backgroundColor:"#3B82F6"}}>Get Started</button>
    <p className="text-sm text-gray-300">A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App</p>
  </div></div>);
  router.push("/home");return null;
}
