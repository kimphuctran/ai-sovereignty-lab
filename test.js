const assert=require('node:assert/strict'),{simulate,compare,reference}=require('./model');
const p=[80,85,90,90,85,4,5];
for(let i=2;i<=4;i++){let b=p.slice();b[i]=0;assert.equal(simulate(b)[18].success,0)}
assert.deepEqual(...compare(reference));
assert(Math.abs(simulate(p)[18].c-(4*.95**18+2.72*(1-.95**18)/.05))<1e-10);
assert.equal(simulate([100,100,100,100,100,12,0])[24].c,292);
for(let n=0;n<128;n++)for(const r of simulate(p.map((x,i)=>n>>i&1?[100,100,100,100,100,12,25][i]:0))){
 assert(r.c>=0&&r.stages.every((x,j)=>x>=0&&x<=(j?r.stages[j-1]:1)))
}
console.log('Pass: 128 boundary combinations, blocked gates, equal profiles, closed form.');
