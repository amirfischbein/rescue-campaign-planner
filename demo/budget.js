'use strict';
function budgetPolicies(gifts,cap){
 const capValid=Number.isSafeInteger(cap)&&cap>=0&&cap<=1e7;
 if(!capValid||!Array.isArray(gifts)||gifts.length<1||gifts.length>100||gifts.some(g=>typeof g.id!=='string'||!Number.isSafeInteger(g.cents)||g.cents<0||g.cents>1e7)||new Set(gifts.map(g=>g.id)).size!==gifts.length)throw Error('Use valid fictional gifts with unique labels and whole cents.');
 const total=gifts.reduce((a,g)=>a+g.cents,0), budget=Math.min(total,cap); let left=budget;
 const rows=gifts.map(g=>{const fifo=Math.min(left,g.cents);left-=fifo;const num=budget*g.cents;return {...g,fifo,prorata:total?Math.floor(num/total):0,remainder:total?num%total:0};});
 const ranked=[...rows].sort((a,b)=>b.remainder-a.remainder||(a.id<b.id?-1:a.id>b.id?1:0));
 let pennies=budget-rows.reduce((a,r)=>a+r.prorata,0);
 for(const row of ranked){if(pennies<=0)break;row.prorata++;pennies--;}
 return {rows,donorTotal:total,matchTotal:budget,unallocated:cap-budget};
}
if(typeof module!=='undefined')module.exports={budgetPolicies};
if(typeof document!=='undefined'){
 const ids=['A','B','C'], inputs=ids.map(id=>document.getElementById('gift-'+id)), form=document.getElementById('budget'), money=c=>`MYR ${(c/100).toFixed(2)}`;
 function simulate(event){if(event)event.preventDefault();const gifts=ids.map((id,i)=>({id,cents:Math.round(Number(inputs[i].value)*100)}));const cap=Math.round(Number(document.getElementById('budget-cap').value)*100);const result=budgetPolicies(gifts,cap), body=document.getElementById('budget-lines');body.replaceChildren();
  for(const row of result.rows){const tr=document.createElement('tr');for(const [j,entry] of [`Gift ${row.id}`,(row.cents/100).toFixed(2),(row.fifo/100).toFixed(2),(row.prorata/100).toFixed(2)].entries()){const q=document.createElement(j?'td':'th');if(!j)q.scope='row';q.textContent=entry;tr.append(q);}body.append(tr);}
  document.getElementById('budget-totals').textContent=`Fictional gifts: ${money(result.donorTotal)}. Either policy matches ${money(result.matchTotal)} in total. ${money(result.unallocated)} of the cap is unused. No money moved.`;
 }
 form.addEventListener('submit',simulate);simulate();
}
