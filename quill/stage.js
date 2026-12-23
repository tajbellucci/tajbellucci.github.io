/* The team at work on the main screens. Each friend stands where their skill is, walks in, talks, and moves in their own way. */
const COLW={quill:'aqua',olive:'pink',rafi:'sun',bela:'aqua',tomo:'blue',miko:'coral'};
/* Who does which job, on the course, the crash course and the tiles */
const whoFor=t=>/mock|speak/i.test(t)?'olive':/listen|official test/i.test(t)?'bela':/read|mistake|fix|mark a/i.test(t)?'rafi':/essay|writ|paraphrase|task/i.test(t)?'tomo':/word/i.test(t)?'miko':'quill';
const oneOf=a=>a[Math.floor(Math.random()*a.length)];
const HOST={
 speak:{w:()=>'olive',hi:()=>{const t=[...list('talks'),...list('mocks')].filter(x=>x.clear).sort((a,b)=>b.at.localeCompare(a.at))[0];return t?`Welcome back. Last time, ${t.clear}% of your words were clear. Shall we beat it?`:'Hello, I am Olive. I ask, you answer. Ready?'},tips:['Answer first. Then say why. Then give an example.','Fluent means smooth. It does not mean fast.','Keep your accent. I only need clear words.','A small mistake? Fix it and keep going.','Please do not learn answers by heart. Talk to me like a friend.']},
 write:{w:()=>'tomo',hi:()=>list('essays').length?'Good to see you. Slow and steady. Which question today?':'I am Tomo. Slow is fine. First we plan, then we write.',tips:['One paragraph, one main idea.','After each idea, ask yourself: so what?','Short and correct beats long and wrong.','Read the question twice. I always do.','Give your answer in the introduction. Do not hide it.']},
 log:{w:()=>'rafi',hi:()=>{const n=openM().length;return n?`I found ${n} ${n===1?'clue':'clues'}. Let us solve the first one.`:'No open cases. Do some practice, and I will look for clues.'},tips:['The same mistake twice? Now we know where to look.','Get it right three times in a row. Then the case is closed.','A mistake is a clue. It shows you what to learn next.']},
 test:{w:()=>skill==='Listening'?'bela':'rafi',hi:()=>skill==='Listening'?'I am Bela. Finished a listening test? Let us check it together.':'I am Rafi. Finished a reading test? Let us look at the clues.',tips:{bela:['Check your plurals. One small “s” can cost a mark.','You will often hear the same idea in different words.','Missed one? Let it go, and listen for the next.'],rafi:['The same word in the text can be a trap. Look for the same meaning.','Not Given means that the text does not say.','Do not read every word. Find the right place, then read slowly.']}},
 practise:{w:()=>'bela',hi:()=>'The real tests are here. Do one, then bring me your answers.',tips:['Quiet room, full time, no stops. Make it feel real.','After the test, we look at every mistake.']},
 me:{w:()=>'miko',hi:()=>{const b=BADGE.find(x=>!x[3]());return b?`Your next badge: ${b[0]}. ${b[1]}.`:'You have every badge! Amazing!'},tips:['Use a new word only when you are sure of it.','A little every day is better than a lot on Sunday.','Learn words in groups: “heavy rain”, “make a decision”.']}};
const HI={quill:'I am Quill. I keep your plan and your mistakes in one place.',olive:'I am Olive. I ask the speaking questions, and I listen to every word.',rafi:'I am Rafi. I look for clues in reading texts, and in your mistakes.',bela:'I am Bela. With these ears, listening is my thing.',tomo:'I am Tomo. We build essays one calm step at a time.',miko:'I am Miko. Words! Words! I love words!'};
/* One small show: a move that only this friend makes */
const actOf=el=>(el?.getAttribute('class').match(/\ba-(\w+)/)||[])[1];
const setAct=(svg,a)=>{const c=svg.getAttribute('class');svg.setAttribute('class',/\ba-\w+/.test(c)?c.replace(/\ba-\w+/,'a-'+a):c+' a-'+a)};
function show1(svg,ms=1900){if(!svg||still)return;setAct(svg,'fun');setTimeout(()=>svg.isConnected&&actOf(svg)==='fun'&&setAct(svg,'idle'),ms)}
function hostSay(el,t){el.querySelector('.hsay').textContent=t;const b=el.querySelector('.hbub');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
let stageV='',hostT=0;
/* Put the host on a screen. It walks in when the screen opens, and stays still when the page only updates. */
function putHost(v,fresh){const h=HOST[v],box=$('v-'+v);if(!h||!box)return;const w=h.w(),sec=box.querySelector('.view>section');if(!sec)return;let el=box.querySelector('.host');
  if(v==='me'){const bs=$('badges')?.parentElement;if(!bs)return;if(!el){el=mkHost(w);$('badges').before(el)}}
  else if(!el){el=mkHost(w);const a=sec.querySelector('h1');a.after(el)}
  if(el.dataset.w!==w){el.dataset.w=w;el.querySelector('.hguy').innerHTML=pal(w);el.querySelector('.hbub>b').textContent=TEAM[w].n;el.setAttribute('aria-label',TEAM[w].n+'. Tap for a tip');fresh=true}
  if(!fresh){if(!el.dataset.tip&&el.querySelector('.hsay').textContent!==h.hi())hostSay(el,h.hi());return}
  el.dataset.tip='';hostSay(el,h.hi());clearTimeout(hostT);const s=el.querySelector('.rig');if(still)return;
  el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter');setAct(s,'walk');hostT=setTimeout(()=>{if(!s.isConnected)return;setAct(s,'talk');hostT=setTimeout(()=>{if(s.isConnected&&actOf(s)==='talk')setAct(s,'idle')},Math.min(3600,700+h.hi().length*45))},850);
  el.onclick=()=>{clearTimeout(hostT);const t=Array.isArray(h.tips)?h.tips:h.tips[el.dataset.w],i=el.dataset.tip===''?Math.floor(Math.random()*t.length):(+el.dataset.tip+1)%t.length;el.dataset.tip=i;hostSay(el,t[i]);const z=el.querySelector('.rig');show1(z);blip('tap')}}
function mkHost(w){const b=document.createElement('button');b.type='button';b.className='host';b.dataset.w=w;b.setAttribute('aria-label',TEAM[w].n+'. Tap for a tip');b.innerHTML=`<span class="hguy">${pal(w)}</span><span class="hbub"><b>${TEAM[w].n}</b><span class="hsay"></span></span>`;return b}
/* Everything else on the page: cards, blocks, tiles and the course */
const tileWho={mock:'olive',p1:'quill',p2:'miko',p3:'tomo',short:'rafi',quick:'olive',read:'bela',duel:'miko'};
function dress(){const add=(el,w,c='tguy',act='idle',mood='happy')=>{if(el&&!el.querySelector('.'+c)){const s=document.createElement('span');s.className=c;s.setAttribute('aria-hidden','true');s.innerHTML=pal(w,mood,act);el.append(s)}};
  document.querySelectorAll('#modes .tile').forEach(t=>add(t,tileWho[t.dataset.m]));document.querySelectorAll('#v-today a.tile').forEach(t=>add(t,{'#write':'tomo','#test':'rafi','#practise':'bela'}[t.getAttribute('href')]));
  add($('mixGo'),'quill');add($('matchGo'),'miko');add($('freshGo'),'bela');
  const sp=document.querySelector('#spk1 .nextT');add(sp,'olive','cguy');add(document.querySelector('#crash>.box'),'quill','cguy');
  const nx=document.querySelector('#crash .cMain>.nextT');if(nx)add(nx,/complete/.test(nx.textContent)?'quill':whoFor(nx.querySelector('h2').textContent),'cguy',/complete/.test(nx.textContent)?'yay':'idle',/complete/.test(nx.textContent)?'yay':'happy');
  document.querySelectorAll('#blocks .block').forEach(b=>{const i=b.querySelector('.ic');if(!i||i.classList.contains('bguy'))return;const w=whoFor(b.querySelector('b').textContent),ok=b.classList.contains('ok');i.classList.add('bguy',COLW[w]);i.innerHTML=pal(w,ok?'yay':'happy')});
  document.querySelectorAll('.stp button').forEach(b=>{if(b.querySelector('.rig')||b.closest('.ok'))return;b.innerHTML=pal(whoFor(b.closest('.stp').querySelector('b').textContent));b.closest('.stp').className='stp '+COLW[whoFor(b.closest('.stp').querySelector('b').textContent)]});
  document.querySelectorAll('.rig:not([data-o])').forEach(r=>{r.dataset.o=1;eyes?.observe(r)})}
/* Friends that nobody can see do not move, so the phone battery is safe */
const eyes=window.IntersectionObserver&&new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'60px'});
function stage(){const h=location.hash.slice(1),v=VIEWS.includes(h)?h:'today',fresh=v!==stageV;stageV=v;putHost(v,fresh);dress()}
/* Now and then one friend on the screen does something funny. Never while you speak or do a lesson. */
setInterval(()=>{if(still||document.hidden||R||!$('play').hidden)return;const a=[...document.querySelectorAll(`#v-${stageV} .rig.a-idle:not(.off)`)].filter(x=>x.offsetParent!==null||x.getClientRects().length);if(a.length)show1(oneOf(a))},4200);
/* The team on the Learn screen: tap one, and it says hello */
document.addEventListener('click',e=>{const b=e.target.closest('#teamB [data-w]:not(svg)');if(!b)return;show1(b.querySelector('.rig'));blip('tap');const s=$('teamSay');s.textContent='';void s.offsetWidth;s.textContent=HI[b.dataset.w];s.hidden=false;s.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})});
/* A win: the whole team runs across the screen */
let par=0;function parade(){if(still||par||!$('play').hidden)return;par=1;const d=document.createElement('div');d.className='parade';d.setAttribute('aria-hidden','true');d.innerHTML=['quill','olive','rafi','bela','tomo','miko'].map((w,i)=>`<span style="animation-delay:${i*.09}s">${pal(w,'yay','walk')}</span>`).join('');document.body.append(d);setTimeout(()=>{d.remove();par=0},5200)}
const conf0=confetti;confetti=()=>{conf0();parade()};
