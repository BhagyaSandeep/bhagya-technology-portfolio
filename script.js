// Decorative particle network, with reduced-motion support.
(() => {
  const canvas = document.getElementById('network');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let points = [], w = 0, h = 0, raf;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    const count = Math.max(24, Math.min(65, Math.floor(w / 19)));
    points = Array.from({length:count}, () => ({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28}));
  }
  function draw() {
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<points.length;i++){
      const p=points[i]; if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
      ctx.beginPath();ctx.arc(p.x,p.y,1.25,0,Math.PI*2);ctx.fillStyle='rgba(102,231,224,.48)';ctx.fill();
      for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<135){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(102,231,224,${(1-d/135)*.12})`;ctx.lineWidth=.7;ctx.stroke();}}
    }
    if(!reduce) raf=requestAnimationFrame(draw);
  }
  resize(); draw(); window.addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();draw();});
})();

// Reveal sections as they enter the viewport.
const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Mobile navigation.
const menuToggle=document.getElementById('menuToggle'), nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

// Educational insider-threat scenario explorer. These values are illustrative, not model output.
const scenarios={
 normal:{score:12,status:'LOW — EXPECTED PATTERN',desc:'The observed activity is consistent with a typical working pattern. Continue routine monitoring.',next:'Record the event and continue standard monitoring. No escalation is indicated by this simulation alone.',signals:[['Login time','09:12 — business hours'],['Device activity','Known workstation'],['File access','Routine volume'],['Network pattern','Typical connections']]},
 afterhours:{score:68,status:'ELEVATED — REVIEW ADVISED',desc:'An unusual login time combined with access from an unfamiliar device warrants further review.',next:'Verify the user and device with the service owner. Check authentication history and related alerts before deciding whether to escalate.',signals:[['Login time','02:47 — outside usual hours'],['Device activity','Unfamiliar endpoint'],['File access','Limited activity'],['Network pattern','New connection observed']]},
 collection:{score:91,status:'HIGH — INVESTIGATE',desc:'A sudden increase in file access and unusual transfer behaviour could indicate data collection. Context and validation are essential.',next:'Preserve relevant logs, validate the activity with the account owner, review file and transfer events, and follow the organisation’s incident response process.',signals:[['Login time','01:36 — outside usual hours'],['Device activity','Known device / unusual session'],['File access','High volume in short period'],['Network pattern','Unusual outbound transfer']]}
};
const signalHost=document.getElementById('signals');
function setScenario(key){
 const s=scenarios[key];document.querySelectorAll('.scenario').forEach(b=>b.classList.toggle('active',b.dataset.scenario===key));
 signalHost.innerHTML=s.signals.map(([k,v])=>`<div class="signal-row"><span>${k}</span><span>${v}</span></div>`).join('');
 document.getElementById('riskScore').textContent=s.score;document.getElementById('riskStatus').textContent=s.status;document.getElementById('riskDescription').textContent=s.desc;document.getElementById('nextStep').textContent=s.next;
 const bar=document.getElementById('riskBar');bar.style.width=s.score+'%';bar.style.background=s.score>80?'#ff7e8b':s.score>40?'#f5c46b':'#66e7e0';
 document.getElementById('riskGauge').style.borderRightColor=s.score>80?'#ff7e8b':s.score>40?'#f5c46b':'#66e7e0';
}
document.querySelectorAll('.scenario').forEach(b=>b.addEventListener('click',()=>setScenario(b.dataset.scenario)));setScenario('normal');

// Portfolio assistant: multi-turn AI endpoint with a verified local fallback.
const launcher=document.getElementById('assistantLauncher'),panel=document.getElementById('chatPanel'),closeChat=document.getElementById('chatClose');
launcher.addEventListener('click',()=>{panel.classList.toggle('open');panel.setAttribute('aria-hidden',String(!panel.classList.contains('open')));if(panel.classList.contains('open'))input.focus();});
closeChat.addEventListener('click',()=>{panel.classList.remove('open');panel.setAttribute('aria-hidden','true');launcher.focus();});
const form=document.getElementById('chatForm'),input=document.getElementById('chatInput'),messages=document.getElementById('chatMessages');
const conversation=[];
function bubble(text,who){const el=document.createElement('div');el.className='chat-bubble '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;}
const knowledge=[
 {id:'about',keys:['tell me about yourself','tell me about b sandeep','about b sandeep','who is b sandeep','about you','who are you','profile','introduction'],answer:'B Sandeep is a London-based IT and networking professional. He holds an MSc in Computer Networking and Cyber Security with Distinction and has experience in IT support, cloud-related project work and e-commerce operations.'},
 {id:'projects',keys:['projects','show projects','your projects','project work','what projects','portfolio projects','what have you built'],answer:'There are three projects to explore: (1) AI-based insider-threat detection for his MSc, (2) AWS website-migration documentation at KnowQuest, and (3) Shopify e-commerce work at ABC Ceylon. Which would you like to hear about?'},
 {id:'mscproject',keys:['msc project','insider threat','isolation forest','zero trust','cert insider','cyber lab'],answer:'His MSc project explored AI-based insider-threat detection using Python, Isolation Forest and Zero Trust concepts. It used the CERT Insider Threat dataset in an academic lab with Zeek, Wazuh, Logstash, Elasticsearch and Kibana. It was a lab project, not a production monitoring system.'},
 {id:'awsproject',keys:['aws project','knowquest project','website migration','cloud migration','knowquest','aws'],answer:'At KnowQuest (August–November 2024), B Sandeep contributed to website-migration work and documented AWS services including VPC, security groups, EC2, SSL, RDS, Route 53 and CloudWatch.'},
 {id:'shopify',keys:['shopify project','abc ceylon project','ecommerce project','e-commerce project','abc ceylon','shopify','ecommerce','e-commerce','online store'],answer:'At ABC Ceylon, B Sandeep works on the company’s Shopify store, including product listings, collections, website content, SEO and online operations. Website: abcceylon.co.uk.'},
 {id:'education',keys:['education','degrees','qualifications','what did you study','where did you study','which university','masters degree','master degree','msc','beng','hnd','university'],answer:'B Sandeep holds an MSc in Computer Networking and Cyber Security with Distinction from London Metropolitan University (2023–2025), a BEng (Hons) in Computer Networking (2:1), and an HND in Computing and Software Engineering.'},
 {id:'mas',keys:['mas holdings','tell me about mas','it support','support engineer','sysaid','active directory'],answer:'At MAS Holdings (2021–2023), B Sandeep coordinated a three-person IT support team across three sites and supported 300+ users. His work included service desk operations, Microsoft systems, troubleshooting and network support.'},
 {id:'experience',keys:['experience','career','work history','previous jobs','employment'],answer:'B Sandeep’s experience includes IT Support Engineer at MAS Holdings, a Project Manager Internship at KnowQuest, and his current Director & IT Manager role at ABC Ceylon Limited.'},
 {id:'skills',keys:['skills','technical skills','technologies','tools','what can you do'],answer:'His experience includes IT support, Windows and Linux troubleshooting, Microsoft 365, Active Directory, networking and service desk operations. His academic project also involved Python, Isolation Forest and security-monitoring tools.'},
 {id:'wandering',keys:['wandering frame','travel photography','travel content','hobbies','interests','outside work'],answer:'Outside technology, B Sandeep creates faceless cinematic travel content through The Wandering Frame. He also enjoys cricket and describes himself as an all-rounder.'},
 {id:'cricket',keys:['cricket','six','diving catch','all-rounder','all rounder'],answer:'B Sandeep enjoys cricket and describes himself as an all-rounder, especially enjoying hitting sixes and taking diving catches.'},
 {id:'contact',keys:['contact','email','hire','opportunity','get in touch'],answer:'You can contact B Sandeep at bhagyah75@gmail.com. He is based in London, United Kingdom.'}
];
function normaliseQuestion(value){
 return String(value||'').toLowerCase().replace(/[^a-z0-9+\s-]/g,' ').replace(/\s+/g,' ').trim();
}
function detectTopic(q){
 const s=normaliseQuestion(q);
 const ranked=knowledge.map((item,index)=>({item,index,score:item.keys.reduce((best,key)=>{
   const k=normaliseQuestion(key);
   return s===k?Math.max(best,k.length+30):s.includes(k)?Math.max(best,k.length+10):k.split(' ').length>1&&k.split(' ').every(word=>s.split(' ').includes(word))?Math.max(best,k.length):best;
 },0)})).filter(x=>x.score>0).sort((x,y)=>y.score-x.score||x.index-y.index);
 return ranked[0]?.item||null;
}
function localAnswer(q, history=[]){
 const s=normaliseQuestion(q);
 const topic=detectTopic(s);
 if(topic)return topic.answer;
 if(['hi','hello','hey','good morning','good afternoon'].includes(s))return 'Hello! I’m B Sandeep’s portfolio assistant. Ask me about his projects, experience, education or interests.';
 if(['thanks','thank you','cheers'].includes(s))return 'You’re welcome! What else would you like to know about B Sandeep?';
 const lastUser=[...history].reverse().find(m=>m.role==='user')?.content||'';
 const lastTopic=detectTopic(lastUser);
 if(/^(tell me more|more details|explain more|go on|continue)$/.test(s)){
   if(lastTopic?.id==='projects')return 'The MSc project focuses on insider-threat detection; the KnowQuest work covers AWS migration documentation; and ABC Ceylon involves Shopify e-commerce operations. Pick one and I’ll explain it.';
   if(lastTopic)return lastTopic.answer+' I can also explain the tools used or B Sandeep’s contribution.';
   return 'Of course. Which topic should I expand on: projects, education or work experience?';
 }
 if(/^(what about|and|which one|that project)$/.test(s)){
   if(lastTopic?.id==='projects')return 'The MSc insider-threat detection project is the most technical of the three. It combines Python, Isolation Forest and security-monitoring tools in an academic lab.';
 }
 return 'I’m not certain what you mean. You can ask about B Sandeep’s projects, education, IT experience, technical skills, cricket or travel content.';
}
let sending=false;
async function askAssistant(question){
 if(sending)return;
 const q=question.trim();if(!q)return;
 if(q.length>1000){bubble('Please keep your question under 1,000 characters.','bot');return;}
 document.getElementById('chatSuggestions')?.remove();
 input.value='';bubble(q,'user');conversation.push({role:'user',content:q});
 const waiting=bubble('One moment…','bot');sending=true;form.querySelector('button[type="submit"]').disabled=true;
 try{
  const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:conversation.slice(-12)})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||!data.reply)throw new Error(data.error||'Assistant unavailable');
  const reply=String(data.reply).trim();
  const generic=/I can help with a specific question about B Sandeep/i.test(reply);
  waiting.textContent=generic?localAnswer(q,conversation.slice(0,-1)):reply;
  conversation.push({role:'assistant',content:waiting.textContent});
 }catch(error){
  waiting.textContent=localAnswer(q,conversation.slice(0,-1));
  conversation.push({role:'assistant',content:waiting.textContent});
 }
 while(conversation.length>12)conversation.shift();
 messages.scrollTop=messages.scrollHeight;
 const answeredTopic=detectTopic(q);
 renderChatActions(answeredTopic?.id||'', q);
 sending=false;form.querySelector('button[type="submit"]').disabled=false;input.focus();
}
form.addEventListener('submit',e=>{e.preventDefault();askAssistant(input.value);});
function renderChatActions(topicId='', visitorQuestion=''){
 const old=document.getElementById('chatNextActions');if(old)old.remove();
 const wrap=document.createElement('div');wrap.className='chat-suggestions';wrap.id='chatNextActions';
 const choices=topicId==='projects'?
  [['MSc AI Security Project','Tell me about the MSc insider-threat detection project'],['AWS Migration','Tell me about the AWS migration work'],['Shopify E-commerce','Tell me about the Shopify e-commerce work'],['Back to topics','Show me the main topics']]:
 topicId==='contact'?
  [['Email B Sandeep','__email__'],['Back to topics','Show me the main topics']]:
 topicId==='education'?
  [['MSc','Tell me more about the MSc'],['BEng','Tell me more about the BEng'],['HND','Tell me more about the HND'],['Back to topics','Show me the main topics']]:
 topicId==='experience'?
  [['MAS Holdings','Tell me about MAS Holdings'],['KnowQuest','Tell me about KnowQuest'],['ABC Ceylon','Tell me about ABC Ceylon'],['Back to topics','Show me the main topics']]:
 topicId==='skills'?
  [['Networking','Tell me about networking skills'],['Cybersecurity','Tell me about cybersecurity skills'],['Cloud','Tell me about cloud experience'],['Back to topics','Show me the main topics']]:
 topicId==='wandering'||topicId==='cricket'?
  [['Cricket','Tell me about cricket'],['The Wandering Frame','Tell me about The Wandering Frame'],['Back to topics','Show me the main topics']]:
 [['Projects','What projects has B Sandeep worked on?'],['Experience','Tell me about B Sandeep’s experience'],['Education','Tell me about B Sandeep’s education'],['Technical Skills','What are B Sandeep’s technical skills?'],['Beyond Technology','What does B Sandeep enjoy outside work?'],['Contact','How can I contact B Sandeep?']];
 choices.push(['Email this question','__email_question__']);
 choices.forEach(([label,value])=>{
  const b=document.createElement('button');b.type='button';b.textContent=label;
  if(value==='__email__'){b.addEventListener('click',()=>window.location.href='mailto:bhagyah75@gmail.com?subject=Professional%20Enquiry');}
  else if(value==='__email_question__'){b.addEventListener('click',()=>{const subject='Portfolio enquiry for B Sandeep';const body=`Hello B Sandeep,\n\nI have a question about your portfolio:\n${visitorQuestion||'I would like to know more about your experience.'}\n\nCould you please provide more information?\n\nThank you.`;window.location.href=`mailto:bhagyah75@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;});}
  else b.addEventListener('click',()=>{if(value==='Show me the main topics')renderChatActions('');else askAssistant(value);});
  wrap.appendChild(b);
 });
 messages.appendChild(wrap);messages.scrollTop=messages.scrollHeight;
}
document.getElementById('chatSuggestions')?.addEventListener('click',e=>{const button=e.target.closest('button[data-question]');if(button)askAssistant(button.dataset.question);});
// Always offer a useful next step after every answer, including the email action.

// Personal interests: travel storytelling through The Wandering Frame, cricket as a seam bowler, and building ABC Ceylon.


// Time-aware appearance. Uses the visitor's device clock; no location data is requested.
(()=>{
 const root=document.documentElement,button=document.getElementById('themeToggle');
 const themes=['auto','sunrise','day','sunset','night'];let mode='auto';
 function currentTheme(){const h=new Date().getHours()+new Date().getMinutes()/60;if(h>=5&&h<7.5)return 'sunrise';if(h>=7.5&&h<17)return 'day';if(h>=17&&h<19.5)return 'sunset';return 'night';}
 function apply(){const theme=mode==='auto'?currentTheme():mode;root.dataset.timeTheme=theme;if(button){const labels={auto:'◷ Auto',sunrise:'🌅 Sunrise',day:'☀ Day',sunset:'🌇 Sunset',night:'☾ Night'};button.textContent=labels[mode];button.setAttribute('aria-label','Theme: '+mode+'. Click to change.');}}
 if(button){button.addEventListener('click',()=>{const i=themes.indexOf(mode);mode=themes[(i+1)%themes.length];apply();});}
 apply();setInterval(()=>{if(mode==='auto')apply();},60000);
})();
