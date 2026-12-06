'use strict';
const {gate}=require('./precise-gate');
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
const contains=(q,p)=>` ${q} `.includes(` ${normalize(p)} `);
const has=(q,ps)=>ps.some(p=>contains(q,p));
const refuse=reason=>({status:'no_match',retrieved:null,reason});
function createIntentEngine(docs,profiles){
 const ids=new Set(docs.map(d=>d.id));
 for(const p of profiles){if(!ids.has(p.id)||!p.action?.length||!p.object?.length)throw new Error('Invalid profile');}
 return function search(question){
  if(typeof question!=='string'||!question.trim()||question.length>500)return refuse('Invalid question');
  // Facts use the original conservative subject/relation verifier, across the pack.
  // No expected answer or question label is accepted by the engine.
  const facts=docs.map(d=>gate(question,{status:'match',retrieved:d.id},docs)).filter(r=>r.status==='match'&&r.value!==undefined);
  if(facts.length===1)return facts[0];
  if(facts.length>1)return refuse('Conflicting facts');
  const q=normalize(question);
  if(/^(what (is|are|time|does|do|was|were)|how (many|much|long|old|often)|who|when|which)\b/.test(q)||has(q,['fee','fees','cost','costs','price','prices','phone number','telephone number','email address','capacity','opening time','closing time','age limit','duration','maximum','minimum','how often','how long']))return refuse('Unverified factual request');
  if(has(q,['do not want','don t want','not want','never want','instead of','as well as','and also','without','or']))return refuse('Potential negation or multiple requests');
  // Known unsupported scope/relationship markers. A conservative heuristic, not proof.
  if(has(q,['warranty','warranties','guarantee','guarantees','another supplier','different supplier','other supplier','third party supplier','external supplier']))return refuse('Requested relationship or external scope is not verified');
  const candidates=profiles.filter(p=>has(q,p.action)&&has(q,p.object));
  if(candidates.length!==1)return refuse(candidates.length?'Ambiguous action':'No verified action profile');
  const doc=docs.find(d=>d.id===candidates[0].id);
  return {status:'match',retrieved:doc.id,text:doc.text,reason:'Curated action and object phrases matched; source shown verbatim.'};
 };
}
module.exports={createIntentEngine};
