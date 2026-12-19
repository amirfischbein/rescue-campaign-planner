'use strict';
const assert=require('node:assert/strict'),path=require('node:path');const {budgetPolicies}=require(path.resolve(process.argv[2]||'budget-lab','budget.js'));
let x=1188052192;const uniform=n=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296*n)|0;
let discrepancy=0;
for(let c=0;c<1400;c++){
 const g=Array.from({length:1+uniform(22)},(_,i)=>({id:`G${String(i).padStart(2,'0')}`,cents:uniform(40000)}));const cap=uniform(180000), a=budgetPolicies(g,cap),b=budgetPolicies([...g].reverse(),cap),total=g.reduce((acc,o)=>acc+o.cents,0),expected=Math.min(cap,total);
 assert.equal(a.donorTotal,total); assert.equal(a.matchTotal,expected); assert.equal(a.unallocated,cap-expected);
 for(const method of ['fifo','prorata'])assert.equal(a.rows.reduce((sum,r)=>sum+r[method],0),expected);
 for(const r of a.rows){assert.equal(b.rows.find(u=>u.id===r.id).prorata,r.prorata);assert.ok(r.prorata<=r.cents&&r.fifo<=r.cents);if(total)discrepancy=Math.max(discrepancy,Math.abs(r.prorata-expected*r.cents/total));}
}
assert.ok(discrepancy<1);
assert.throws(()=>budgetPolicies([{id:'a',cents:10},{id:'a',cents:2}],3));
console.log(JSON.stringify({fictional_budgets:1400,order_invariance_for_pro_rata:true,max_per_gift_rounding_error_cents:discrepancy}));
