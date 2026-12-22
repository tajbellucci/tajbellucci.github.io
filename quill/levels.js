/* Three levels, so a complete beginner and an advanced learner both start in the right place. Lessons are our own. */
const LV={1:['Just starting','I know a little English'],2:['In the middle','I can talk and write, with mistakes'],3:['Advanced','I use English easily and want a high band']};
const U1=[
{id:'abc',lv:1,name:'First steps',sub:'What IELTS is, in easy words',col:'sun',items:[
c('What is IELTS?','A test of English',['A school in London','A kind of visa'],'Many universities and countries ask for it.'),
c('How many parts are in the test?','Four',['Two','Ten'],'Listening, Reading, Writing and Speaking.'),
c('What is a band?','Your score, from 0 to 9',['A music group in the test','The number of questions'],'9 is the highest band.'),
c('In the Speaking test, you talk to','a person',['a robot','a wall'],'You talk with an examiner for 11 to 14 minutes.'),
c('Which part comes with sound?','Listening',['Reading','Writing'],'You hear people talk, and you answer questions.'),
c('“Choose the correct answer.” What do you do?','Pick one answer',['Write a story','Read aloud'],'“Choose” means pick.'),
c('“Write no more than two words.” Which is right?','blue car',['a big blue car','the car is blue'],'Count the words. Two or fewer.'),
c('“Fill in the gap.” What is a gap?','An empty space',['A long word','A picture'],'You write the missing word there.'),
c('You do not know an answer. What is best?','Guess',['Leave it empty','Stop the test'],'You lose nothing when you guess.'),
c('Which word means “the same idea”?','similar',['different','opposite'],'You will see “similar” in many questions.'),
c('What is an essay?','A text with your ideas in paragraphs',['A list of words','A photo'],'In the test, you write one about a topic.'),
c('What should you do every day?','Practise a little',['Study for ten hours','Wait for the test'],'Small daily practice helps the most.')]},
{id:'one',lv:1,name:'Easy sentences',sub:'Build them right from the start',col:'aqua',items:[
c('I ___ a student.','am',['is','are'],'I am. You are. He is.'),
c('My brother ___ in a bank.','works',['work','working'],'He, she and it need an -s.'),
c('They ___ like coffee.','do not',['does not','is not'],'I, you, we, they: do not. He, she, it: does not.'),
c('Yesterday, I ___ to the market.','went',['go','going'],'“Yesterday” is past. Go becomes went.'),
c('There ___ two books on the table.','are',['is','am'],'Two books is plural, so use “are”.'),
c('She has ___ apple.','an',['a','two'],'Use “an” before a, e, i, o, u sounds.'),
b('Say where you live','I live in a big city','Person first, then the action, then the place.','am the'),
b('Say what you like','I like reading books at home','After “like”, use the -ing form.','to is'),
b('Ask a question','Where do you live','Question word, do, you, action.','are is'),
f('He go to school by bus.','go','goes','He goes. She goes. It goes.'),
f('I have three brother.','brother','brothers','More than one needs an -s.'),
f('She are my sister.','are','is','She is.')]},
{id:'talk',lv:1,name:'Useful words',sub:'Hear them, know them, use them',col:'coral',items:[
c('“Big” is the same as','large',['small','late'],'The test often changes easy words like this.'),
c('“Begin” is the same as','start',['finish','wait'],'“The film begins at six” means it starts at six.'),
c('The opposite of “cheap” is','expensive',['free','old'],'Expensive things cost a lot of money.'),
c('A “crowded” street has','many people',['no lights','many trees'],'Crowded means full of people.'),
c('“I am fond of music” means','I like music',['I play music','I hate music'],'Be fond of means like.'),
c('You work and get money. The money is your','salary',['ticket','holiday'],'A salary is money for a job.'),
h('The bus leaves at half past seven.','When does the bus leave?','7:30',['7:00','8:30'],'Half past seven is 7:30.'),
h('My phone number ends in one five.','What did you hear?','15',['50','5'],'One five is 15.'),
h('I wanted tea, but they only had juice.','What did they have?','juice',['tea','water'],'“But” tells you that something changes.'),
d('I like my job','Write each word that you hear.'),
d('She lives near the station','Listen for the -s in lives.'),
c('Someone asks, “Do you like your town?” Which answer is best?','Yes, because it is quiet and the people are kind.',['Yes.','Town is good like.'],'Give an answer and a reason.')]}];
const U3=[
{id:'fine',lv:3,name:'Fine print',sub:'Hard reading, small differences',col:'blue',items:[
NG('The drug is thought to slow the disease, though its makers concede that the evidence is slim.','The makers admit there is little proof that the drug works.','Yes','Concede means admit. Slim evidence is little proof.'),
NG('Far from replacing teachers, the software has made their judgement more valuable.','The software has reduced the need for teachers’ judgement.','No','“Far from” reverses the idea. Judgement matters more now.'),
NG('Critics dismissed the novel on publication, and it was decades before scholars reconsidered it.','Scholars now regard the novel as the author’s best.','Not Given','They reconsidered it. We are not told how they rank it.'),
NG('Hardly any of the coastal villages were spared by the storm.','Most of the coastal villages were damaged.','Yes','Hardly any were spared, so most were hit.'),
NG('The policy was introduced ostensibly to save water.','The writer fully accepts the official reason for the policy.','No','“Ostensibly” shows that the writer doubts the stated reason.'),
NG('Migration peaked in the 1920s and has not since reached such levels.','Migration has fallen every year since the 1920s.','Not Given','It has stayed below the peak. It may still have gone up and down.'),
c('“The findings lend weight to the theory.” The findings','support the theory',['prove the theory','complicate the theory'],'Lend weight means support. It is weaker than prove.'),
c('“The scheme fell short of expectations.” The scheme was','a disappointment',['too brief','cancelled'],'Fall short of means fail to reach.'),
c('“His claim does not hold water.” The writer thinks the claim is','not logical',['about the sea','out of date'],'If an argument does not hold water, it fails when you test it.'),
c('Which word shows that the writer is cautious?','arguably',['undoubtedly','clearly'],'Arguably means that a case can be made.'),
c('A paragraph gives a theory, two objections, then “none of this is fatal to the idea”. The writer','still accepts the theory',['rejects the theory','has no view'],'The last line answers the objections.'),
c('“Notwithstanding these concerns” is closest to','despite these concerns',['because of these concerns','besides these concerns'],'It introduces a contrast.')]},
{id:'exact',lv:3,name:'The exact word',sub:'Natural pairs that lift your band',col:'pink',items:[
c('Which pair is natural?','a stark contrast',['a heavy contrast','a tall contrast'],'Stark contrast is a fixed pair.'),
c('The law will ___ into effect in May.','come',['go in','arrive'],'Laws come into effect.'),
c('Governments must ___ the root causes of poverty.','address',['speak','reply'],'Address a cause means deal with it.'),
c('This ___ a serious threat to wildlife.','poses',['gives','does'],'We say “pose a threat”.'),
c('Which is best in an essay?','a considerable number of residents',['loads of residents','a big amount of residents'],'Residents can be counted, so use number. Loads is too informal.'),
c('The two studies reached ___ conclusions.','conflicting',['fighting','wrestling'],'Conflicting conclusions do not agree.'),
c('Smoking is ___ to health.','detrimental',['negative','worse'],'Detrimental to is the natural pair.'),
c('Prices have risen, ___ only slightly.','albeit',['despite','whereas'],'Albeit means “although it was”.'),
c('Which sentence is more precise?','Cycling lanes cut journey times for commuters.',['Cycling lanes make things better for people.','Cycling lanes are very good.'],'Name who gains and how.'),
f('The government should rise taxes on sugar.','rise','raise','Raise needs an object. Prices rise by themselves.'),
f('The policy had a profound affect on schools.','affect','effect','Effect is the noun.'),
f('There is a tendency of working longer hours.','of working','to work','We say “a tendency to do” something.')]},
{id:'shape',lv:3,name:'Flexible grammar',sub:'Range without mistakes',col:'aqua',items:[
c('___ had the shop opened than it was full.','No sooner',['As soon','Hardly'],'No sooner had ... than. Hardly goes with “when”.'),
c('Had the city invested earlier, the problem ___ smaller.','would have been',['will be','was'],'Had + third form is an unreal past condition.'),
c('It is essential that every child ___ access to books.','have',['has had','having'],'After “it is essential that”, the base form is formal and correct.'),
c('Not only ___ time, but it also cuts costs.','does this save',['this saves','this does saves'],'After “not only” at the start, the verb comes before the subject.'),
c('Which sentence is correct?','What matters most is how money is spent.',['What matters most it is how money is spent.','What does matter most is how is money spent.'],'“What matters most” is the subject. No “it” is needed.'),
c('The ___ people drive, the worse the air becomes.','more',['most','many'],'The more ..., the worse ...'),
c('Which one links two sentences correctly?','Fares are low; however, few people travel by bus.',['Fares are low, however few people travel by bus.','Fares are low however, few people travel by bus.'],'However cannot join two sentences with only a comma.'),
b('Use a participle at the start','Faced with rising costs many families move away','“Faced with” describes the families.','facing they'),
b('Give an unreal condition','Were prices to fall more people would buy','“Were ... to” is a formal “if”.','if will'),
c('Which sentence is correct?','Having finished the report, Ana switched off the computer.',['Having finished the report, the computer was switched off.','Having finished the report, it was time for the computer to switch off.'],'The person who finished the report must come right after the comma.'),
f('One of the main reason is a lack of time.','reason','reasons','One of the + plural noun.'),
f('The data suggests that neither of the plans are working.','are','is','Neither takes a singular verb.')]}];
UNITS.push(...U1,...U3);
const myLv=()=>+P().level||2,ORDER={1:['abc','one','talk'],2:[],3:['fine','exact','shape']};
/* The path for this level comes first. Other levels stay out of the way. */
const pathU=()=>{const l=myLv(),f=ORDER[l].map(i=>UNITS.find(u=>u.id===i)),core=UNITS.filter(u=>!u.lv);return l===2?core:[...f,...core]};
/* Quick check: easy to hard, eight questions */
const QUICK=[['She ___ my friend.','is',['are','am']],['Yesterday we ___ a film.','watched',['watch','watching']],['There is ___ milk in the fridge.','some',['many','a']],['I have lived here ___ 2015.','since',['for','from']],['If I had more time, I ___ more.','would read',['will read','read']],['The report, ___ was published in May, is long.','which',['who','what']],['Hardly ___ the train left when it stopped.','had',['has','did']],['The evidence is ___ at best.','tenuous',['tenacious','tentacular']]];
function quickCheck(done){let i=0,ok=0,hard=0;const st=$('stage');const go=()=>{if(i>=QUICK.length)return done(ok<=3?1:ok>=7&&hard?3:2,ok);const[q,a,w]=QUICK[i];st.innerHTML=`<div class="wrap stack wel" style="gap:18px"><p class="small dim" style="text-align:center">Question ${i+1} of ${QUICK.length}</p><h1 style="text-align:center">${esc(q)}</h1><div class="opts" id="qkO">${shuf([a,...w]).map(x=>`<button type="button">${esc(x)}</button>`).join('')}<button type="button" class="quiet">I do not know</button></div></div>`;foot('<p>No score is saved. This only picks your starting place.</p>');$('qkO').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.textContent===a){ok++;if(i>5)hard++}i++;go()}};go()}
/* Lessons too easy or too hard? Offer the next level, never force it. */
function levelTip(g){if(!g||g.n<6||g.o.skill)return null;const r=[...(P().runs||[]),Math.round((g.n-g.wrong)/g.n*100)].slice(-4),l=myLv();setP({runs:r});if(l<3&&r.length>=4&&r.every(x=>x>=88))return l+1;if(l>1&&r.length>=3&&r.slice(-3).every(x=>x<=55))return l-1;return null}
function offerLevel(to){const up=to>myLv(),x=document.createElement('button');x.type='button';x.id='lvGo';x.textContent=up?`This looks easy for you. Move up to “${LV[to][0]}”`:`Try easier lessons: “${LV[to][0]}”`;x.onclick=()=>{setP({level:to,runs:[]});toast(`Your lessons are now “${LV[to][0]}”`);quit()};$('dn')?.before(x)}
/* Extra help for beginners, extra challenge for advanced writers */
const BEGIN_={pos:'I think ... because ...',ideas:'1. It saves time. Example: people do not travel.\n2. It costs less. Example: ...',in:{opinion:'Some people think that ... I agree with this, because ... and ...',discussion:'Some people ..., while others ... I believe that ..., because ...',adv:'Today, many people ... I believe the advantages are greater, because ...',problem:'Many people ... This causes ..., and the best answer is to ...',two:'Many people ... They do this because ..., and it means that ...',double:'More people ... This is happening because ..., and I think it is a bad thing, because ...',t1:'The chart shows how ... changed between ... and ...',let:'Dear ...,\nI am writing to ...'},ov:'Overall, ... went up, while ... went down.',b1:'The main reason is that ... This means that ... For example, ...',b2:'Another reason is that ... As a result, ... For example, ...',end:'In conclusion, I believe that ..., because ... and ...'};
const BEGIN1={b1:'In 2000, ... was ... It then rose to ... in ...',b2:'By contrast, ... was lower than ...'},BEGINL={b1:'First, ...\n\nThe problem is that ...\n\nI would like you to ...',end:'I look forward to hearing from you.\n\nYours ...,\nYour name'};
const starter=(id)=>{const k=wKind();if(id==='in')return BEGIN_.in[k==='t2'?WS.k:k];return k==='t1'&&BEGIN1[id]||k==='let'&&(BEGINL[id]||(id==='pos'?'':BEGIN_[id]))||(k==='t1'&&id==='pos'?'The biggest number is ... The biggest change is ...':k==='let'?'':BEGIN_[id])};
const STRETCH={in:'Stretch: put your two reasons into one smooth sentence.',ov:'Stretch: join two trends with “while” or “whereas”.',b1:'Stretch: deal with one objection inside this paragraph.',b2:'Stretch: use one sentence that does not start with its subject.',end:'Stretch: change every main word from your introduction.'};
