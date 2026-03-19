"use client";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto text-center">
  <Link href="/home" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
  <h1 className="text-3xl font-black mb-4" style={{color:"#3B82F6"}}>SIMPLE PHONE</h1>
  <p className="text-xl text-gray-500 mb-6">Made by <a href="https://vilmureventures.com" className="underline">Vilmure Ventures</a> to make your phone friendly, not frightening.</p>
  <p className="text-lg text-gray-400">Giant buttons. Simple words. Your phone, made easy.</p>
</div></div>);}
