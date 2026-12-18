// One step = one month. C is an expected count of independently usable procedures.
function simulate(p, months=24) {
  const [retain,share,voice,authority,fallback,input,loss]=p;
  let c=4;
  return Array.from({length:months+1},(_,m)=>{
    const lost=m?c*loss/100:0, gained=m?input*retain*share/10000:0;
    c+=gained-lost;
    // A Poisson coverage assumption, then conditional passage through each gate.
    const detection=-Math.expm1(-c/12);
    const stages=[detection]; for(const rate of [voice,authority,fallback]) stages.push(stages.at(-1)*(rate/100));
    return {m,c,gained,lost,stages,success:stages[3]};
  });
}
const reference=[50,50,65,70,65,4,5];
function compare(p) {return [simulate(p),simulate([...reference.slice(0,5),...p.slice(5)])]}
if(typeof module!=='undefined')module.exports={simulate,compare,reference};
