/* All inputs and outcomes are fictional. No individual records or network calls. */
function scenarioTotals(visits,conversionBp,typicalGift,seed=124873,draws=720){
 if(![visits,conversionBp,typicalGift,seed,draws].every(Number.isSafeInteger)||visits<1||visits>1000||conversionBp<0||conversionBp>3500||typicalGift<100||typicalGift>50000||seed<1||seed>=4294967296||draws<1||draws>4000)throw RangeError('Scenario inputs are outside the supported range.');
 let x=seed>>>0; const rng=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;}; const a=[];
 for(let i=0;i<draws;i++){
  let total=0;
  for(let j=0;j<visits;j++)if(rng()*10000<conversionBp){const d=rng(); total+=d<.55?Math.floor(typicalGift/2):d<.9?typicalGift:3*typicalGift;}
  a.push(total);
 }
 return a.sort((a,b)=>a-b);
}
function summarizeCap(sorted,targetPct,maxCap){
 if(!Array.isArray(sorted)||!sorted.length||!Number.isSafeInteger(targetPct)||targetPct<50||targetPct>99||!Number.isSafeInteger(maxCap)||maxCap<0||maxCap>10000000)throw RangeError('Cap inputs are outside the supported range.');
 const desired=sorted[Math.ceil(sorted.length*targetPct/100)-1], plan=Math.min(desired,maxCap), coverage=(cap)=>sorted.reduce((sum,x)=>sum+(x<=cap),0)/sorted.length;
 return {desired,plan,coverage:coverage(plan),maxCapBinding:desired>maxCap,median:sorted[Math.ceil(sorted.length*.5)-1],high:sorted[Math.ceil(sorted.length*.9)-1],meanMatched:sorted.reduce((s,x)=>s+Math.min(x,plan),0)/sorted.length};
}
if(typeof module!=='undefined')module.exports={scenarioTotals,summarizeCap};
if(typeof document!=='undefined'){
 const form=document.getElementById('cap-planner');const read=id=>Number(document.getElementById(id).value), money=c=>`MYR ${(c/100).toFixed(2)}`,pct=x=>`${(100*x).toFixed(1)}%`;
 form.addEventListener('submit',e=>{
  e.preventDefault(); const n=read('verified-visits'), b=Math.round(read('scenario-rate')*100), g=Math.round(read('scenario-gift')*100), t=read('coverage-target'), max=Math.round(read('sponsor-ceiling')*100);
  try{
   const P=summarizeCap(scenarioTotals(n,b,g),t,max), down=summarizeCap(scenarioTotals(n,Math.round(b*.5),g),t,max), up=summarizeCap(scenarioTotals(n,Math.min(3500,Math.round(b*1.5)),g),t,max);
   document.getElementById('cap-plan-result').textContent=`Fictional cap: ${money(P.plan)}. This covers the full 1:1 match in ${pct(P.coverage)} of the modeled campaigns. ${P.maxCapBinding?`The assumed sponsor ceiling is binding. Reaching the target would require ${money(P.desired)} in this simulation. `:''}Scenario donation totals: median ${money(P.median)}, 90th percentile ${money(P.high)}. Mean simulated amount the sponsor would match: ${money(P.meanMatched)}. Stress check: the same target would use ${money(down.plan)} at half the assumed conversion rate and ${money(up.plan)} at 1.5 times that rate (capped at 35%). No money moved.`;
  }catch(error){if(!(error instanceof RangeError))throw error; document.getElementById('cap-plan-result').textContent='Check the scenario limits and try again. No money moved.';}
 });
}
