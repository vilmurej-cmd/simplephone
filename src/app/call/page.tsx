"use client";import Link from "next/link";import { useEffect, useState } from "react";import { getContacts, type Contact } from "@/lib/store";
export default function CallPage(){
  const[contacts,setContacts]=useState<Contact[]>([]);
  useEffect(()=>{const c=getContacts();if(c.length===0){const demo:Contact[]=[{name:"Sarah",phone:"555-0101",relationship:"Daughter"},{name:"Mike",phone:"555-0102",relationship:"Son"},{name:"Dr. Smith",phone:"555-0103",relationship:"Doctor"}];setContacts(demo)}else setContacts(c)},[]);
  return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/home" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">Who would you like to call?</h1>
    <div className="space-y-4">{contacts.map(c=>(<a key={c.name} href={`tel:${c.phone}`} className="big-btn" style={{backgroundColor:"#22C55E"}}>📞 <div><span className="block">{c.name}</span><span className="block text-base opacity-80">{c.relationship}</span></div></a>))}</div>
  </div></div>);
}
