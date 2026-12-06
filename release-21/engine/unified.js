'use strict';
const {route}=require('./compute');
const {createLibrary}=require('./document-engine');
const {createAdaptive}=require('./adaptive');
const {extractField}=require('./answer');
const {extractContext}=require('./context');
const {createBuilder}=require('./knowledge-builder');
function createUnified(pack){
 const library=createLibrary(), knowledge=createAdaptive(pack),builder=createBuilder();
 function run(input,scope='documents'){
  if(typeof input!=='string'||!input.trim()||input.length>500)return {mode:'invalid',message:'Enter a question or calculation (1–500 characters).'};
  if(!['documents','knowledge','custom'].includes(scope))return {mode:'invalid',message:'Select a supported search scope.'};
  const r=route(input);
  if(r.mode==='compute')return r;
  if(!r.query.trim())return {mode:'invalid',message:'Enter search terms.'};
  if(scope==='custom')return {mode:'custom',result:builder.search(r.query)};
  if(scope==='knowledge')return {mode:'knowledge',result:knowledge(r.query)};
  const field=extractField(r.query,library);
  const context=(r.searchOnly||/^search\s*:/i.test(input.trim()))?null:extractContext(r.query,library);
  const answer=(r.searchOnly||/^search\s*:/i.test(input.trim()))?{status:'search_only'}:context?{...context,field:field.status==='extracted_field'||field.status==='conflicting_fields'||field.status==='unresolved_field'?field:null}:field;
  return {mode:'document',hits:library.search(r.query),answer};
 }
 return {library,run,builder};
}
module.exports={createUnified};
