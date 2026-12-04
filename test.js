const {roundSig,sci,countSig}=require('./lib');const a=require('assert');
a.strictEqual(roundSig(123456,3),123000);a.strictEqual(roundSig(0.0123456,2),0.012);a.strictEqual(roundSig(0,3),0);
a.strictEqual(sci(123456,3),'1.23 × 10^5');a.strictEqual(sci(0.00045,2),'4.5 × 10^-4');
a.strictEqual(countSig('0.00450'),3);a.strictEqual(countSig('1200'),2);a.strictEqual(countSig('12.00'),4);a.strictEqual(countSig('100.'),3);
a.throws(()=>roundSig(1,0));a.throws(()=>countSig('abc'));
let seed=3;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
for(let i=0;i<400;i++){const x=(rnd()-.5)*10**Math.floor(rnd()*10-4),n=1+Math.floor(rnd()*6);if(!x)continue;
 const r=roundSig(x,n);a.ok(Math.abs(r-x)<=Math.abs(x)*5*10**(-n)*1.0001);a.strictEqual(roundSig(r,n),r)}
console.log('sigfig tests passed')
