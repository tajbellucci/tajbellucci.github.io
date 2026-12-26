// Loads the speech model once, keeps a copy on the device, and answers scoring requests.
import * as ort from './ort.js';import * as E from './engine.js';
const here=f=>new URL(f,import.meta.url).href,SIZE={'model.bin':18951871,'runtime.bin':2961303,'words-1.bin':194533},TOTAL=22107707;
/* The bigger listening engine: NVIDIA Parakeet TDT-CTC 110M (CC BY 4.0), made smaller by us and kept with Quill in 10 parts. Checked after download. */
const BIG={n:10,size:56905067,sha:'857f03b5dfab4345098887d79114ddb7d5c6abccb75bf45a2c124373033dc747',store:'speech-big-1'};
let got=0,ready=null,useBig=false,pace=0;/* pace: bytes per ms, so that a first download does not disturb a live talk */
const say=m=>self.postMessage(m);
async function unzip(f){
  let store=null,res=null;try{store=await caches.open('speech-v1');res=await store.match(here(f))}catch{}
  if(!res){res=await fetch(here(f));if(!res.ok)throw new Error('download '+res.status);const parts=[],r=res.body.getReader();for(;;){const{done,value}=await r.read();if(done)break;parts.push(value);got+=value.length;if(!useBig)say({load:Math.min(.99,got/TOTAL)});if(pace)await new Promise(z=>setTimeout(z,value.length/pace))}const b=new Blob(parts);try{await store?.put(here(f),new Response(b))}catch{}res=new Response(b)}else{got+=SIZE[f];say({load:Math.min(.99,got/TOTAL)})}
  const buf=await res.arrayBuffer(),h=new Uint8Array(buf,0,2);
  return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(buf)}
/* Parts already here are not fetched again, so a broken download goes on where it stopped */
async function parts(){let st=null;try{st=await caches.open(BIG.store)}catch{}const out=new Uint8Array(BIG.size);let at=0,fresh=false;
  for(let i=0;i<BIG.n;i++){const u=here(`b1-${i}.bin`);let r=null;try{r=await st?.match(u)}catch{}if(!r){r=await fetch(u);if(!r.ok||/html/.test(r.headers.get('content-type')||''))throw new Error('download '+r.status);fresh=true;const ps=[],rd=r.body.getReader();for(;;){const{done,value}=await rd.read();if(done)break;ps.push(value);if(useBig)say({load:Math.min(.99,(at+ps.reduce((a,x)=>a+x.length,0))/BIG.size)});if(pace)await new Promise(z=>setTimeout(z,value.length/pace))}const b=new Blob(ps);try{await st?.put(u,new Response(b))}catch{}r=new Response(b)}
    const b=new Uint8Array(await r.arrayBuffer());if(at+b.length>BIG.size){await caches.delete(BIG.store);throw new Error('size')}out.set(b,at);at+=b.length}
  if(at!==BIG.size||fresh&&[...new Uint8Array(await crypto.subtle.digest('SHA-256',out))].map(x=>x.toString(16).padStart(2,'0')).join('')!==BIG.sha){await caches.delete(BIG.store);throw new Error('changed')}return out}
/* Weights are stored in 4 bits each. This puts them back. */
async function big(){const raw=new Uint8Array(await new Response(new Blob([await parts()]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=new DataView(raw.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+n))),G=h.g,full=new Uint8Array(h.size);
  let p=4+n;const rest=raw.subarray(p,p+h.keep);p+=h.keep;
  for(const[o,r,c]of h.t){const k=r*c/G,sc=raw.subarray(p,p+k);p+=k;const q=raw.subarray(p,p+r*c/2);p+=r*c/2;let i=0;for(let x=0;x<c;x++)for(let y=0;y<r;y++,i++){const b=q[i>>1],v=((i&1?b&15:b>>4)-8)*sc[(i/G)|0]+4>>3;full[o+y*c+x]=v<-128?128:v>127?127:v&255}}
  let a=0,k=0;for(const[o,r,c]of[...h.t].sort((x,y)=>x[0]-y[0])){full.set(rest.subarray(k,k+o-a),a);k+=o-a;a=o+r*c}full.set(rest.subarray(k),a);return full}
async function boot(){const list=unzip('words-1.bin').then(b=>new TextDecoder().decode(b).split('\n'),()=>null);
  const[m,w,t]=await Promise.all([useBig?big():unzip('model.bin'),unzip('runtime.bin'),fetch(here(useBig?'tokens-better.json':'tokens.json')).then(r=>r.json())]);
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};E.words(await list);E.kind(useBig?'better':'small');if(useBig)say({opening:1});await E.init(ort,m,t);say({load:1})}
let chain=Promise.resolve();
self.onmessage=({data:{id,fn,args}})=>{if(fn==='pace'){pace=args[0];return say({id,ok:true})}if(fn==='getBig'){parts().then(()=>say({id,ok:true}),e=>say({id,err:String(e?.message||e)}));return}chain=chain.then(async()=>{try{
  if(fn==='setBig'){if(useBig!==!!args[0]){useBig=!!args[0];ready=null;got=0}return say({id,ok:true})}
  await(ready??=boot().catch(e=>{ready=null;got=0;throw e}));if(fn==='boot')return say({id,ok:true});
  if(fn==='listen')args.push(p=>say({id,step:p}));say({id,ok:await E[fn](...args)})}catch(e){say({id,err:String(e?.message||e)})}})};
