'use strict';
const {planSemantic}=require('./resource');
const {route}=require('./compute');
const {repair}=require('./repair');
const coordinate=p=>JSON.stringify([p.doc,p.page??null,p.pageLine??p.line??null,p.start??1]);
function evaluate(app,input,scope){const base=app.run(input,scope);return {base,evidence:base.mode==='document'?repair(input,app.library,base):null};}
function plan({evaluated,input,scope,local,enabled,profile,library}){
 const stop=reason=>({allow:false,reason});const {base,evidence}=evaluated;
 if(!local||!enabled)return stop('Optional local model disabled.');
 if(scope!=='documents'||base.mode!=='document')return stop('Neural fallback is limited to document search.');
 if(evidence?.status==='source_statement'||evidence?.status==='needs_review')return stop('Evidence result retained; neural fallback skipped.');
 const r=route(input);if(r.language)return stop('Localized search uses lexical matching only.');
 const existing=[...new Set(base.hits.map(coordinate))];
 if(existing.length>=2)return stop('Two or more lexical candidates; neural fallback skipped.');
 const passages=library.passages(),texts=passages.map(p=>p.doc+'\n'+p.text);
 const budget=planSemantic({enabled,local,mode:base.mode,faq:false,profile,passages:texts});
 return budget.allow?{...budget,query:r.query,passages,texts,existing}:budget;
}
function accept(plan,response){if(!plan.allow||!response||!Array.isArray(response.hits)||response.hits.length>3)throw Error('Invalid semantic response');
 const seen=new Set();for(const h of response.hits){if(!h||!Number.isInteger(h.index)||h.index<0||h.index>=plan.passages.length||seen.has(h.index)||!Number.isFinite(h.score)||h.score<.45||h.score>1)throw Error('Invalid semantic result');seen.add(h.index);}
 const used=new Set(plan.existing),out=[];for(const h of response.hits){const p=plan.passages[h.index],key=coordinate(p);if(used.has(key))continue;used.add(key);out.push({...p,similarity:h.score});if(used.size>=3)break;}return out;
}
module.exports={evaluate,plan,accept,coordinate};
