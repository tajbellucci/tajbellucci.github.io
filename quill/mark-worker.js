/* Grammar engine. Runs on this device. Text never leaves the browser. Model: CoEdIT small (Apache 2.0), fixed version.
   Copy 1 is on Quill's own site, in parts. If it cannot be reached, the same fixed version comes from Hugging Face,
   first from the author, then from Vertical Guild's copy. */
const REPO='vikasghodke/quietchip-grammar-coedit-small-onnx',REV='2e436045fbe8c8b7d429a0ff2fe5edcae992e208',CDN='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1',here=f=>new URL('gram/'+f,self.location.href).href;
const SPARE='verticalguild/quietchip-grammar-coedit-small-onnx';
const PARTS={'onnx/encoder_model_quantized.onnx':['encoder_model',2,35612462],'onnx/decoder_model_merged_quantized.onnx':['decoder_model_merged',3,59041810]},far=self.fetch.bind(self);
async function own(f){const p=PARTS[f];if(!p){const r=await far(here('m/'+f));if(!r.ok||!/json/.test(r.headers.get('content-type')||''))throw Error('own copy');return r}
  let n=0,cur=null;const next=async()=>{const r=await far(here(`m/${p[0]}-${n}.bin`));if(!r.ok||/html/.test(r.headers.get('content-type')||''))throw Error('own copy');n++;return r.body.getReader()};cur=await next();let sum=0;
  return new Response(new ReadableStream({async pull(c){for(;;){const{done,value}=await cur.read();if(!done){sum+=value.length;return c.enqueue(value)}if(n>=p[1]){if(sum!==p[2])return c.error(Error('own copy size'));return c.close()}cur=await next()}}}),{headers:{'content-length':String(p[2]),'content-type':'application/octet-stream'}})}
let useOwn=true;self.fetch=async(u,o)=>{const s=String(u?.url||u),i=s.indexOf(REPO+'/resolve/');if(useOwn&&i>0){const f=decodeURIComponent(s.split(REV+'/')[1]||'').split('?')[0];if(f in PARTS||/^[\w]+\.json$/.test(f))try{return await own(f)}catch{}}if(i<0)return far(u,o);try{const r=await far(u,o);if(r.ok)return r}catch{}return far(s.replace(REPO,SPARE),o)};
const kept=async()=>{try{return(await(await caches.open('lib-v1')).keys()).some(r=>/ort-wasm.*\.wasm/.test(r.url))}catch{return false}};
const lib=async()=>{const mine=async()=>{const m=await import(here('lib/transformers.min.js'));const r=await far(here('lib/ort-wasm-simd-threaded.jsep.mjs'),{method:'HEAD'}).catch(()=>({ok:true}));if(!r.ok)throw Error('own copy');m.env.backends.onnx.wasm.wasmPaths=here('lib/');return m};
  if(await kept())return import(CDN).catch(mine);return mine().catch(()=>import(CDN))};
let gen=null,q=Promise.resolve();
const make=async()=>{const{pipeline,env}=await lib();env.allowLocalModels=false;const f={},go=()=>pipeline('text2text-generation',REPO,{revision:REV,dtype:'q8',device:'wasm',progress_callback:p=>{if(p.total>1e6){f[p.file]=[p.loaded,p.total];const v=Object.values(f);postMessage({pct:Math.min(99,Math.round(v.reduce((a,x)=>a+x[0],0)/Math.max(94e6,v.reduce((a,x)=>a+x[1],0))*100))})}}});
  try{return await go()}catch(e){if(!useOwn)throw e;useOwn=false;return go()}};
const load=()=>gen||=make();
onmessage=({data:{id,s}})=>{q=q.then(async()=>{try{const g=await load();if(s==null)return postMessage({id,out:true});const o=await g('Fix the grammar: '+s,{max_new_tokens:110,num_beams:1});postMessage({id,out:o[0].generated_text})}catch(e){gen=null;postMessage({id,err:String(e?.message||e)})}})};
