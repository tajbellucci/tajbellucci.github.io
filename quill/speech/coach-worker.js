// The sound coach has its own worker, so its big model is in memory only while someone uses it.
import * as ort from './ort.js';import{judge,softmax}from'./coach.js';
/* HuBERT-base phoneme CTC, Apache 2.0 (facebook, Peacockery, ron-jo). Fixed version, checked after download. */
const URL_='https://huggingface.co/ron-jo/hubert-base-phoneme-en-onnx/resolve/f3bb2cd6e990ec859a9a2f7bb5e29d083893dd41/hubert_phoneme_int8.onnx',SIZE=121921968,SHA='87d0debefeef6ebbc2b5e5bcdafeeebf171714c424abe517c66cedac198eba06',KEY='https://quill.local/coach-1';
const here=f=>new URL(f,import.meta.url).href,say=m=>self.postMessage(m);
async function runtime(){let st=null,r=null;try{st=await caches.open('speech-v1');r=await st.match(here('runtime.bin'))}catch{}if(!r){r=await fetch(here('runtime.bin'));if(!r.ok)throw Error('runtime');try{await st?.put(here('runtime.bin'),r.clone())}catch{}}
  const b=await r.arrayBuffer(),h=new Uint8Array(b,0,2);return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):new Uint8Array(b)}
/* The model is saved in small parts. If the internet stops, only the part in progress is lost, and the next try goes on from there. */
const PART=2097152,NP=Math.ceil(SIZE/PART),pk=i=>`https://quill.local/coach-part-${i}`,plen=i=>Math.min(PART,SIZE-i*PART),DONE='https://quill.local/coach-done',wait=t=>new Promise(r=>setTimeout(r,t));
const store=()=>caches.open('coach-v1');
async function piece(i,on){const c=new AbortController();let t;const alive=()=>{clearTimeout(t);t=setTimeout(()=>c.abort(),40000)};alive();try{const a=i*PART,r=await fetch(URL_,{headers:{Range:`bytes=${a}-${a+plen(i)-1}`},signal:c.signal});if(r.status!==206){c.abort();throw Error('download')}const out=new Uint8Array(plen(i)),rd=r.body.getReader();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>out.length)throw Error('size');out.set(value,n);n+=value.length;alive();on(n)}if(n!==out.length)throw Error('size');return out}finally{clearTimeout(t)}}
async function join(st){const out=new Uint8Array(SIZE);for(let i=0;i<NP;i++){const r=await st.match(pk(i));if(!r)return null;const b=new Uint8Array(await r.arrayBuffer());if(b.length!==plen(i)){await st.delete(pk(i));return null}out.set(b,i*PART)}return out}
async function download(){const st=await store();if(await st.match(KEY)||await st.match(DONE))return;
  const have=new Set((await st.keys()).map(r=>+(r.url.match(/coach-part-(\d+)$/)||[])[1]).filter(x=>x>=0)),todo=[];let got=0,bad=0,err=null;const now={};for(let i=0;i<NP;i++)have.has(i)?got+=plen(i):todo.push(i);
  const tell=()=>say({load:Math.min(.99,(got+Object.values(now).reduce((a,b)=>a+b,0))/SIZE)});tell();
  const line=async()=>{while(todo.length&&!err){const i=todo.shift();try{const b=await piece(i,n=>{now[i]=n;tell()});try{await st.put(pk(i),new Response(b))}catch{err=Error('space');return}delete now[i];got+=b.length;bad=0;tell()}catch(e){delete now[i];todo.unshift(i);if(++bad>12){err=Error('download');return}await wait(Math.min(15000,1000*bad))}}};
  await Promise.all([line(),line()]);if(err)throw err;
  const all=await join(st);if(!all)throw Error('download');if([...new Uint8Array(await crypto.subtle.digest('SHA-256',all))].map(x=>x.toString(16).padStart(2,'0')).join('')!==SHA){await caches.delete('coach-v1');throw Error('changed')}
  await st.put(DONE,new Response('1'))}
async function model(){await download();const st=await store(),r=await st.match(KEY);if(r){const b=await r.arrayBuffer();if(b.byteLength===SIZE)return b;await st.delete(KEY);throw Error('changed')}const a=await join(st);if(!a){await st.delete(DONE);throw Error('changed')}return a.buffer}
let sess=null;const boot=async()=>{const m=await model(),w=await runtime();ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here('ort-glue.js')};const s=await ort.InferenceSession.create(new Uint8Array(m),{executionProviders:['wasm']});say({load:1});return s};
let q=Promise.resolve();self.onmessage=({data:{id,pcm,seq,get}})=>{q=q.then(async()=>{try{if(get){await download();await runtime();return say({id,ok:true})}const s=await(sess??=boot().catch(e=>{sess=null;throw e}));if(!pcm)return say({id,ok:true});
  let a=0,b=0;for(const x of pcm)a+=x;a/=pcm.length;for(const x of pcm)b+=(x-a)**2;b=Math.sqrt(b/pcm.length)+1e-7;const x=pcm.map(v=>(v-a)/b);pcm.fill(0);
  const o=(await s.run({input_values:new ort.Tensor('float32',x,[1,x.length])})).logits,[,T,V]=o.dims;if(T<seq.length*1.6)return say({id,ok:{short:true}});say({id,ok:{r:judge(softmax(o.data,T,V),T,V,seq)}})}catch(e){say({id,err:String(e?.message||e)})}})};
