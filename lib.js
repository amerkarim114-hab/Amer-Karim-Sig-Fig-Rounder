// Amer Karim Sig-Fig Rounder: significant figures and scientific notation for lab results
function roundSig(x,n){if(!(n>=1&&Number.isInteger(n)))throw new Error('n must be a positive integer');if(x===0)return 0;return Number(x.toPrecision(n))}
function sci(x,n){if(x===0)return '0';const s=x.toExponential(n-1);const [m,e]=s.split('e');return m+' × 10^'+parseInt(e,10)}
function countSig(str){str=str.trim().replace(/^[+-]/,'');if(!/^(\d+\.?\d*|\.\d+)$/.test(str))throw new Error('bad number');
 if(str.includes('.')){return str.replace('.','').replace(/^0+/,'').length}
 return str.replace(/^0+/,'').replace(/0+$/,'').length||1}
if(typeof module!=='undefined')module.exports={roundSig,sci,countSig};
