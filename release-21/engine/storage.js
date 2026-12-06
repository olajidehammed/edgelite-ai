'use strict';
const KEY='edgelite-library-v1';
const MAX_SNAPSHOT_BYTES=8*1024*1024;
const {createLibrary}=require('./document-engine');
function decodeSnapshot(raw){
 if(typeof raw!=='string'||raw.length>MAX_SNAPSHOT_BYTES||new TextEncoder().encode(raw).length>MAX_SNAPSHOT_BYTES)throw Error('Backup exceeds 8 MiB limit.');
 let snapshot;try{snapshot=JSON.parse(raw);}catch{throw Error('Backup is not valid JSON.');}
 const staged=createLibrary();staged.restore(snapshot);return staged.snapshot();
}
function createStorage(getStore){
 function access(){const s=getStore();if(!s)throw Error('Local storage unavailable. Use an exported backup.');return s;}
 return {
  save(lib){const raw=JSON.stringify(lib.snapshot());if(new TextEncoder().encode(raw).length>MAX_SNAPSHOT_BYTES)throw Error('Backup exceeds 8 MiB limit.');access().setItem(KEY,raw);},
  load(lib){const raw=access().getItem(KEY);if(raw===null)throw Error('No saved library in this browser location.');lib.restore(decodeSnapshot(raw));},
  exists(){return access().getItem(KEY)!==null;},
  forget(){access().removeItem(KEY);},
 };
}
module.exports={createStorage,decodeSnapshot,KEY,MAX_SNAPSHOT_BYTES};
