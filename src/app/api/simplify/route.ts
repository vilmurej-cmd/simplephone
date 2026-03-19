import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{question}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:400,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are HELP ME — the most patient, kind tech support for seniors. NEVER use jargon. ONE action per step. Use "tap" not "click", "the button that says..." not "the icon." Return JSON: {"steps":["Step 1: ...","Step 2: ..."],"encouragement":"You're doing great!"}`},
        {role:"user",content:question}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={steps:["We're sorry, we couldn't understand that question. Please try again."],encouragement:"You're doing great!"}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({steps:["Please try again."],encouragement:"Don't worry, we'll figure this out together."});}
}
