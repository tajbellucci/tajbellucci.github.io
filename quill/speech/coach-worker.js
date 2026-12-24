// The sound coach has its own worker, so its big model is in memory only while someone uses it.
import * as ort from './ort.js';import{judge,softmax}from'./coach.js';
/* HuBERT-base phoneme CTC, Apache 2.0 (facebook, Peacockery, ron-jo). Fixed version, checked after download. */
const URL_='https://huggingface.co/ron-jo/hubert-base-phoneme-en-onnx/resolve/f3bb2cd6e990ec859a9a2f7bb5e29d083893dd41/hubert_phoneme_int8.onnx',SIZE=121921968,SHA='87d0debefeef6ebbc2b5e5bcdafeeebf171714c424abe517c66cedac198eba06',KEY='https://quill.local/coach-1';
const here=f=>new URL(f,import.meta.url).href,say=m=>self.postMessage(m);
async function runtime(){let st=null,r=null;try{st=await caches.open('speech-v1');r=await st.match(here('runtime.bin'))}catch{}if(!r){r=await fetch(here('runtime.bin'));if(!r.ok)throw Error('runtime');try{await st?.put(here('runtime.bin'),r.clone())}catch{}}
  const b=await r.arrayBuffer(),h=new Uint8Array(b,0,2);return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(b)}
async function model(){let st=null,r=null;try{st=await caches.open('coach-v1');r=await st.match(KEY)}catch{}if(r){const b=await r.arrayBuffer();if(b.byteLength===SIZE)return b;await st.delete(KEY)}
  r=await fetch(URL_);if(!r.ok)throw Error('download');const out=new Uint8Array(SIZE),rd=r.body.getReader();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>SIZE)throw Error('size');out.set(value,n);n+=value.length;say({load:Math.min(.99,n/SIZE)})}
  if(n!==SIZE||[...new Uint8Array(await crypto.subtle.digest('SHA-256',out))].map(x=>x.toString(16).padStart(2,'0')).join('')!==SHA)throw Error('changed');
  try{await st.put(KEY,new Response(out))}catch{say({unsaved:true})}return out.buffer}
let sess=null;const boot=async()=>{const m=await model(),w=await runtime();ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};const s=await ort.InferenceSession.create(new Uint8Array(m),{executionProviders:['wasm']});say({load:1});return s};
let q=Promise.resolve();self.onmessage=({data:{id,pcm,seq}})=>{q=q.then(async()=>{try{const s=await(sess??=boot().catch(e=>{sess=null;throw e}));if(!pcm)return say({id,ok:true});
  let a=0,b=0;for(const x of pcm)a+=x;a/=pcm.length;for(const x of pcm)b+=(x-a)**2;b=Math.sqrt(b/pcm.length)+1e-7;const x=pcm.map(v=>(v-a)/b);pcm.fill(0);
  const o=(await s.run({input_values:new ort.Tensor('float32',x,[1,x.length])})).logits,[,T,V]=o.dims;if(T<seq.length*1.6)return say({id,ok:{short:true}});say({id,ok:{r:judge(softmax(o.data,T,V),T,V,seq)}})}catch(e){say({id,err:String(e?.message||e)})}})};
