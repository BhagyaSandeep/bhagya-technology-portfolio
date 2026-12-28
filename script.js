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

// Portfolio assistant: works with the Vercel serverless endpoint once configured.
// If no API key is configured, it gracefully answers from a local portfolio knowledge base.
const launcher=document.getElementById('assistantLauncher'),panel=document.getElementById('chatPanel'),closeChat=document.getElementById('chatClose');
launcher.addEventListener('click',()=>{panel.classList.toggle('open');panel.setAttribute('aria-hidden',String(!panel.classList.contains('open')));});
closeChat.addEventListener('click',()=>{panel.classList.remove('open');panel.setAttribute('aria-hidden','true');});
const form=document.getElementById('chatForm'),input=document.getElementById('chatInput'),messages=document.getElementById('chatMessages');
function bubble(text,who){const el=document.createElement('div');el.className='chat-bubble '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;}
const knowledge=[
 {keys:['insider','msc','isolation','threat','zero trust','zeek','wazuh'],answer:'Bhagya’s MSc project explored AI-based insider-threat detection with Zero Trust concepts. The lab used Vagrant and VirtualBox, Zeek, Wazuh, Logstash, Elasticsearch and Kibana. Python feature engineering and an Isolation Forest model were explored with the CERT Insider Threat dataset. The portfolio’s Cyber Lab is an educational simulation, not a live deployment of that model.'},
 {keys:['shopify','abc','store','ecommerce','e-commerce'],answer:'Bhagya manages ABC Ceylon’s Shopify e-commerce operations, including product listings, collections, website content, SEO, promotions and troubleshooting. You can visit the live store at https://abcceylon.co.uk/.'},
 {keys:['aws','cloud','migration','knowquest'],answer:'During a Project Manager Internship at KnowQuest, Bhagya contributed to website migration work and documented AWS components including VPC, security groups, EC2, SSL, RDS, Route 53 and CloudWatch.'},
 {keys:['mas','support','infrastructure','network','sysaid','active directory'],answer:'At MAS Holdings, Bhagya worked in IT support across three sites, supporting more than 300 users and coordinating a three-person support team. The work included SysAid tickets, Active Directory, Microsoft 365, Azure administration, endpoint troubleshooting and network support.'},
 {keys:['education','degree','msc','university','modules','marks','beng','hnd'],answer:'Bhagya completed an MSc in Computer Networking and Cyber Security with Work Experience (Distinction) at London Metropolitan University, 2023–2025. Selected marks: Switched Networks 90, Hardening Network Infrastructure 89, Cybercrime and Cyber Security 82, Digital Forensics 76, Network Routing Protocols 76, Cyber Security Management 75 and MSc Project 70. He also holds a BEng (Hons) Computer Networking (2:1), London Metropolitan University delivered at ESOFT Metro Campus (2021–2022), and an HND Computing and Software Engineering (Upper Second Class), ICBT Campus (2019–2021).'},
 {keys:['mas','support','infrastructure','network','sysaid','active directory'],answer:'At MAS Holdings (2021–2023), Bhagya led a three-person IT support team across three sites, supporting 300+ users. Work included SysAid ticket coordination, Active Directory, Microsoft 365, SharePoint and Azure administration, Windows/Linux troubleshooting, TCP/IP, DNS, DHCP, network support and maintaining 500+ IT assets.'},
 {keys:['experience','career','work history','knowquest'],answer:'Bhagya is Director and IT Manager at ABC Ceylon Limited (October 2025–present), managing Shopify and e-commerce operations. He was a Project Manager Intern at KnowQuest Inc (remote, August–November 2024), contributing to website migration documentation for AWS services. Earlier, he worked as an IT Support Engineer at MAS Holdings (2021–2023).'},
 {keys:['contact','email','hire','opportunity'],answer:'You can contact Bhagya at bhagyah75@gmail.com. He is interested in opportunities across applied AI, cybersecurity, IT infrastructure, cloud and technology engineering.'}
];
function localAnswer(q){const s=q.toLowerCase();const hit=knowledge.find(k=>k.keys.some(word=>s.includes(word)));return hit?hit.answer:'I can help explain Bhagya’s AI security research, Shopify e-commerce work, AWS internship, enterprise IT support and education. Try asking about one of those areas. For a detailed conversation, the live AI endpoint can be enabled by configuring the Vercel environment variable.';}
form.addEventListener('submit',async e=>{
 e.preventDefault();const q=input.value.trim();if(!q)return;input.value='';bubble(q,'user');const waiting=bubble('Thinking…','bot');
 try{const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q})});if(res.ok){const data=await res.json();waiting.textContent=data.reply||localAnswer(q);}else{waiting.textContent=localAnswer(q);}}
 catch{waiting.textContent=localAnswer(q);}
 messages.scrollTop=messages.scrollHeight;
});
// Personal interests: travel storytelling through The Wandering Frame, cricket as a seam bowler, and building ABC Ceylon.
