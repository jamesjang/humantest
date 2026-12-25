import {createClient} from '@supabase/supabase-js';
import {encodeResult,decodeResult,makeResultSnapshot} from './result-model.js';
// Public browser configuration scoped to the deployed app. Access is enforced by RLS.
const production=typeof window!=='undefined' && ['https://humantest-steel.vercel.app','https://www.humantest.io','https://humantest.io'].includes(window.location.origin);
const url=import.meta.env?.VITE_SUPABASE_URL || (production?'https://hzficnpucqxotynidzqc.supabase.co':'');
const key=import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || (production?'sb_publishable_WOTKR9dWBhinuK47nkmvvw_62b3Je2A':'');
export let cloud=null;
if(typeof window!=='undefined'&&url?.startsWith('https://')&&key?.startsWith('sb_publishable_')){
 try {cloud=createClient(url,key,{auth:{flowType:'pkce'}});} catch {console.warn('Check Supabase settings');}
}
export async function loadScores(uid){
 const {data,error}=await cloud.from('humantest_scores').select('attempt_id,played_at,snapshot').eq('user_id',uid).not('snapshot','like','v1.sensitivity.%').order('played_at',{ascending:false}).limit(500);
 if(error)throw error;
 return data.flatMap(row=>{
  const s=decodeResult(row.snapshot);
  if(!s)return [];
  const extra=s.id==='peripheral'?{version:2,dotTotal:42,falseSelections:Number(s.extra)}:s.id==='hearing'?{group:s.extra}:{};
  return [{id:s.id,date:Date.parse(row.played_at),attempt:row.attempt_id,score:s.score,display:s.display,value:s.value,...extra}];
 });
}
export async function saveScore(uid,r){
 const s=makeResultSnapshot(r.id,r);
 if(!s)throw Error('Unsupported result');
 const {error}=await cloud.from('humantest_scores').insert({user_id:uid,attempt_id:r.attempt,played_at:new Date(r.date).toISOString(),snapshot:encodeResult(s),ranked_attempt:true});
 if(error&&error.code!=='23505')throw error;
}

// Use the same primary keys on every retry, including after an interrupted response.
export async function importScores(uid,rows,client=cloud){
 const payload=rows.map(r=>({
  user_id:uid,attempt_id:r.attempt,played_at:new Date(r.date).toISOString(),
  snapshot:encodeResult(makeResultSnapshot(r.id,r))
 }));
 const {error}=await client.from('humantest_scores').upsert(payload,{
  onConflict:'user_id,attempt_id',ignoreDuplicates:true
 });
 if(error)throw error;
 for(let i=0;i<payload.length;i+=50){
  const batch=payload.slice(i,i+50);
  const result=await client.from('humantest_scores').select('attempt_id,played_at,snapshot')
   .eq('user_id',uid).in('attempt_id',batch.map(r=>r.attempt_id));
  if(result.error)throw result.error;
  for(const row of batch){
   const saved=result.data.find(x=>x.attempt_id===row.attempt_id);
   if(!saved||saved.snapshot!==row.snapshot||Date.parse(saved.played_at)!==Date.parse(row.played_at))
    throw Error('Unconfirmed import');
  }
 }
}
