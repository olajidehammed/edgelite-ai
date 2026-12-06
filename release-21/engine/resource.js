'use strict';
const budgets=Object.freeze({economy:Object.freeze({count:32,bytes:32000,waitMs:2000}),balanced:Object.freeze({count:64,bytes:90000,waitMs:5000}),full:Object.freeze({count:128,bytes:180000,waitMs:10000})});
const utf8=s=>new TextEncoder().encode(s).length;
function planSemantic({enabled,local,mode,faq,profile,passages}){
 const stop=reason=>({allow:false,reason});
 if(!local||!enabled)return stop('Optional model disabled');
 if(mode==='compute'||mode==='invalid'||faq)return stop('Request does not need neural retrieval');
 if(!Object.hasOwn(budgets,profile))return stop('Unknown resource profile');
 if(!Array.isArray(passages)||!passages.length)return stop('No searchable passages');
 const b=budgets[profile];if(passages.length>b.count)return stop('Passage count exceeds selected budget; lexical results remain available.');
 let bytes=0;for(const p of passages){if(typeof p!=='string'||!p.trim()||p.length>2000)return stop('Unsupported passage length');bytes+=utf8(p);if(bytes>b.bytes)return stop('Text bytes exceed selected budget; lexical results remain available.');}
 return {allow:true,count:passages.length,bytes,waitMs:b.waitMs};
}
module.exports={planSemantic,budgets,utf8};
