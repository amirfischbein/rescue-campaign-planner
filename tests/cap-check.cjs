const assert=require('node:assert/strict');const a=require('../demo/cap-planner.js'),b=require('../demo/match.js');let n=0;
for(const visits of [1,60,160,500])for(const rate of [0,400,600,3500])for(const gift of [100,1800,2500]){const t=a.scenarioTotals(visits,rate,gift);for(const p of [50,80,99])for(const max of [0,22000,10000000]){const r=a.summarizeCap(t,p,max);assert(r.plan<=max&&r.plan>=0&&r.meanMatched<=r.plan&&(r.maxCapBinding||r.coverage>=p/100));n++}}
assert.equal(a.summarizeCap(a.scenarioTotals(160,600,2500),80,50000).desired,28750);
assert.equal(a.summarizeCap(a.scenarioTotals(160,600,2500),80,22000).coverage,365/720);
assert.equal(b.simulateMatch(5000,3000).total,8000);
assert.throws(()=>a.scenarioTotals(1001,600,2500),RangeError);
assert.throws(()=>a.summarizeCap([500],25,10000000),RangeError);
console.log(`${n} synthetic cap configurations, two invalid boundaries and exact cap/donation fixtures passed`);
