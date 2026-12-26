/* Hears when someone speaks, and when they have finished. Runs on the device. No sound leaves it.
   Speech or silence: Silero VAD (MIT). Finished or only a pause: Smart Turn v3.2 by Daily (BSD 2-Clause). */
import * as ort from './ort.js';
const here=f=>new URL(f,import.meta.url).href,say=(m,t)=>self.postMessage(m,t||[]);
async function get(f,box){let c=null,r=null;try{c=await caches.open(box);r=await c.match(here(f))}catch{}if(!r){r=await fetch(here(f));if(!r.ok)throw Error('download '+r.status);const b=await r.blob();try{await c?.put(here(f),new Response(b))}catch{}r=new Response(b)}
  const a=await r.arrayBuffer(),h=new Uint8Array(a,0,2);return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(a)}
let V=null,T=null,st,ctx=new Float32Array(64);const SRT=()=>new ort.Tensor('int64',BigInt64Array.from([16000n]),[]),zero=()=>{st=new ort.Tensor('float32',new Float32Array(256),[2,1,128]);ctx=new Float32Array(64)};
async function boot(){ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=await get('runtime.bin','speech-v1');ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};const o={executionProviders:['wasm']};
  V=await ort.InferenceSession.create(await get('vad.bin','speech-turn-v1'),o);zero();say({ready:'vad'});
  T=await ort.InferenceSession.create(await get('turn.bin','speech-turn-v1'),o);const t=performance.now();await T.run({input_features:new ort.Tensor('float32',mel(new Float32Array(16000)),[1,80,800])});const a=performance.now();await T.run({input_features:new ort.Tensor('float32',mel(new Float32Array(16000)),[1,80,800])});say({ready:'turn',ms:Math.round(performance.now()-a)})}
async function vad(x){const i=new Float32Array(576);i.set(ctx);i.set(x,64);ctx=x.slice(448);const r=await V.run({input:new ort.Tensor('float32',i,[1,576]),state:st,sr:SRT()});st=r.stateN;return r.output.data[0]}
/* The same sound picture that Whisper uses: the last 8 seconds, 80 bands */
const LEN=128000,F=400,H=160,M=80,W=Float64Array.from({length:F},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/F)),K=F/2+1;
const BANK=(()=>{const f2=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27),m2=m=>m<15?m*200/3:1000*Math.exp((m-15)*Math.log(6.4)/27),p=Array.from({length:M+2},(_,i)=>m2(i*f2(8000)/(M+1)));return Array.from({length:M},(_,m)=>{const o=[];for(let k=0;k<K;k++){const f=k*16000/F,v=Math.max(0,Math.min((f-p[m])/(p[m+1]-p[m]),(p[m+2]-f)/(p[m+2]-p[m+1])));if(v>0)o.push([k,v*2/(p[m+2]-p[m])])}return o})})();
/* 400 = 16 x 25: a fast transform built from small ones */
const C25=new Float64Array(625),S25=new Float64Array(625);for(let a=0;a<25;a++)for(let b=0;b<25;b++){C25[a*25+b]=Math.cos(2*Math.PI*a*b/25);S25[a*25+b]=-Math.sin(2*Math.PI*a*b/25)}
const TC=new Float64Array(F),TS=new Float64Array(F);for(let i=0;i<F;i++){TC[i]=Math.cos(2*Math.PI*i/F);TS[i]=-Math.sin(2*Math.PI*i/F)}
const R1=new Float64Array(F),I1=new Float64Array(F),P=new Float64Array(K);
function power(x){for(let s=0;s<16;s++)for(let k=0;k<25;k++){let r=0,i=0;for(let n=0;n<25;n++){const v=x[s+16*n];r+=v*C25[k*25+n];i+=v*S25[k*25+n]}const t=s*k%F;R1[s*25+k]=r*TC[t]-i*TS[t];I1[s*25+k]=r*TS[t]+i*TC[t]}
  for(let k=0;k<K;k++){const a=k%25,b=(k-a)/25;let r=0,i=0;for(let s=0;s<16;s++){const t=(s*b%16)*25,c=TC[t],d=TS[t],u=R1[s*25+a],v=I1[s*25+a];r+=u*c-v*d;i+=u*d+v*c}P[k]=r*r+i*i}}
function mel(a){const x=new Float64Array(LEN+F);const n=Math.min(a.length,LEN),off=LEN-n;let m=0,v=0;for(let i=0;i<n;i++)m+=a[a.length-n+i];m/=LEN;for(let i=0;i<n;i++)v+=(a[a.length-n+i]-m)**2;v=(v+off*m*m)/LEN;const q=1/Math.sqrt(v+1e-7);for(let i=0;i<LEN;i++)x[200+i]=((i<off?0:a[a.length-LEN+i])-m)*q;for(let i=0;i<200;i++){x[199-i]=x[201+i];x[200+LEN+i]=x[200+LEN-2-i]}
  const o=new Float32Array(M*800),fr=new Float64Array(F);let top=-1e9,skip=Math.floor((off-F)/H)-2,flat=null;for(let t=0;t<800;t++){if(flat&&t<skip){for(let b=0;b<M;b++)o[b*800+t]=flat[b];continue}for(let i=0;i<F;i++)fr[i]=x[t*H+i]*W[i];power(fr);for(let b=0;b<M;b++){let e=0;for(const[k,w]of BANK[b])e+=w*P[k];const l=Math.log10(Math.max(e,1e-10));o[b*800+t]=l;if(l>top)top=l}if(t===3&&skip>5)flat=Array.from({length:M},(_,b)=>o[b*800+3])}
  for(let i=0;i<o.length;i++)o[i]=(Math.max(o[i],top-8)+4)/4;return o}
self.MEL=mel;let q=Promise.resolve(),up=null;
self.onmessage=({data:m})=>{q=q.then(async()=>{try{if(m.boot)return await(up??=boot());if(m.reset)return V&&zero();if(m.f)return V&&say({v:await vad(m.f)});if(m.turn){if(!T)return say({t:null,id:m.id});const a=performance.now(),r=await T.run({input_features:new ort.Tensor('float32',mel(m.turn),[1,80,800])});return say({t:r[T.outputNames[0]].data[0],id:m.id,ms:Math.round(performance.now()-a)})}}catch(e){if(m.boot)up=null;say({err:String(e?.message||e),id:m.id})}})};
