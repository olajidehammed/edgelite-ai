/* Imoveyra Data44: explicit, unweighted descriptive statistics. */
const csvParser = typeof module !== 'undefined' ? require('./profile.js').parseCSV : parseCSV;
const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function analyzeCSV(input, settings) {
  const {headers,rows}=csvParser(input);
  if(!Array.isArray(settings)||settings.length!==headers.length) throw Error('Choose a role for every column.');
  const columns=headers.map((name,j)=>{
    const config=settings[j];
    if(!config||!['numeric','category','ignore'].includes(config.role)||!Array.isArray(config.missing)||config.missing.length>50||config.missing.some(x=>typeof x!=='string'||x.length>100)) throw Error('Invalid column settings: '+name);
    const codes=[...new Set(config.missing.map(x=>x.trim()).filter(Boolean))];
    const missingSet=new Set(codes); const valid=[];let missing=0;
    for(const row of rows){const value=row[j].trim();if(!value||missingSet.has(value)) missing++;else valid.push(value);}
    const result={name,role:config.role,missingCodes:codes,n:rows.length,missing,nonmissing:valid.length};
    if(config.role==='ignore')return result;
    if(config.role==='category'){
      const counts=new Map();for(const v of valid)counts.set(v,(counts.get(v)||0)+1);
      result.distinct=counts.size;
      result.categories=[...counts].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:a[0]>b[0]?1:0)).slice(0,50).map(([value,count])=>({value,count,percent:100*count/valid.length}));
      result.omittedCategories=Math.max(0,counts.size-50);return result;
    }
    const nums=valid.filter(v=>decimal.test(v)&&Number.isFinite(Number(v))).map(Number);
    result.invalid=valid.length-nums.length;
    if(result.invalid){result.status='invalid numeric values';return result;}
    if(!nums.length){result.status='no valid values';return result;}
    // Scale before accumulation to avoid intermediate overflow; expose nonfinite results as null.
    let scale=0;for(const x of nums)scale=Math.max(scale,Math.abs(x));scale=scale||1;
    let mean=0,m2=0;nums.forEach((x,i)=>{const y=x/scale,d=y-mean;mean+=d/(i+1);m2+=d*(y-mean);});
    nums.sort((a,b)=>a-b);
    const q=p=>{const h=(nums.length-1)*p,i=Math.floor(h),f=h-i;return nums[i]*(1-f)+nums[Math.min(i+1,nums.length-1)]*f;};
    const finite=x=>Number.isFinite(x)?x:null;
    result.status='ok';result.statistics={min:nums[0],q1:q(.25),median:q(.5),q3:q(.75),max:nums[nums.length-1],mean:finite(mean*scale),sampleSD:nums.length>1?finite(Math.sqrt(Math.max(0,m2/(nums.length-1)))*scale):null};
    return result;
  });
  return {schema:'imoveyra-data44-v1',rows:rows.length,columns,methods:{weighted:false,missing:'blank or exact case-sensitive trimmed user code per column',invalidNumeric:'suppress numeric summaries until resolved',quantiles:'linear interpolation (type 7)',sd:'sample SD, n-1; null if undefined or out of range',categories:'first 50 by frequency; percentages of nonmissing values',precision:'IEEE-754 double; large integers may round'}};
}
if(typeof module!=='undefined')module.exports={analyzeCSV};
