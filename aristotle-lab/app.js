{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const LSK='arlab_v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(LSK))||{}}catch(e){return {}}};
const saveLS=()=>{try{localStorage.setItem(LSK,JSON.stringify(S))}catch(e){}};
let S=load();S.cur=S.cur??-1;S.P=S.P||{};
let SAMPLE=null,BUSY=false,LASTK='';
// transient UI state for the current step
let U={};
const PROF='You are checking a student who is learning Aristotle for a Yale Directed Studies philosophy final. Be accurate and fair, like a rigorous but not nitpicky professor: paraphrase and plain words are fine; exact Bekker numbers and Greek are not required. Never invent requirements beyond the model answer and Aristotle\'s texts. If the student says something true beyond the model answer, credit it. If anything they say is false about Aristotle, or confuses him with Plato, say so plainly and correct it.';

function P(l){return S.P[l.id]=S.P[l.id]||{i:0,first:{},log:{}}}
function score(l){const p=S.P[l.id];if(!p)return null;const k=Object.keys(p.first);if(!k.length)return null;let t=0,n=0;k.forEach(x=>{const v=p.first[x];if(Array.isArray(v)){t+=v[0];n+=v[1]}else{t+=v;n+=1}});return n?Math.round(100*t/n):null}
function stat(l){const p=S.P[l.id];if(!p||!p.i)return 'not started';const d=Math.min(p.i,l.steps.length);const sc=score(l);return d>=l.steps.length?`done${sc!=null?' · '+sc+'% first try':''}`:`${d}/${l.steps.length}${sc!=null?' · '+sc+'%':''}`}

function nav(){$('#ls').innerHTML=`<button class="${S.cur<0?'on':''}" data-l="-1">Map</button>`+L.map((l,i)=>`<button class="${S.cur===i?'on':''}" data-l="${i}">${i+1}. ${esc(l.t)}${S.P[l.id]&&S.P[l.id].i>=l.steps.length?'<small>✓</small>':''}</button>`).join('');
 document.querySelectorAll('#ls button').forEach(b=>b.onclick=()=>go(+b.dataset.l))}
function go(i){S.cur=i;U={};saveLS();render();scrollTo(0,0)}

function home(){return `<h2>The whole system on one line</h2>
<p class="goal">Every idea in these lessons sits somewhere between pure potential (matter that could become anything) and pure actuality (form with no matter: god). Work through the lessons in order; each one builds on the last.</p>
<div class="hero-map band" style="border-radius:14px">${FIG.spectrum}</div>
<div class="home">${L.map((l,i)=>`<button class="lcard" data-go="${i}"><span class="n">${i+1}</span><span><b>${esc(l.t)}</b><span>${esc(l.src)}</span></span><em>${stat(l)}</em></button>`).join('')}</div>
<p class="mini" style="margin-top:16px">Your progress is saved in this browser. “% first try” counts the questions you got right without a retry.</p>
<div class="row"><button class="btn alt" id="reset">Reset all progress</button></div>`}

// ---------- rendering of steps ----------
function pastStep(l,st,j){const p=P(l),lg=p.log[j]||{};
 switch(st.k){
 case 'say':return `<div class="step past">${st.t}</div>`;
 case 'ask':{const o=st.o.find(x=>x[1]);return `<div class="step past"><p class="q">${st.q}</p><div class="fb ok"><b>${o[0]}.</b> ${o[2]}</div></div>`}
 case 'name':return `<div class="step past">${nameCard(st)}</div>`;
 case 'fill':{let k=0;return `<div class="step past"><p>${st.q.replace(/___/g,()=>'<b>'+esc(st.a[k++].split('|')[0])+'</b>')}</p></div>`}
 case 'sort':{const f=p.first[j];return `<div class="step past"><details class="past"><summary>${st.q} · ${f?f[0]+'/'+f[1]+' right first try':''} (show)</summary>${st.items.map(it=>`<p class="mini"><b>${it[0]}</b> → ${st.b[it[1]]}. ${it[2]}</p>`).join('')}</details></div>`}
 case 'type':return `<div class="step past"><p class="q">${st.q}</p>${lg.a?`<p class="mini"><b>You wrote:</b> ${esc(lg.a)}</p>`:''}<details class="past"><summary>Model answer</summary><p>${st.m}</p></details></div>`;
 }}
function nameCard(st){return `<div class="name"><p class="lab">Aristotle’s term for it</p><h3>${st.term}</h3><div>${st.def}</div>${st.plain?`<p class="plain">Plain phrase to remember: ${st.plain}</p>`:''}</div>`}

function curStep(l,st,j){
 const next=`<div class="row"><button class="btn" id="next">Continue →</button></div>`;
 switch(st.k){
 case 'say':return `<div class="step cur">${st.t}${next}</div>`;
 case 'name':return `<div class="step cur">${nameCard(st)}${next}</div>`;
 case 'ask':{U.wrong=U.wrong||[];const done=U.right!=null;
  return `<div class="step cur"><p class="q">${st.q}</p><div class="opts">${st.o.map((o,k)=>`<button class="opt ${U.wrong.includes(k)?'wrong':''} ${U.right===k?'right':''}" data-o="${k}" ${done||U.wrong.includes(k)?'disabled':''}>${o[0]}</button>`).join('')}</div>
  ${U.fb!=null?`<div class="fb ${done?'ok':'no'}">${done?'✓ ':'✗ '}${st.o[U.fb][2]}${done?'':' <i>Try another.</i>'}</div>`:''}${done?next:''}</div>`}
 case 'sort':{if(!U.q){U.q=st.items.map((_,k)=>k);U.miss={};U.got=0}
  if(!U.q.length&&!U.show)return `<div class="step cur"><p class="q">${st.q}</p><div class="fb ok">All sorted. ${U.got}/${st.items.length} right on the first try.</div>${next}</div>`;
  const k=U.show?U.show.k:U.q[0],it=st.items[k];
  return `<div class="step cur"><p class="q">${st.q} <span class="tally">${st.items.length-U.q.length+(U.show?0:0)}/${st.items.length} placed</span></p><div class="item">${it[0]}</div>
  <div class="bins ${st.grid?'grid':''}">${st.b.map((b,bi)=>`<button class="bin ${U.show&&bi===it[1]?'opt right':''} ${U.show&&U.show.pick===bi&&bi!==it[1]?'opt wrong':''}" data-bin="${bi}" ${U.show?'disabled':''}>${b}</button>`).join('')}</div>
  ${U.show?`<div class="fb ${U.show.ok?'ok':'no'}">${U.show.ok?'✓ Right.':'✗ It goes in <b>'+st.b[it[1]]+'</b>.'} ${it[2]}${U.show.ok?'':' <i>It will come back at the end.</i>'}</div><div class="row"><button class="btn" id="nitem">Next →</button></div>`:''}</div>`}
 case 'fill':{let k=0;const r=U.res||[];
  return `<div class="step cur"><p class="q">Fill in the blanks.</p><p>${st.q.replace(/___/g,()=>{const i=k++;return `<input class="blank ${r[i]===true?'ok':r[i]===false?'no':''}" data-bl="${i}" value="${esc((U.v||[])[i]||'')}" autocomplete="off" aria-label="blank ${i+1}">`})}</p>
  <div class="row"><button class="btn" id="fcheck">Check</button><button class="btn alt" id="fshow">Show answers</button></div>
  ${U.res?(U.res.every(x=>x)?`<div class="fb ok">✓ All right.</div>${next}`:`<div class="fb no">Not quite: fix the red ones.${U.shown?' Answers: '+st.a.map(a=>'<b>'+esc(a.split('|')[0])+'</b>').join(', '):''}</div>${U.shown?next:''}`):''}</div>`}
 case 'type':{const r=U.r;
  return `<div class="step cur">${st.exam?'<p class="src">Exam-style</p>':''}<p class="q">${st.q}</p><textarea id="ta" placeholder="Write it in your own words. Ctrl/Cmd+Enter to check.">${esc(U.draft||'')}</textarea>
  <div class="row">${SAMPLE?`<button class="btn" id="tcheck" ${BUSY?'disabled':''}>${BUSY?'Checking…':U.tries?'Check again':'Check with Claude'}</button>`:''}<button class="btn alt" id="tshow">Show a good answer</button></div>
  ${r?`<div class="fb ${r.verdict==='correct'?'ok':r.verdict==='partly'?'half':'no'}"><b>${{correct:'✓ You’ve got it.',partly:'◐ Partly.',missed:'✗ Not yet.'}[r.verdict]||''}</b> ${esc(r.feedback)}${r.misconception?`<p><b>Correction:</b> ${esc(r.misconception)}</p>`:''}${r.verdict!=='correct'&&r.better?`<p><b>A better way to say it:</b> ${esc(r.better)}</p>`:''}</div>`:''}
  ${U.err?`<div class="fb no">${esc(U.err)}</div>`:''}
  ${U.model?`<div class="fb"><b>A good answer:</b> ${st.m}</div>${SAMPLE?'':'<p class="mini">Compare honestly, then go on.</p>'}`:''}
  ${(r&&r.verdict==='correct')||U.model?next:''}</div>`}
 }}

function lesson(){const l=L[S.cur],p=P(l);const n=l.steps.length;const i=Math.min(p.i,n);
 let h=`<h2>${S.cur+1}. ${esc(l.t)}</h2><p class="src">${esc(l.src)}</p><p class="goal">${esc(l.goal)}</p><div class="prog"><i style="width:${Math.round(100*i/n)}%"></i></div>`;
 for(let j=0;j<i;j++)h+=pastStep(l,l.steps[j],j);
 if(i<n){const k=S.cur+':'+i;h+=curStep(l,l.steps[i],i).replace('class="step cur"',k!==LASTK?'class="step cur anim"':'class="step cur"');LASTK=k}
 else{const sc=score(l);h+=`<div class="step"><div class="fb ok"><b>Lesson done.</b> ${sc!=null?sc+'% right on the first try. ':''}${S.cur<L.length-1?'Next: '+esc(L[S.cur+1].t)+'.':'That’s the whole system.'}</div><div class="row">${S.cur<L.length-1?`<button class="btn" id="nextl">Next lesson →</button>`:''}<button class="btn alt" id="redo">Redo this lesson</button></div></div>`}
 h+=`<div class="ask"><p class="q" style="margin:0 0 6px">Confused? Ask about this step</p><div class="log" id="alog">${(U.chat||[]).map(m=>`<div class="${m.role==='user'?'u':''}">${esc(m.content)}</div>`).join('')}</div>
 ${SAMPLE?`<div class="row"><input id="aq" placeholder="e.g. why isn't paleness a part of Socrates?"><button class="btn" id="asend">Ask</button></div>`:'<p class="mini">Asking Claude works when this page is opened on claude.ai.</p>'}</div>`;
 return h}

function render(){nav();$('#app').innerHTML=S.cur<0?home():lesson();bind();snap()}

// ---------- events ----------
function advance(){const l=L[S.cur],p=P(l);p.i++;U={chat:U.chat};saveLS();render();const c=document.querySelector('.step.cur');if(c)c.scrollIntoView({block:'nearest',behavior:'smooth'})}
function bind(){
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
 const rs=$('#reset');if(rs)rs.onclick=()=>{if(rs.dataset.sure){S={cur:-1,P:{}};saveLS();render()}else{rs.dataset.sure=1;rs.textContent='Tap again to erase all progress'}};
 if(S.cur<0)return;
 const l=L[S.cur],p=P(l),j=p.i,st=l.steps[j];
 const nx=$('#next');if(nx)nx.onclick=advance;
 const nl=$('#nextl');if(nl)nl.onclick=()=>go(S.cur+1);
 const rd=$('#redo');if(rd)rd.onclick=()=>{S.P[l.id]={i:0,first:{},log:{}};U={};saveLS();render();scrollTo(0,0)};
 if(st&&st.k==='ask')document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;U.fb=k;
  if(st.o[k][1]){U.right=k;if(!(j in p.first))p.first[j]=U.wrong&&U.wrong.length?0:1}else{U.wrong=(U.wrong||[]).concat(k);p.first[j]=0}saveLS();render()});
 if(st&&st.k==='sort'){document.querySelectorAll('[data-bin]').forEach(b=>b.onclick=()=>{const k=U.q[0],it=st.items[k],pick=+b.dataset.bin,ok=pick===it[1];
   if(ok&&!U.miss[k])U.got++;if(!ok)U.miss[k]=1;U.show={k,pick,ok};render()});
  const ni=$('#nitem');if(ni){ni.onclick=()=>{const {k,ok}=U.show;U.q.shift();if(!ok)U.q.push(k);U.show=null;if(!U.q.length){p.first[j]=[U.got,st.items.length];saveLS()}render()};ni.focus()}}
 if(st&&st.k==='fill'){const ins=[...document.querySelectorAll('[data-bl]')];ins.forEach(x=>x.oninput=()=>{U.v=ins.map(y=>y.value)});
  const norm=s=>s.toLowerCase().replace(/[^a-z ]/g,'').trim();
  $('#fcheck').onclick=()=>{U.v=ins.map(y=>y.value);U.res=st.a.map((a,i)=>a.split('|').some(alt=>norm(U.v[i]||'')===norm(alt)||(norm(U.v[i]||'').includes(norm(alt))&&norm(alt).length>3)));if(!(j in p.first))p.first[j]=U.res.every(x=>x)?1:0;saveLS();render()};
  $('#fshow').onclick=()=>{U.shown=1;U.v=st.a.map(a=>a.split('|')[0]);U.res=st.a.map(()=>true);if(!(j in p.first))p.first[j]=0;saveLS();render()};
  ins.forEach(x=>x.onkeydown=e=>{if(e.key==='Enter')$('#fcheck').click()})}
 if(st&&st.k==='type'){const ta=$('#ta');ta.oninput=()=>U.draft=ta.value;ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();tcheck()}};
  const tc=$('#tcheck');if(tc)tc.onclick=tcheck;$('#tshow').onclick=()=>{U.model=1;if(!(j in p.first))p.first[j]=0;p.log[j]={a:U.draft||''};saveLS();render()}}
 const as=$('#asend');if(as){const aq=$('#aq');as.onclick=ask;aq.onkeydown=e=>{if(e.key==='Enter')ask()}}
}
async function tcheck(){const l=L[S.cur],p=P(l),j=p.i,st=l.steps[j];const a=(U.draft||'').trim();if(!a||BUSY||!SAMPLE)return;BUSY=true;U.err=null;render();
 const prompt=`${PROF}\nLesson: ${l.t} (${l.src}).\nQuestion: ${st.q.replace(/<[^>]+>/g,'')}\nModel answer: ${st.m}\n${st.exam?'This is exam-style: expect the key points of the model answer, in a sensible order, with Aristotle\'s examples where the model has them.':'This is a learning step, not an exam: "correct" if the core idea is right, even if loosely worded or incomplete.'}\nStudent answer: """${a}"""\nReturn JSON: {"verdict":"correct"|"partly"|"missed","feedback":string (1-3 sentences in plain words: what is right, what is missing),"misconception":string (if the answer contains a false belief about Aristotle or confuses him with Plato, name it and correct it in plain words; otherwise empty),"better":string (if not correct: a correct 1-2 sentence version in plain words that builds on what they wrote; otherwise empty)}`;
 try{const r=await SAMPLE.json(prompt,{modelTier:'default'});U.r=r;U.tries=(U.tries||0)+1;if(!(j in p.first))p.first[j]=r.verdict==='correct'?1:r.verdict==='partly'?.5:0;p.log[j]={a};saveLS()}
 catch(e){U.err='Could not check ('+(e&&e.code||'error')+'). Use “Show a good answer” and compare.'}
 BUSY=false;render()}
async function ask(){const aq=$('#aq');const q=aq.value.trim();if(!q||!SAMPLE)return;const l=L[S.cur],p=P(l),st=l.steps[Math.min(p.i,l.steps.length-1)];
 U.chat=U.chat||[];U.chat.push({role:'user',content:q});aq.value='';const log=$('#alog');const u=document.createElement('div');u.className='u';u.textContent=q;log.appendChild(u);const a=document.createElement('div');a.textContent='…';log.appendChild(a);
 const strip=s=>String(s||'').replace(/<[^>]+>/g,' ');
 const ctx=`You are a patient tutor teaching Aristotle to a first-year student who has never done philosophy before, the night before their Directed Studies final. Explain in plain words first, with an everyday example, then give Aristotle's term. Be accurate to the texts (Categories, Physics I–II, De Anima, Metaphysics I and XII); say when scholars disagree. Keep answers short (under 180 words) unless asked for more. Lesson: ${l.t} (${l.src}). Current step: ${strip(st.t||st.q||st.term)} ${strip(st.def||st.m||'')}`;
 const msgs=U.chat.map((m,i)=>i===0?{role:'user',content:ctx+'\n\nStudent question: '+m.content}:m);
 try{const r=await SAMPLE(msgs,{cache:false,modelTier:'default',onText:o=>{a.textContent=o.text}});a.textContent=r.text;U.chat.push({role:'assistant',content:r.text})}
 catch(e){a.textContent='Could not get an answer ('+(e&&e.code||'error')+').';U.chat.pop()}}

// keep place across page reloads
function snap(){try{window.claude?.hot?.snapshot(()=>({S,U}))}catch(e){}}
function start(d){if(d&&d.S){S=d.S;U=d.U||{}}render()}
try{window.claude&&window.claude.use&&window.claude.use('sample').then(s=>{SAMPLE=s;render()}).catch(()=>{})}catch(e){}
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});
}
