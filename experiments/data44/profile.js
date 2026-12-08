/* Imoveyra experimental local CSV profile. No external dependencies. */
function parseCSV(input) {
  if (typeof input !== 'string' || new TextEncoder().encode(input).length > 2*1024*1024) throw Error('CSV must be at most 2 MiB.');
  const s=input.replace(/^\uFEFF/, ''); let rows=[], row=[], field='', state=0;
  function endField(){row.push(field);field='';state=0;if(row.length>100)throw Error('Maximum 100 columns.');}
  function endRow(){endField();rows.push(row);row=[];if(rows.length>10001)throw Error('Maximum 10,000 data rows.');}
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(state===1){if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else state=2;}else field+=c;continue;}
    if(c===','){endField();continue;}
    if(c==='\r'||c==='\n'){if(c==='\r'&&s[i+1]==='\n')i++;endRow();continue;}
    if(state===2)throw Error('Unexpected character after closing quote.');
    if(c==='"'){if(field!=='')throw Error('Unexpected quote.');state=1;}else field+=c;
  }
  if(state===1)throw Error('Unclosed quoted field.');
  if(row.length||field!==''||state===2)endRow();
  if(!rows.length)throw Error('Empty CSV.');
  const headers=rows.shift().map(x=>x.trim());
  if(headers.some(x=>!x)||new Set(headers).size!==headers.length)throw Error('Headers must be nonempty and unique.');
  for(let i=0;i<rows.length;i++)if(rows[i].length!==headers.length)throw Error('Wrong number of fields in data row '+(i+1)+'.');
  return {headers,rows};
}
function profileCSV(input){
  const {headers,rows}=parseCSV(input);
  const numeric=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
  return {rows:rows.length,columns:headers.map((name,j)=>{
    const values=rows.map(r=>r[j].trim()).filter(x=>x!=='');
    const counts=new Map();for(const x of values)counts.set(x,(counts.get(x)||0)+1);
    const nums=values.map(Number);const isNumeric=values.length>0&&values.every((x,i)=>numeric.test(x)&&Number.isFinite(nums[i]));
    const result={name,nonmissing:values.length,missing:rows.length-values.length,distinct:counts.size,type:isNumeric?'numeric-looking':values.length?'text':'empty'};
    if(isNumeric){let mean=0,m2=0,min=Infinity,max=-Infinity;nums.forEach((x,i)=>{const delta=x-mean;mean+=delta/(i+1);m2+=delta*(x-mean);min=Math.min(min,x);max=Math.max(max,x);});
      result.numeric={min,max,mean:Number.isFinite(mean)?mean:null,sampleSD:nums.length>1&&Number.isFinite(m2)?Math.sqrt(Math.max(0,m2/(nums.length-1))):null};}
    else result.topValues=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,5).map(([value,count])=>({value,count}));
    return result;
  })};
}
if(typeof module!=='undefined')module.exports={parseCSV,profileCSV};
