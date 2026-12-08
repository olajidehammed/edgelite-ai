import json, subprocess, random, statistics, math
from pathlib import Path
rng=random.Random(44)
# Fresh synthetic cases, not survey data. Compare against Python stdlib independent implementation.
cases=[]
for _ in range(50):
    vals=[rng.randint(-10000,10000)/100 for _ in range(rng.randint(2,100))]
    cases.append(vals)
script="const fs=require('fs'),{analyzeCSV}=require('./analysis');const cases=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(cases.map(x=>analyzeCSV('x\\n'+x.join('\\n'),[{role:'numeric',missing:[]}]).columns[0].statistics)));"
r=subprocess.run(['node','-e',script],input=json.dumps(cases),capture_output=True,text=True,check=True,cwd=Path(__file__).parent)
for vals,got in zip(cases,json.loads(r.stdout),strict=True):
    q=statistics.quantiles(vals,n=4,method='inclusive')
    expected=dict(min=min(vals),q1=q[0],median=statistics.median(vals),q3=q[2],max=max(vals),mean=statistics.mean(vals),sampleSD=statistics.stdev(vals))
    for k,v in expected.items(): assert math.isclose(got[k],v,rel_tol=1e-11,abs_tol=1e-11),(k,v,got[k])
print('PASS 50/50 synthetic datasets, 350 statistic comparisons to Python standard library')
