/* EdgeLite v0.2: indexed lexical retrieval and optional domain vocabulary. No external dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EdgeLite=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const stop=new Set('a an the is are to of for in on at and or i my we our you your it how what when where do does can should with me please'.split(' '));
function tokens(text){return [...new Set(String(text).toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}]+/gu)||[])].filter(x=>!stop.has(x));}
const demo=[
{id:'OPS-01',title:'Delivery confirmation',text:'Record the order number, delivery date, recipient name and package condition. Obtain the recipient signature before marking the delivery complete.',keywords:'parcel delivered proof sign received'},
{id:'OPS-02',title:'Damaged package',text:'Record the order number and visible damage. Photograph the packaging if permitted. Notify the supervisor before closing the delivery record.',keywords:'broken damaged parcel damage'},
{id:'OPS-03',title:'Offline record keeping',text:'Record the transaction locally using a unique reference number and timestamp. Mark it pending synchronization. Verify the record before uploading when connectivity returns.',keywords:'no internet connection offline sync network'},
{id:'OPS-04',title:'Stock count discrepancy',text:'Recount the affected item. Compare the physical quantity with the inventory record. Document the difference and send it to the supervisor for review.',keywords:'stock inventory shortage missing count'},
{id:'OPS-05',title:'Shift handover',text:'Record unfinished tasks, pending deliveries and unresolved issues. Share the handover record with the incoming shift lead.',keywords:'shift change handover pending tasks'},
{id:'OPS-06',title:'Customer complaint',text:'Record the complaint, contact details only if authorized, reference number and requested resolution. Send the record to the designated support team.',keywords:'customer complaint unhappy refund support'},
{id:'OPS-07',title:'Incorrect delivery address',text:'Do not mark the delivery complete. Verify the address against the authorized dispatch record and contact the dispatch coordinator for correction.',keywords:'wrong address destination dispatch'},
{id:'OPS-08',title:'Battery low during shift',text:'Save unfinished records locally. Use an approved charger when available. Notify the shift lead if the device cannot complete the remaining tasks.',keywords:'battery low power charge phone'}];
function validatePack(pack){if(!Array.isArray(pack)||!pack.length||pack.length>5000)throw Error('Pack must contain 1–5000 records.');const seen=new Set();return pack.map(d=>{if(!d||typeof d.id!=='string'||typeof d.title!=='string'||typeof d.text!=='string'||!d.id.trim()||!d.title.trim()||!d.text.trim()||d.id.length>100||d.title.length>250||d.text.length>12000||seen.has(d.id)|| (d.keywords!==undefined&&(typeof d.keywords!=='string'||d.keywords.length>2000)))throw Error('Invalid or duplicate knowledge record.');seen.add(d.id);return {id:d.id,title:d.title,text:d.text,keywords:d.keywords||''};});}
function createBaselineEngine(pack=demo){const docs=validatePack(pack).map(d=>({...d,words:new Set(tokens(d.title+' '+d.text+' '+d.keywords)),titles:new Set(tokens(d.title+' '+d.keywords))}));return {search(query){if(typeof query!=='string'||query.length>2000)throw Error('Question must be text of at most 2000 characters.');const q=tokens(query);if(!q.length)return {status:'no_match',results:[]};const ranked=docs.map(d=>{const matched=q.filter(t=>d.words.has(t));const coverage=matched.length/q.length;const score=matched.reduce((s,t)=>s+(d.titles.has(t)?2:1),0)/q.length;return {id:d.id,title:d.title,text:d.text,coverage,score};}).filter(d=>d.coverage>=0.4&&d.score>=0.65).sort((a,b)=>b.score-a.score||b.coverage-a.coverage||a.id.localeCompare(b.id));if(!ranked.length)return {status:'no_match',results:[]};return {status:ranked.length>1&&ranked[0].score-ranked[1].score<0.25?'ambiguous':'match',results:ranked.slice(0,3)};}};}

// English lexical search, not embeddings or a language model. Domain aliases are opt-in for custom packs.
const extraStop=new Set('if then there this that these those am be been being was were will would could must shall about during before after into get got have has had need want tell happens happen any some which much very really just still now out up down not no'.split(' '));
const groups=[['package','parcel','shipment','box','packages','parcels'],['damaged','damage','broken','crushed','torn','dented'],['offline','disconnected','internet','connectivity','connection','network'],['inventory','stock','stocktake'],['count','recount','quantity','counts','quantities'],['discrepancy','difference','mismatch','shortage'],['customer','client','buyer'],['complaint','complain','unhappy','dissatisfied'],['address','destination'],['incorrect','wrong','mistaken'],['battery','power'],['charger','charging','charge'],['handover','handing'],['shift','shifts'],['signature','sign','signed'],['recipient','receiver'],['delivery','deliveries','delivered'],['confirmation','confirm','proof']];
const aliases=new Map(groups.flatMap(g=>g.map(t=>[t,g[0]])));
function lexical(text,domain){return (String(text).toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}]+/gu)||[]).filter(t=>!stop.has(t)&&!extraStop.has(t)).map(t=>domain?(aliases.get(t)||t):t);}
function createEngine(pack=demo, options={}){
  const domain=options.domainAliases??pack===demo;
  const docs=validatePack(pack).map(d=>{
    const title=lexical(d.title+' '+d.keywords,domain), body=lexical(d.text,domain), tf=new Map();
    for(const t of [...title,...title,...body])tf.set(t,(tf.get(t)||0)+1);
    return {...d,tf,head:new Set(title),length:title.length*2+body.length};
  });
  const postings=new Map(); let total=0;
  docs.forEach((d,i)=>{total+=d.length;for(const t of d.tf.keys()){if(!postings.has(t))postings.set(t,[]);postings.get(t).push(i);}});
  const avg=Math.max(1,total/docs.length), k=1.2,b=.75;
  return {search(query){
    if(typeof query!=='string'||query.length>2000)throw Error('Question must be text of at most 2000 characters.');
    const q=[...new Set(lexical(query,domain))]; if(!q.length)return {status:'no_match',results:[]};
    const candidates=new Map();
    for(const t of q){const ids=postings.get(t)||[]; const idf=Math.log(1+(docs.length-ids.length+.5)/(ids.length+.5));
      for(const i of ids){const d=docs[i],tf=d.tf.get(t), a=candidates.get(i)||{score:0,matched:[],head:0};
        a.score+=idf*(tf*(k+1))/(tf+k*(1-b+b*d.length/avg));a.matched.push(t);if(d.head.has(t))a.head++;candidates.set(i,a);}}
    const ranked=[];
    for(const [i,a] of candidates){const d=docs[i],coverage=a.matched.length/q.length;
      // Require meaningful overlap and a title/keyword anchor, or a strong multi-term body match.
      if(coverage<.5||(!a.head&&!(a.matched.length>=2&&coverage>=.75)))continue;
      if(q.length>=2&&a.matched.length<2)continue;
      ranked.push({id:d.id,title:d.title,text:d.text,coverage,score:a.score,matchedTerms:a.matched});}
    ranked.sort((a,b)=>b.score-a.score||b.coverage-a.coverage||a.id.localeCompare(b.id));
    if(!ranked.length)return {status:'no_match',results:[]};
    return {status:ranked.length>1&&ranked[1].score>=ranked[0].score*.8?'ambiguous':'match',results:ranked.slice(0,3)};
  }};
}

function route({connection='offline',ramGB=null,battery=null,cloudAllowed=false}={}){if(!['offline','limited','online'].includes(connection))throw Error('Invalid connection setting.');if(ramGB!==null&&(!Number.isFinite(ramGB)||ramGB<=0))throw Error('Invalid RAM.');if(battery!==null&&(!Number.isFinite(battery)||battery<0||battery>100))throw Error('Invalid battery.');if(connection==='offline'||battery!==null&&battery<=15||ramGB===null||ramGB<3)return {mode:'local_retrieval',reason:'Offline, constrained or unknown resources: use the lightweight baseline.'};if(!cloudAllowed)return {mode:'local_retrieval',reason:'Cloud use is not authorized.'};return {mode:connection==='limited'?'compact_cloud_candidate':'hybrid_candidate',reason:'Future routing candidate only; this version executes local retrieval exclusively.'};}
return {createEngine,createBaselineEngine,validatePack,route,demo,tokens};});
