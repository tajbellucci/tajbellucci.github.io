// Loads the speech model once, keeps a copy on the device, and answers scoring requests.
import * as ort from './ort.js';import * as E from './engine.js';
const here=f=>new URL(f,import.meta.url).href,SIZE={'model.bin':18951871,'runtime.bin':2961303},TOTAL=21913174;
let got=0,ready=null;const say=m=>self.postMessage(m);
async function unzip(f){
  let store=null,res=null;try{store=await caches.open('speech-v1');res=await store.match(here(f))}catch{}
  if(!res){res=await fetch(here(f));if(!res.ok)throw new Error('download '+res.status);const parts=[],r=res.body.getReader();for(;;){const{done,value}=await r.read();if(done)break;parts.push(value);got+=value.length;say({load:Math.min(.99,got/TOTAL)})}const b=new Blob(parts);try{await store?.put(here(f),new Response(b))}catch{}res=new Response(b)}else{got+=SIZE[f];say({load:Math.min(.99,got/TOTAL)})}
  const buf=await res.arrayBuffer(),h=new Uint8Array(buf,0,2);
  return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(buf)}
async function boot(){const[m,w,t]=await Promise.all([unzip('model.bin'),unzip('runtime.bin'),fetch(here('tokens.json')).then(r=>r.json())]);
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};await E.init(ort,m,t);say({load:1})}
let chain=Promise.resolve();
self.onmessage=({data:{id,fn,args}})=>{chain=chain.then(async()=>{try{await(ready??=boot().catch(e=>{ready=null;got=0;throw e}));if(fn==='boot')return say({id,ok:true});
  if(fn==='listen')args.push(p=>say({id,step:p}));say({id,ok:await E[fn](...args)})}catch(e){say({id,err:String(e?.message||e)})}})};
