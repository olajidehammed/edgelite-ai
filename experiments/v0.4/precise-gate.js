'use strict';
// Experimental conservative verifier for explicitly annotated fact sentences.
// Unknown factual syntax fails closed. Procedure relevance is not verified.
const norm=s=>s.toLowerCase().replace(/[?!.]+$/,'').trim().replace(/\s+/g,' ').replace(/^(?:the|an|a) /,'');
function key(q, patterns){
 for(const [rel,re] of patterns){const m=q.match(re);if(m)return [rel,norm(m[1])].join(':');}
 return null;
}
const queryPatterns=[
 ['fee',/^what is (.+) fee$/],['capacity',/^what is (.+) capacity$/],
 ['email',/^what is (.+) email address$/],['phone',/^what is (.+) (?:phone|telephone) number$/],
 ['close',/^what time does (.+) close$/],['open',/^what time does (.+) open$/],
 ['loan',/^how long can i borrow (.+)$/],['count',/^how many (.+) are there$/]
];
const evidencePatterns=[
 ['fee',/^(.+) fee is$/],['capacity',/^(.+) capacity is$/],
 ['email',/^(.+) email address is$/],['phone',/^(.+) (?:phone|telephone) number is$/],
 ['close',/^(.+) closes at$/],['open',/^(.+) opens at$/],
 ['loan',/^(.+) loan period is$/],['count',/^number of (.+) is$/]
];
function evidenceKey(doc,f){
 if(typeof f?.value!=='string'||!f.value.trim()||typeof f.evidence!=='string'||!doc.text.includes(f.evidence))return null;
 const sentence=f.evidence.trim().replace(/[.!?]+$/,'');
 if(!sentence.endsWith(' '+f.value))return null;
 return key(norm(sentence.slice(0,-f.value.length)),evidencePatterns);
}
function gate(question,retrieval,pack){
 const q=norm(question), k=key(q,queryPatterns);
 const reject=()=>({status:'no_match',retrieved:null,reason:'Requested subject and relationship not verified.'});
 const factual=/^(?:what (?:is|are|time|does|do|was|were)|how (?:many|much|long|old)|who |when |which )\b/.test(q);
 if(!k&&!factual)return {...retrieval,reason:'Procedure retrieval only; answerability not established.'};
 if(!k||retrieval.status!=='match')return reject();
 const doc=pack.find(x=>x.id===retrieval.retrieved);
 if(!doc)return reject();
 const matches=Object.values(doc.facts||{}).filter(f=>evidenceKey(doc,f)===k);
 if(matches.length!==1)return reject();
 return {status:'match',retrieved:doc.id,value:matches[0].value,evidence:matches[0].evidence,reason:'Exact normalized subject and relationship match in annotated evidence.'};
}
module.exports={gate};
