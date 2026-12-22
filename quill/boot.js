/* Screens, first load, and where this person's work is saved. */
const TABS={today:'Course',speak:'Speak',learn:'Learn',log:'Mistakes',me:'Me'},VIEWS=['today','speak','learn','log','me','write','test','practise','coach'],UP={write:'today',test:'today',practise:'today',coach:''};
$('tabs').innerHTML=Object.entries(TABS).map(([k,n])=>`<a href="#${k}" data-v="${k}">${ic(k==='log'?'practise':k)}${n}</a>`).join('');
function show(){const h=location.hash.slice(1),v=VIEWS.includes(h)?h:'today';if(v!=='speak'){R?.stop();dropVoice()};for(const x of VIEWS)$('v-'+x).hidden=x!==v;const t=UP[v]??v;document.querySelectorAll('nav a').forEach(a=>a.dataset.v===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',show);$('toCoach').onclick=()=>location.hash='coach';
let raf=0;const dirty=new Set();function draw(){raf=0;const c=k=>dirty.has(k);if(c('days')||c('profile')||c('lessons'))drawPath();drawToday();drawTop();if(c('profile')||c('days')||c('talks')||c('mocks')||c('essays')||c('tests')||c('mistakes'))drawMe();if(c('profile')){drawSet();$('coachQ').innerHTML=quill('happy')}if(c('mistakes'))drawLog();drawRem();tellSW();if(c('tests'))drawScores();if(c('essays'))drawEssays();if(c('talks')||c('mocks'))drawTalks();dirty.clear()}
LISTEN.push(c=>{dirty.add(c);raf||=setTimeout(draw,30)});
document.querySelectorAll('[data-keep]').forEach(e=>{e.value=ls.get('f:'+e.id,'');e.addEventListener('input',()=>ls.set('f:'+e.id,e.value))});if(!$('wqText').value)$('wqText').value=QS[$('wq').value]?.[1]||'';
show();drawStage();words();drawP();drawSkill();COLS.forEach(c=>dirty.add(c));draw();tick();setInterval(tick,1000);let td=iso();setInterval(()=>{if(iso()!==td){td=iso();changed('days')}},30000);
const use=async n=>{try{return await window.claude?.use(n)??null}catch{return null}};
function begin(){ready=true;say('');if(!P().name)welcome()}
(async()=>{const late=setTimeout(()=>{if(!ready)say('Your saved work is slow to load. Please wait a moment.')},9000),stop=()=>clearTimeout(late);
  db=await use('db');const user=db?await use('user'):null,own=user?await user.isOwner().catch(()=>null):null,id=user&&!own?await user.id().catch(()=>null):null;
  if(!db||(!own&&!id)){stop();goLocal();navigator.storage?.persist?.().catch(()=>{});if(!P().name)welcome();return}
  base=own?'app/main':`data/users/${id}/lists`;let left=COLS.length;
  for(const c of COLS){let first=true;db.collection(`${base}/${c}`).onSnapshot(s=>{if(local)return;const o=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));for(const k in next)if(k.startsWith(c+'/'))o[k.slice(c.length+1)]=next[k];D[c]=o;changed(c);if(first&&!s.metadata.fromCache){first=false;if(!--left){stop();begin()}}},()=>{stop();say('Your saved work could not load. Close the page and open it again.')})}})();
(async()=>{sample=await use('sample')||window.quillDirect?.()||null;if(sample){lim=await sample.limits().catch(()=>({}));$('cWebL').hidden=!lim.webSearch}})();
(async()=>{tts=await use('tts')})();

/* Move progress between the Claude version and the installed app. */
$('mvCopy').onclick=async()=>{const t='QUILL1'+JSON.stringify(Object.fromEntries(COLS.map(c=>[c,D[c]])));try{await navigator.clipboard.writeText(t);toast('Copied. Paste it in the other version.')}catch{$('mvIn').value=t;$('mvIn').select();toast('Copy the text in the box')}};
$('mvForm').onsubmit=async e=>{e.preventDefault();const t=$('mvIn').value.trim();let o;try{if(!t.startsWith('QUILL1'))throw 0;o=JSON.parse(t.slice(6))}catch{return toast('That is not a Quill progress code')}let n=0;for(const c of COLS)for(const[id,d]of Object.entries(o[c]||{})){if(!/^[\w:.@+~-]{1,120}$/.test(id)||!d||typeof d!=='object')continue;const old=D[c][id];if(c==='days'&&old&&(old.xp||0)>=(d.xp||0))continue;if(!await put(c,id,d))return;n++}$('mvIn').value='';toast(n+' items moved')};
