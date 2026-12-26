// Loads the speech model once, keeps a copy on the device, and answers scoring requests.
import * as ort from './ort.js';import * as E from './engine.js';
const here=f=>new URL(f,import.meta.url).href,SIZE={'model.bin':18951871,'runtime.bin':2961303},TOTAL=21913174;
/* Better listening: NVIDIA Parakeet TDT-CTC 110M (CC BY 4.0), int8 ONNX export by OpenVoiceOS. Pinned commit, checked after download. */
const BETTER={url:'https://huggingface.co/OpenVoiceOS-Model-Exports/nvidia-parakeet-tdt_ctc-110m-onnx/resolve/40cd0e28e787fc8a2635abf5258e0f886b5304a9/model.int8.onnx',size:131651549,sha:'e383a76f912fd687eeef4b7c2b4ffffe3f02dc4913d6bb8d5304e5d950806a84',key:'https://quill.local/better-1'};
let got=0,ready=null,useBetter=false,pace=0;/* pace: bytes per ms, so that a first download does not disturb a live talk */
const say=m=>self.postMessage(m);
async function unzip(f){
  let store=null,res=null;try{store=await caches.open('speech-v1');res=await store.match(here(f))}catch{}
  if(!res){res=await fetch(here(f));if(!res.ok)throw new Error('download '+res.status);const parts=[],r=res.body.getReader();for(;;){const{done,value}=await r.read();if(done)break;parts.push(value);got+=value.length;say({load:Math.min(.99,got/TOTAL)});if(pace)await new Promise(z=>setTimeout(z,value.length/pace))}const b=new Blob(parts);try{await store?.put(here(f),new Response(b))}catch{}res=new Response(b)}else{got+=SIZE[f];say({load:Math.min(.99,got/TOTAL)})}
  const buf=await res.arrayBuffer(),h=new Uint8Array(buf,0,2);
  return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(buf)}
async function better(){let st=null,r=null;try{st=await caches.open('speech-better-v1');r=await st.match(BETTER.key)}catch{}
  if(r){const b=await r.arrayBuffer();if(b.byteLength===BETTER.size)return new Uint8Array(b);await st.delete(BETTER.key)}
  r=await fetch(BETTER.url);if(!r.ok)throw new Error('download');const out=new Uint8Array(BETTER.size),rd=r.body.getReader();let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>BETTER.size)throw new Error('size');out.set(value,n);n+=value.length;say({load:Math.min(.99,n/BETTER.size)})}
  if(n!==BETTER.size||[...new Uint8Array(await crypto.subtle.digest('SHA-256',out))].map(x=>x.toString(16).padStart(2,'0')).join('')!==BETTER.sha)throw new Error('changed');
  try{await st.put(BETTER.key,new Response(out))}catch{}
  return out}
async function boot(){const[m,w,t]=await Promise.all([useBetter?better():unzip('model.bin'),unzip('runtime.bin'),fetch(here(useBetter?'tokens-better.json':'tokens.json')).then(r=>r.json())]);
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};await E.init(ort,m,t);say({load:1})}
let chain=Promise.resolve();
self.onmessage=({data:{id,fn,args}})=>{if(fn==='pace'){pace=args[0];return say({id,ok:true})}chain=chain.then(async()=>{try{
  if(fn==='setBetter'){if(useBetter!==!!args[0]){useBetter=!!args[0];ready=null;got=0}return say({id,ok:true})}
  if(fn==='getBetter'){await better();return say({id,ok:true})}
  await(ready??=boot().catch(e=>{ready=null;got=0;throw e}));if(fn==='boot')return say({id,ok:true});
  if(fn==='listen')args.push(p=>say({id,step:p}));say({id,ok:await E[fn](...args)})}catch(e){say({id,err:String(e?.message||e)})}})};
