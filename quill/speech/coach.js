// Sound coach: how close was each sound? Works on the sound model's output only. Nothing leaves the device.
export const PH=['AA','AE','AH','AO','AW','AY','B','CH','D','DH','EH','ER','EY','F','G','HH','IH','IY','JH','K','L','M','N','NG','OW','OY','P','R','S','SH','T','TH','UH','UW','V','W','Y','Z','ZH'];
const ID=Object.fromEntries(PH.map((p,i)=>[p,i])),BL=40,NV=new Set(['AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW']);
const add=(a,b)=>a<b?b+Math.log1p(Math.exp(a-b)):a===-Infinity?a:a+Math.log1p(Math.exp(b-a));
/* How well the recording fits a row of sounds (CTC forward) */
function fit(L,T,V,s){const n=2*s.length+1;let a=new Float64Array(n).fill(-Infinity),b=new Float64Array(n);const y=i=>i&1?s[i>>1]:BL;a[0]=L[BL];if(n>1)a[1]=L[s[0]];
  for(let t=1;t<T;t++){const o=t*V;for(let i=0;i<n;i++){let v=a[i];if(i>0)v=add(v,a[i-1]);if(i>1&&i&1&&s[i>>1]!==s[(i>>1)-1])v=add(v,a[i-2]);b[i]=v===-Infinity?v:v+L[o+y(i)]}[a,b]=[b,a]}
  return n>1?add(a[n-1],a[n-2]):a[0]}
export const softmax=(X,T,V)=>{const L=new Float32Array(T*V);for(let t=0;t<T;t++){const o=t*V;let m=-1e9;for(let i=0;i<V;i++)m=Math.max(m,X[o+i]);let z=0;for(let i=0;i<V;i++)z+=Math.exp(X[o+i]-m);z=m+Math.log(z);for(let i=0;i<V;i++)L[o+i]=X[o+i]-z}return L};
/* Differences that are only accent, never a mistake */
const SAME=[['AA','AO','AH'],['AH','UH'],['AH','IH','ER'],['T','D'],['OW','AO'],['EH','AE'],['UW','UH'],['IY','IH'],['S','Z']];
const loose=(p,q)=>SAME.some(g=>g.includes(p)&&g.includes(q));
/* seq: [{p:'TH',s:stress 0..2 or -1, k:true when this is the sound being practised}] -> each sound: how much better another sound fits */
export function judge(L,T,V,seq){const ids=seq.map(x=>ID[x.p]),base=fit(L,T,V,ids);
  return seq.map((x,i)=>{let best=-1e9,alt='';const next=seq[i+1];
    for(const q of PH){if(q===x.p||!x.k&&loose(x.p,q))continue;if(NV.has(q)!==NV.has(x.p))continue;const s=ids.slice();s[i]=ID[q];const v=fit(L,T,V,s);if(v>best){best=v;alt=q}}
    const s=ids.slice();s.splice(i,1);if(!(x.e&&!x.k&&/^[TDKPBG]$/.test(x.p))&&!(x.p==='R'&&!(next&&NV.has(next.p)))){const v=fit(L,T,V,s);if(v>best){best=v;alt=''}}
    return{p:x.p,alt,d:(best-base)}})}
