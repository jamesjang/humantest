import {createClient} from '@supabase/supabase-js';
import {encodeResult,decodeResult,makeResultSnapshot} from './result-model.js';
// Public browser configuration scoped to the deployed app. Access is enforced by RLS.
const production=typeof window!=='undefined' && window.location.origin==='https://humantest-steel.vercel.app';
const url=import.meta.env?.VITE_SUPABASE_URL || (production?'https://hzficnpucqxotynidzqc.supabase.co':'');
const key=import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || (production?'sb_publishable_WOTKR9dWBhinuK47nkmvvw_62b3Je2A':'');
export let cloud=null;
if(typeof window!=='undefined'&&url?.startsWith('https://')&&key?.startsWith('sb_publishable_')){
 try {cloud=createClient(url,key,{auth:{flowType:'pkce'}});} catch {console.warn('Check Supabase settings');}
}
export async function loadScores(uid){
 const {data,error}=await cloud.from('humantest_scores').select('attempt_id,played_at,snapshot').eq('user_id',uid).order('played_at',{ascending:false}).limit(500);
 if(error)throw error;
 return data.flatMap(row=>{
  const s=decodeResult(row.snapshot);
  if(!s)return [];
  const extra=s.id==='peripheral'?{version:2,dotTotal:42,falseSelections:Number(s.extra)}:['hearing','sensitivity'].includes(s.id)?{group:s.extra}:{};
  return [{id:s.id,date:Date.parse(row.played_at),attempt:row.attempt_id,score:s.score,display:s.display,value:s.value,...extra}];
 });
}
export async function saveScore(uid,r){
 const s=makeResultSnapshot(r.id,r);
 if(!s)throw Error('Unsupported result');
 const {error}=await cloud.from('humantest_scores').insert({user_id:uid,attempt_id:r.attempt,played_at:new Date(r.date).toISOString(),snapshot:encodeResult(s)});
 if(error&&error.code!=='23505')throw error;
}
