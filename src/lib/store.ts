"use client";
export interface Contact{name:string;phone:string;relationship:string;photo?:string}
export interface Medicine{name:string;dosage:string;time:string;taken:boolean}
export function getContacts():Contact[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("sp_contacts")||"[]")}catch{return[]}}
export function saveContacts(c:Contact[]){if(typeof window!=="undefined")localStorage.setItem("sp_contacts",JSON.stringify(c))}
export function getMedicines():Medicine[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(`sp_meds_${new Date().toDateString()}`)||"[]")}catch{return[]}}
export function saveMedicines(m:Medicine[]){if(typeof window!=="undefined")localStorage.setItem(`sp_meds_${new Date().toDateString()}`,JSON.stringify(m))}
export function getUserName():string{if(typeof window==="undefined")return"";return localStorage.getItem("sp_name")||""}
export function setUserName(n:string){if(typeof window!=="undefined")localStorage.setItem("sp_name",n)}
