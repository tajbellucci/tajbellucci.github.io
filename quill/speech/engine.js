// Speech scoring that runs on the viewer's own device. No audio leaves the page.
// 16 kHz mono audio -> log-mel features -> CTC model -> transcript, word clarity, pauses.
export const SR=16000;
const N=512,WIN=400,HOP=160,MEL=80,BLANK=1024;
const hann=Float32Array.from({length:WIN},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(WIN-1)));
function melBank(){ // Slaney scale and norm, 0 to 8000 Hz
  const f2m=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27),m2f=m=>m<15?m*200/3:1000*Math.exp((m-15)*Math.log(6.4)/27);
  const top=f2m(8000),p=Array.from({length:MEL+2},(_,i)=>m2f(i*top/(MEL+1))),out=[];
  for(let m=0;m<MEL;m++){const[a,b,c]=[p[m],p[m+1],p[m+2]],w=[];for(let k=0;k<=N/2;k++){const f=k*SR/N,v=Math.max(0,Math.min((f-a)/(b-a),(c-f)/(c-b)));if(v>0)w.push([k,v*2/(c-a)])}out.push(w)}
  return out}
const BANK=melBank(),COS=new Float64Array(N/2),SIN=new Float64Array(N/2),REV=new Uint16Array(N);
for(let i=0;i<N/2;i++){COS[i]=Math.cos(2*Math.PI*i/N);SIN[i]=-Math.sin(2*Math.PI*i/N)}
for(let i=0;i<N;i++){let r=0;for(let b=0;b<9;b++)r|=((i>>b)&1)<<(8-b);REV[i]=r}
const re=new Float64Array(N),im=new Float64Array(N);
function fft(x){for(let i=0;i<N;i++){re[i]=x[REV[i]];im[i]=0}
  for(let s=2;s<=N;s*=2){const h=s/2,st=N/s;for(let i=0;i<N;i+=s)for(let j=0;j<h;j++){const c=COS[j*st],d=SIN[j*st],a=i+j,b=a+h,tr=re[b]*c-im[b]*d,ti=re[b]*d+im[b]*c;re[b]=re[a]-tr;im[b]=im[a]-ti;re[a]+=tr;im[a]+=ti}}}
export function features(pcm){
  const T=Math.floor(pcm.length/HOP)+1,out=new Float32Array(MEL*T),fr=new Float64Array(N),off=(N-WIN)/2,db=new Float32Array(T);
  const at=i=>{const L=pcm.length;if(i<0)i=-i;if(i>=L)i=2*L-2-i;return i>=0&&i<L?(i?pcm[i]-.97*pcm[i-1]:pcm[0]):0};
  for(let t=0;t<T;t++){fr.fill(0);let e=0;const s=t*HOP-N/2+off;for(let i=0;i<WIN;i++){const v=at(s+i);fr[off+i]=v*hann[i];const r=pcm[s+i]||0;e+=r*r}db[t]=10*Math.log10(e/WIN+1e-10);fft(fr);
    for(let m=0;m<MEL;m++){let v=0;for(const[k,w]of BANK[m])v+=w*(re[k]*re[k]+im[k]*im[k]);out[m*T+t]=Math.log(v+2**-24)}}
  for(let m=0;m<MEL;m++){let a=0,b=0;const o=m*T;for(let t=0;t<T;t++)a+=out[o+t];a/=T;for(let t=0;t<T;t++)b+=(out[o+t]-a)**2;b=Math.sqrt(b/Math.max(1,T-1))+1e-5;for(let t=0;t<T;t++)out[o+t]=(out[o+t]-a)/b}
  return{data:out,T,db}}

let FR=.04; // seconds per output frame. The two models differ, so it is measured.
let sess=null,ort=null,TOK=[],RANK=new Map();
export async function init(o,model,tokens){ort=o;TOK=tokens;RANK=new Map();tokens.forEach((t,i)=>RANK.set(t,i));sess=await ort.InferenceSession.create(model,{executionProviders:['wasm']})}
async function logits(pcm){const f=features(pcm),r=await sess.run({audio_signal:new ort.Tensor('float32',f.data,[1,MEL,f.T]),length:new ort.Tensor('int64',BigInt64Array.from([BigInt(f.T)]),[1])});const l=r.logprobs;FR=.01*2**Math.round(Math.log2(f.T/l.dims[1]));return{p:l.data,T:l.dims[1],V:l.dims[2],db:f.db}}
export const clean=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
export function encode(word){let a=['▁',...word];for(;;){let best=1e9,at=-1;for(let i=0;i<a.length-1;i++){const r=RANK.get(a[i]+a[i+1]);if(r!==undefined&&r<best){best=r;at=i}}if(at<0)break;a.splice(at,2,a[at]+a[at+1])}return a.map(x=>RANK.get(x)??0)}
function greedy({p,T,V}){const out=[];let prev=BLANK;for(let t=0;t<T;t++){let b=0,v=-1e9;for(let k=0;k<V;k++)if(p[t*V+k]>v){v=p[t*V+k];b=k}if(b!==BLANK&&b!==prev)out.push({id:b,t,lp:v});prev=b}return out}
function wordsOf(tk){const w=[];for(const x of tk){const s=TOK[x.id];if(s[0]==='▁'||!w.length)w.push({w:s.replace('▁',''),a:x.t,b:x.t,lps:[x.lp]});else{const y=w[w.length-1];y.w+=s;y.b=x.t;y.lps.push(x.lp)}}return w}
// CTC forced alignment. Returns the best frame and total score for each target token.
function align({p,T,V},ids){const S=2*ids.length+1,lab=i=>i%2?ids[(i-1)/2]:BLANK,dp=new Float64Array(S).fill(-1e18),bk=new Uint8Array(T*S);if(T<ids.length)return null;dp[0]=p[BLANK];if(S>1)dp[1]=p[lab(1)];
  for(let t=1;t<T;t++){for(let s=S-1;s>=0;s--){let b=dp[s],w=0;if(s>0&&dp[s-1]>b){b=dp[s-1];w=1}if(s>1&&s%2&&lab(s)!==lab(s-2)&&dp[s-2]>b){b=dp[s-2];w=2}dp[s]=b+p[t*V+lab(s)];bk[t*S+s]=w}}
  let s=dp[S-1]>dp[S-2]?S-1:S-2;const total=dp[s],hit=ids.map(()=>({t:0,lp:-99,a:T,b:0})),path=new Int32Array(T);
  for(let t=T-1;t>=0;t--){if(s%2){const h=hit[(s-1)/2],v=p[t*V+lab(s)];if(v>h.lp){h.lp=v;h.t=t}h.a=Math.min(h.a,t);h.b=Math.max(h.b,t)}path[t]=s;if(t)s-=bk[t*S+s]}
  return{total,hit,path}}
// Probability of a token near its aligned place, compared with the strongest rival there.
function conf(L,h,id){let best=0;for(let t=Math.max(0,h.t-1);t<=Math.min(L.T-1,h.t+1);t++)best=Math.max(best,Math.exp(L.p[t*L.V+id]));return best}
/* Clear or not? Fitted on 2,489 words of learners that experts had scored, and checked on speakers it had not seen.
   It uses how well the expected word fits the sound, not only what the engine would have guessed. */
const CLEAR={small:[-3.03,-0.975,-1.624,-1.588,0.417,-0.566,0.101,0.073,-0.092,1.045,-0.373,-1.265],better:[-2.483,-1.05,-1.821,-0.042,-0.592,0.262,-0.155,0.358,0.128,-0.123,-0.847,-1.481]};let KIND='small';export const kind=k=>{KIND=k};
function facts(L,A,ids,own,ws,m,heard){const lab=x=>x%2?ids[(x-1)/2]:BLANK,by=ws.map(()=>[]);ids.forEach((k,i)=>by[own[i]].push(i));
  const loss=t=>{let b=-1e9;for(let k=0;k<L.V;k++)b=Math.max(b,L.p[t*L.V+k]);return b-L.p[t*L.V+lab(A.path[t])]};
  return ws.map((w,i)=>{const js=by[i],c=js.map(j=>conf(L,A.hit[j],ids[j])),a=A.hit[js[0]].a,b=A.hit[js[js.length-1]].b,[h,x]=m[i]?m[i].split('|'):['',0];let sum=0,top=0;for(let t=Math.max(0,a-1);t<=Math.min(L.T-1,b+1);t++){const v=loss(t);sum+=v;top=Math.max(top,v)}
    const q=h?Math.exp(heard[x].lps.reduce((a,b)=>a+b,0)/heard[x].lps.length):0;
    return{h,x:[h===w?1:0,c.reduce((a,b)=>a+Math.log(b+.02),0)/c.length,Math.log(Math.min(...c)+.01),Math.min(sum/js.length,12),Math.min(top,15),h?1-dist(w,h):0,1/js.length,w.length<=3?1:0,q]}})}
/* 0 to 100. Under 50: say it again. Under 80: worth a listen. */
function clear(x){const[c0,lo,hi,...c]=CLEAR[KIND];const z=c0+c.reduce((a,v,i)=>a+v*x[i],0);return Math.round(z>=lo?Math.max(0,50-(z-lo)*14):z>=hi?50+30*(lo-z)/(lo-hi):Math.min(100,80+(hi-z)*8))}
export let RAW=null;
export async function readAloud(pcm,text){
  const L=await logits(pcm),ws=clean(text).split(' '),ids=[],own=[];ws.forEach((w,i)=>encode(w).forEach(k=>{ids.push(k);own.push(i)}));
  const heard=wordsOf(greedy(L)),A=align(L,ids);if(!A)return{words:ws.map(w=>({w,score:0})),heard:heard.map(h=>h.w).join(' '),...flow(heard,L,pcm)};
  const F=facts(L,A,ids,own,ws,match(ws,heard.map((h,i)=>h.w+'|'+i)),heard);RAW=F;const words=ws.map((w,i)=>{const s=clear(F[i].x);return{w,score:F[i].h===w?Math.max(50,s):s,heard:F[i].h}});
  return{words,heard:heard.map(h=>h.w).join(' '),...flow(heard,L,pcm)}}
function match(a,b){const n=a.length,m=b.length,d=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i?j?0:i:j));const sub=(x,y)=>(y=y.split('|')[0],x===y?0:.6+.6*dist(x,y));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+sub(a[i-1],b[j-1]));
  const r=a.map(()=>'');let i=n,j=m;while(i&&j){if(d[i][j]===d[i-1][j-1]+sub(a[i-1],b[j-1])){r[i-1]=b[j-1];i--;j--}else if(d[i][j]===d[i-1][j]+1)i--;else j--}return r}
function dist(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));return d[a.length][b.length]/Math.max(a.length,b.length)}
// Timing facts: speed, pauses and pitch movement.
function flow(w,L,pcm){const dur=pcm.length/SR;if(!w.length)return{dur,wpm:0,pauses:0,longest:0,tone:0,fillers:0};
  const srt=[...L.db].sort((a,b)=>a-b),lo=srt[Math.floor(srt.length*.1)],hi=srt[Math.floor(srt.length*.9)],cut=lo+(hi-lo)*.35,k=FR*100,near=(at,d)=>{let i=Math.max(0,Math.min(L.db.length-1,at)),e=i;for(let n=1;n<=80;n++){const j=i+d*n;if(j<0||j>=L.db.length)break;if(L.db[j]>=cut)e=j;else if(Math.abs(j-e)>35)break}return e},from=near(Math.round(w[0].a*k),-1),to=Math.min(L.db.length,near(Math.round(w[w.length-1].b*k),1)+1);let run=0,pauses=0,longest=0,sil=0;
  for(let t=from;t<=to;t++){if(t<to&&L.db[t]<cut){run++;sil++}else{const s=run*.01;if(s>=.6)pauses++;longest=Math.max(longest,s);run=0}}
  const span=Math.max(.5,(to-from)*.01);return{dur,wpm:Math.round(w.length/span*60),pauses,longest:+longest.toFixed(1),talk:+(1-sil/Math.max(1,to-from)).toFixed(2),tone:pitch(pcm),fillers:w.filter(x=>/^(um+|uh+|er+|erm|hmm)$/.test(x.w)).length}}
function pitch(x){const f=[];for(let s=0,st=Math.max(800,Math.floor(x.length/700));s+1024<x.length;s+=st){let e=0;for(let i=0;i<1024;i++)e+=x[s+i]**2;if(e/1024<2e-4)continue;let b=0,bl=0;for(let l=40;l<=228;l++){let c=0,n=0;for(let i=0;i+l<1024;i+=2){c+=x[s+i]*x[s+i+l];n+=x[s+i]**2+x[s+i+l]**2}const v=2*c/(n+1e-9);if(v>b){b=v;bl=l}}if(b>.6)f.push(12*Math.log2(SR/bl/100))}
  if(f.length<8)return 0;f.sort((a,b)=>a-b);return +(f[Math.floor(f.length*.85)]-f[Math.floor(f.length*.15)]).toFixed(1)}
// Free speech, in pieces cut at quiet places so long answers fit in memory.
const MAX=22*SR,cutsOf=pcm=>{const cuts=[0];while(pcm.length-cuts[cuts.length-1]>MAX){const c=cuts[cuts.length-1];let best=1e9,at=c+MAX;for(let i=c+14*SR;i<c+MAX;i+=800){let e=0;for(let k=0;k<3200;k+=4)e+=pcm[i+k]**2;if(e<best){best=e;at=i+1600}}cuts.push(at)}cuts.push(pcm.length);return cuts};
/* While someone is still speaking, the finished pieces are heard already. They are used later only if the sound is exactly the same. */
let EARLY={key:'',seg:new Map()};const mark=p=>{let a=0;for(let i=0;i<p.length;i+=97)a+=Math.abs(p[i])*(1+i%7);return a};
const hear=async part=>{const L=await logits(part);return{words:wordsOf(greedy(L)).map(w=>({...w})),db:L.db.slice(0,Math.round(part.length/HOP)),sum:mark(part)}};
export async function early(pcm,key){if(EARLY.key!==key)EARLY={key,seg:new Map()};const c=cutsOf(pcm);for(let i=0;i<c.length-2;i++){const id=c[i]+'-'+c[i+1];if(!EARLY.seg.has(id))EARLY.seg.set(id,await hear(pcm.slice(c[i],c[i+1])))}return EARLY.seg.size}
export async function listen(pcm,...o){const onStep=o.find(x=>typeof x==='function'),key=o.find(x=>typeof x==='string'),cuts=cutsOf(pcm);
  const all=[],db=[];for(let i=0;i<cuts.length-1;i++){const part=pcm.subarray(cuts[i],cuts[i+1]);if(part.length<3200)continue;const e=key&&key===EARLY.key&&EARLY.seg.get(cuts[i]+'-'+cuts[i+1]),h=e&&Math.abs(e.sum-mark(part))<=e.sum*.002?e:await hear(part),o=Math.round(cuts[i]/SR/FR);for(const w of h.words){w.a+=o;w.b+=o;all.push(w)}for(const x of h.db)db.push(x);onStep?.((i+1)/(cuts.length-1))}
  if(key===EARLY.key)EARLY={key:'',seg:new Map()};
  const words=all.map(w=>{const g=Math.exp(w.lps.reduce((a,b)=>a+b,0)/w.lps.length);return{w:w.w,score:Math.round(100*Math.min(1,g/.95)),t:+(w.a*FR).toFixed(1),e:+(w.b*FR+.1).toFixed(1)}});
  return{words,text:words.map(w=>w.w).join(' '),...flow(all,{db:Float32Array.from(db)},pcm)}}
// Which of two similar words was said? Used for sound pairs such as vest and west.
export async function choose(pcm,options){const L=await logits(pcm),s=options.map(o=>{const A=align(L,encode(clean(o)));return A?A.total:-1e9}),m=Math.max(...s),e=s.map(x=>Math.exp((x-m)*.7)),t=e.reduce((a,b)=>a+b,0);return{p:e.map(x=>x/t),heard:wordsOf(greedy(L)).map(w=>w.w).join(' ')}}
