// Imoveyra Data 43: bounded local CSV profiling, not inference.
const LIMIT=2*1024*1024, ROWS=20000, COLS=100;
export function parseCSV(input){
  if(typeof input!=='string'||new TextEncoder().encode(input).length>LIMIT) throw Error('CSV must be text, at most 2 MiB');
  const text=input.replace(/^\uFEFF/,'');
  let records=[], row=[], field='', quoted=false, closed=false;
  function endField(){row.push(field);if(row.length>COLS)throw Error('Too many columns');field='';closed=false;}
  function endRow(){endField();records.push(row);if(records.length>ROWS+1)throw Error('Too many rows');row=[];}
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
    if(c===','){endField();continue;}
    if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;endRow();continue;}
    if(closed)throw Error('Unexpected text after closing quote');
    if(c==='"'){if(field)throw Error('Unexpected quote');quoted=true;}else field+=c;
  }
  if(quoted)throw Error('Unclosed quote');
  if(field||row.length||closed)endRow();
  if(!records.length)throw Error('CSV is empty');
  const header=records.shift().map(x=>x.trim());
  if(header.some(x=>!x)||new Set(header).size!==header.length)throw Error('Headers must be nonempty and unique');
  if(records.some(r=>r.length!==header.length))throw Error('Ragged rows: every row must match the header');
  return {header,records};
}
const numeric=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
export function profileCSV(text){
  const {header,records}=parseCSV(text);
  return {rows:records.length,columns:header.map((name,i)=>{
    const values=records.map(r=>r[i].trim()).filter(v=>v!==''), missing=records.length-values.length;
    const result={name,nonmissing:values.length,missing,distinct:new Set(values).size};
    if(!values.length)return {...result,type:'empty'};
    if(!values.every(v=>numeric.test(v)&&Number.isFinite(Number(v))))return {...result,type:'text'};
    const xs=values.map(Number).sort((a,b)=>a-b), n=xs.length;
    let mean=0,m2=0;
    xs.forEach((x,j)=>{const d=x-mean;mean+=d/(j+1);m2+=d*(x-mean);});
    const median=n%2?xs[(n-1)/2]:xs[n/2-1]/2+xs[n/2]/2;
    const sd=n>1?Math.sqrt(Math.max(0,m2/(n-1))):null;
    if(!Number.isFinite(mean)||!Number.isFinite(median)||(sd!==null&&!Number.isFinite(sd)))return {...result,type:'numeric',error:'Numerical range exceeds reliable computation'};
    return {...result,type:'numeric',mean,median,min:xs[0],max:xs[n-1],sampleSD:sd};
  })};
}
