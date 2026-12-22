/* Grammar engine. Runs on this device. Text never leaves the browser. Model: CoEdIT small (Apache 2.0), fixed version. */
import{pipeline,env}from'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1';
env.allowLocalModels=false;let gen=null,q=Promise.resolve();
const load=()=>gen||=(()=>{const f={};return pipeline('text2text-generation','vikasghodke/quietchip-grammar-coedit-small-onnx',{revision:'2e436045fbe8c8b7d429a0ff2fe5edcae992e208',dtype:'q8',device:'wasm',progress_callback:p=>{if(p.total>1e6){f[p.file]=[p.loaded,p.total];const v=Object.values(f);postMessage({pct:Math.min(99,Math.round(v.reduce((a,x)=>a+x[0],0)/Math.max(94e6,v.reduce((a,x)=>a+x[1],0))*100))})}}})})();
onmessage=({data:{id,s}})=>{q=q.then(async()=>{try{const g=await load();if(s==null)return postMessage({id,out:true});const o=await g('Fix the grammar: '+s,{max_new_tokens:110,num_beams:1});postMessage({id,out:o[0].generated_text})}catch(e){gen=null;postMessage({id,err:String(e?.message||e)})}})};
