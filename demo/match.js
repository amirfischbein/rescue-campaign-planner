function simulateMatch(gift, cap){
 const limit=10000000;
 if(!Number.isSafeInteger(gift)||!Number.isSafeInteger(cap)||gift<0||cap<0||gift>limit||cap>limit)throw Error('Use amounts in whole cents from zero to MYR 100,000.00');
 const match=Math.min(gift,cap);return {match,total:gift+match};
}
if(typeof module!=='undefined')module.exports={simulateMatch};
