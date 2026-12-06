'use strict';
const {createIntentEngine}=require('./intent-engine');
const canonical=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
function createPilot(pack){
 const docs=new Map(pack.docs.map(d=>[d.id,d]));
 const search=createIntentEngine(pack.docs,pack.profiles);
 const faq=new Map(pack.faq.map(f=>[canonical(f.question),f.id]));
 return q=>{
   if(typeof q!=='string'||!q.trim()||q.length>500)return {status:'no_match',reason:'Enter a short question.'};
   const s=canonical(q),id=faq.get(s);
   if(id)return {status:'faq',doc:docs.get(id)};
   // Unverified qualifiers must not be interpreted as ordinary requests.
   // Conservative, incomplete patterns; never treat them as proof of answerability.
   if(/\b(?:free|replacement|replace|renewal fee|waive|waiver|without|instead|warranty|guarantee|password|neighbou?r|another|other university|external)\b/.test(s)||/\b(?:for|within|after|before)\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|a|an|several)\s+(?:days?|weeks?|months?|years?|hours?|minutes?)\b/.test(s))return {status:'no_match',reason:'The requested condition is not covered by a curated FAQ.'};
   // Narrow institutional phrases resolve a competing registration profile.
   if(/\b(?:connect|join|access)\b/.test(s)&&/\blibrary (?:network|wi fi|wifi)\b/.test(s))return {status:'related',doc:docs.get('K7')};
   const r=search(q);
   if(r.status==='match')return {status:'related',doc:docs.get(r.retrieved)};
   return {status:'no_match',reason:r.reason};
 };
}
module.exports={createPilot};
