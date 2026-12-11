/* Portfolio interactions: lightweight, dependency-free and accessible. */
const skills = [
  ['Siemens Automation','PCS 7 (Single & Multi-Project Architecture); SIMATIC Manager; S7-400H (410-5H, 412, 416); S7-300 (312, 319); S7-1200/S7-1500; CFC/SFC Engineering; APL Standard Libraries; ES/OS Configuration; Redundant Systems Engineering','fa-microchip'],
  ['SCADA & HMI','WinCC 7.5/8.0/8.1; WinCC Advanced; WinCC Professional; WinCC Unified; OS Tagging & Graphics Development','fa-display'],
  ['Drives & Motor Control','SIMOCODE Pro; SINAMICS G120C/G120X; Soft Starters; STARTER Software','fa-gears'],
  ['Communication','Profinet; Profibus; MPI; Ethernet; MRP Ring Topology','fa-network-wired'],
  ['Reports, Compliance & AI Tools','SQL-Based Report Generation; SSRS Report Configuration; Pharma 21 CFR Part 11; Audit Trails & Data Logging; AI Tool Building; Workflow Automation','fa-chart-column'],
  ['Commissioning & Engineering','FAT/SAT Execution; DCS Commissioning; I/O Loop Checking; Panel Diagnostics; Electrical Wiring; AutoCAD; MS Office','fa-screwdriver-wrench']
];
const projects = [
  {title:'Pharmaceutical Vessel Automation',category:'process',industry:'D.D. Enterprises',image:'assets/images/projects/pharma-vessel/vessel-scada.jpg',icon:'fa-flask',url:'https://www.freelancer.in/portfolio-items/11210579-pharma-vessel-automation',overview:'Developed PLC logic and SCADA graphics, alarms, trends, and data logging for a pharmaceutical vessel automation project. Worked with batch process control and 21 CFR Part 11 compliance, SQL-based report generation, and supported FAT, SAT, and on-site/remote commissioning.',challenge:'Batch process control, compliant reporting and traceable operational data for pharmaceutical production.',solution:'PLC and SCADA engineering with alarms, trends, data logging, SQL reports, FAT/SAT and commissioning support.',stack:['S7-1500 / S7-1200','TIA Portal V19–V21','WinCC V8.0 / V8.1 / Unified'],role:'PLC logic, SCADA graphics, alarms, trends, data logging, compliance reporting and commissioning support.'},
  {title:'Boiler Automation System',category:'process',industry:'Hindustan Gum & Chemicals Ltd. via Cheema Boilers Ltd.',image:'assets/images/projects/industrial-boiler/boiler-tia-portal.jpg',icon:'fa-fire-burner',url:'https://www.freelancer.in/portfolio-items/11210546-industrial-boiler-automation',overview:'Developed and modified PLC logic for boiler control systems, designed SCADA graphics for monitoring and control, and executed on-site commissioning including I/O validation, diagnostics, and performance optimization.',challenge:'Reliable boiler monitoring and control with validated field I/O and stable process performance.',solution:'PLC logic modifications, SCADA graphics engineering, commissioning, diagnostics and performance optimization.',stack:['S7-1200 / S7-1500','TIA Portal V19–V20','WinCC Professional / Advanced'],role:'PLC development, SCADA design, I/O validation, diagnostics and on-site commissioning.'},
  {title:'Blast Furnace – Material Handling & Injection System',category:'process',industry:'Jindal Steel & Power Ltd., Angul',image:'assets/images/projects/blast-furnace-pcs7/blast-furnace-hmi.jpg',icon:'fa-industry',url:'https://www.freelancer.in/portfolio-items/11210568-blast-furnace-automation-pcs7',overview:'Performed PCS 7 DCS commissioning including I/O checking and loop verification, developed control logic using CFC/SFC, engineered SCADA (OS) graphics, and configured SIMOCODE Pro and SINAMICS VFDs. Implemented and validated MRP ring network redundancy.',challenge:'Commission a redundant blast-furnace material handling and injection control system with field verification and resilient networking.',solution:'PCS 7 DCS commissioning, CFC/SFC control logic, OS graphics, motor-control configuration and MRP ring redundancy validation.',stack:['Siemens PCS 7','SIMATIC Manager','S7-410-5H Redundant System','SIMOCODE','G120 VFDs'],role:'DCS commissioning, I/O and loop checking, control logic, OS graphics, drive configuration and network validation.'},
  {title:'WinCC Reporting System',category:'software',industry:'Industrial Software',visual:'reporting',icon:'fa-chart-pie',overview:'Configured reporting workflows that make plant data, production events and operational information easier to review and share.',challenge:'Turn operational data into clear, actionable reporting for engineering and production teams.',solution:'Structured WinCC reporting workflows around tags, alarms, trends and SQL-based data sources.',stack:['WinCC','SQL Server','Reporting'],role:'Reporting configuration, data workflow design and operational insight delivery.'},
  {title:'SQL Report Automation',category:'software',industry:'Industrial Software',visual:'database',icon:'fa-database',overview:'Automated report-generation workflows to reduce manual data handling and make production insights faster to access.',challenge:'Reduce repetitive reporting effort while retaining reliable data output.',solution:'Organized SQL-driven data retrieval, structured reports and repeatable delivery workflows.',stack:['SQL Server','SSRS','Automation'],role:'Database reporting, report configuration and workflow automation.'},
  {title:'User Management Tool',category:'software',industry:'Industrial Software',visual:'security',icon:'fa-user-shield',overview:'Developed a streamlined tool for controlled application administration and user-access management.',challenge:'Provide practical access administration with a clear, controlled workflow.',solution:'Created an application workflow focused on secure user administration and database-backed control.',stack:['C#','SQL Server','Security'],role:'Application logic, database integration and access-management workflow design.'}
];
const expertise = [
  ['PLC','Siemens S7-1200, S7-1500, logic design and commissioning','fa-microchip'],['SCADA','WinCC, visualization, alarming and reporting','fa-display'],['DCS','PCS7 concepts and process-oriented automation','fa-diagram-project'],['Networking','Profinet, Modbus TCP/IP and OPC connectivity','fa-network-wired'],['Databases','SQL Server and automated operational reporting','fa-database'],['Programming','PLC logic, HMI engineering and industrial software','fa-code']
];
document.querySelector('#skillsGrid').innerHTML = skills.map(([name,detail,icon], index) => {
  const technologies = detail.split(';').map(item => item.trim());
  return `<article class="skill-card skill-group" data-index="${String(index + 1).padStart(2, '0')}"><div class="skill-card-head"><span class="skill-icon"><i class="fa-solid ${icon}"></i></span><div><small>Capability ${String(index + 1).padStart(2, '0')}</small><h3>${name}</h3></div></div><div class="skill-tags">${technologies.map(technology => `<span>${technology}</span>`).join('')}</div></article>`;
}).join('');
const projectGrid = document.querySelector('#projectsGrid');
function renderProjects(filter='all') { const visible = projects.filter(project => filter === 'all' || project.category === filter); projectGrid.innerHTML = visible.map(project => { const media = project.image ? `<img src="${project.image}" loading="lazy" alt="${project.title} project visual">` : `<div class="software-visual visual-${project.visual}" aria-hidden="true"><i class="fa-solid ${project.icon}"></i><span>${project.stack[0]}</span><b></b><b></b><b></b></div>`; return `<article class="project-card reveal visible"><div class="project-image">${media}<span class="project-icon"><i class="fa-solid ${project.icon}"></i></span><span class="project-industry">${project.industry}</span></div><div class="project-body"><h3>${project.title}</h3><p>${project.overview}</p><div class="tags">${project.stack.map(item=>`<span>${item}</span>`).join('')}</div><div class="project-links"><button class="case-trigger" data-project="${projects.indexOf(project)}">Case study <i class="fa-solid fa-arrow-right"></i></button>${project.url ? `<a href="${project.url}" target="_blank" rel="noopener">Freelancer <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}</div></div></article>`; }).join(''); }
renderProjects();
const caseStudy = document.querySelector('#caseStudy'), caseContent = document.querySelector('#caseStudyContent');
document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => { document.querySelector('.filter-btn.active').classList.remove('active'); button.classList.add('active'); renderProjects(button.dataset.filter); }));
projectGrid.addEventListener('click', event => { const trigger = event.target.closest('.case-trigger'); if (!trigger) return; const project = projects[trigger.dataset.project]; caseContent.innerHTML = `<p class="eyebrow">${project.industry} / Case study</p><h2 id="caseTitle">${project.title}</h2><p class="case-lead">${project.overview}</p><div class="case-grid"><section><h3><i class="fa-solid fa-circle-exclamation"></i> Engineering challenge</h3><p>${project.challenge}</p></section><section><h3><i class="fa-solid fa-lightbulb"></i> Solution</h3><p>${project.solution}</p></section><section><h3><i class="fa-solid fa-screwdriver-wrench"></i> Responsibilities</h3><p>${project.role}</p></section><section><h3><i class="fa-solid fa-layer-group"></i> Technology stack</h3><div class="tags">${project.stack.map(item=>`<span>${item}</span>`).join('')}</div></section></div>${project.url ? `<a class="btn btn-primary" href="${project.url}" target="_blank" rel="noopener">View on Freelancer <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}`; caseStudy.showModal(); });
document.querySelector('.case-close').addEventListener('click', () => caseStudy.close());
caseStudy.addEventListener('click', event => { if (event.target === caseStudy) caseStudy.close(); });
document.querySelector('#expertiseGrid').innerHTML = expertise.map(([name,text,icon]) => `<article class="expertise-card"><i class="fa-solid ${icon}"></i><h3>${name}</h3><p>${text}</p></article>`).join('');
const header = document.querySelector('.site-header'), progress = document.querySelector('.scroll-progress'), backTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = `${(scrollY / max) * 100}%`; header.classList.toggle('scrolled',scrollY>20); backTop.classList.toggle('show',scrollY>500); }, {passive:true});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible'); if(entry.target.id==='skillsGrid') entry.target.querySelectorAll('.skill-bar span').forEach(bar=>bar.style.width=`${bar.dataset.value}%`); if(entry.target.classList.contains('stats-grid')) entry.target.querySelectorAll('.counter').forEach(countUp); observer.unobserve(entry.target);}}),{threshold:.15});
document.querySelectorAll('.reveal,#skillsGrid,.stats-grid').forEach(el=>observer.observe(el));
function countUp(el){const target=+el.dataset.target,start=performance.now(),duration=1200;const tick=now=>{const value=Math.min(target,Math.round((now-start)/duration*target));el.textContent=value;if(value<target)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
const words=['Industrial Automation Engineer','PLC & SCADA Specialist','Controls & Commissioning Professional']; let word=0,letter=0,deleting=false; const typing=document.querySelector('.typing'); function type(){const current=words[word];typing.textContent=current.slice(0,letter);if(!deleting&&letter++===current.length){deleting=true;setTimeout(type,1500);return}if(deleting&&letter--===0){deleting=false;word=(word+1)%words.length}setTimeout(type,deleting?38:70)}type();
const toggle=document.querySelector('.theme-toggle');toggle.addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');toggle.innerHTML=`<i class="fa-solid fa-${dark?'sun':'moon'}"></i>`;toggle.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`)});
const navToggle=document.querySelector('.nav-toggle'),navLinks=document.querySelector('.nav-links');navToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',open);navToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));
document.querySelector('#year').textContent=new Date().getFullYear();
const contactForm = document.querySelector('#contactForm');
const googleSheetsEndpoint = 'https://script.google.com/macros/s/AKfycbwCR_OpJHfFtWlfhv9Ok2N-D3gVKmvC8OmANSDsqH50mJpj-gQUL2K-GaABLpZ-3WPmrw/exec';
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  const button = contactForm.querySelector('button[type="submit"]');
  const formData = new FormData(contactForm);
  const message = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  };

  status.textContent = 'Sending your message…';
  button.disabled = true;

  const sheetRequest = fetch(googleSheetsEndpoint, {
    method: 'POST',
    mode: 'no-cors',
    // Apps Script receives the JSON string in e.postData.contents. Omitting a
    // non-simple Content-Type keeps this no-cors request browser-safe.
    body: JSON.stringify(message)
  }).catch(() => null);

  const emailRequest = fetch(contactForm.action, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' }
  });

  try {
    const emailResponse = await emailRequest;
    if (!emailResponse.ok) throw new Error('FormSubmit request failed');
    await sheetRequest;
    contactForm.reset();
    status.textContent = 'Thank you — your message has been sent successfully.';
  } catch {
    status.textContent = 'Message could not be sent. Please email Biswajit directly at biswajitpaikar5@gmail.com.';
  } finally {
    button.disabled = false;
  }
});
const chatPanel = document.querySelector('#chatPanel'), chatToggle = document.querySelector('.chat-toggle'), chatClose = document.querySelector('.chat-close'), chatForm = document.querySelector('#chatForm'), chatInput = document.querySelector('#chatInput'), chatMessages = document.querySelector('#chatMessages');
const chatAnswers = { projects: 'Biswajit has delivered automation work for pharmaceutical vessels, industrial boilers and blast furnace PCS 7 systems. Visit the Portfolio section to open each case study.', skills: 'His core skills include Siemens PCS 7, SIMATIC Manager, S7-1200/S7-1500, WinCC, CFC/SFC, SIMOCODE Pro, SINAMICS drives, Profinet and MRP ring topology.', contact: 'You can contact Biswajit at biswajitpaikar5@gmail.com or +91 97489 56375. The contact form saves enquiries to his Google Sheet and sends an email notification.', experience: 'Biswajit has been a Project Engineer at Cotmac Electronics Pvt. Ltd., Pune since September 2024.' };
function addChatMessage(text, role) { const message = document.createElement('div'); message.className = `chat-message ${role}`; message.textContent = text; chatMessages.append(message); chatMessages.scrollTop = chatMessages.scrollHeight; }
function answerChat(question) { const text = question.toLowerCase(); if (/project|portfolio|pharma|boiler|blast/.test(text)) return chatAnswers.projects; if (/skill|plc|scada|pcs|wincc|tia|technology/.test(text)) return chatAnswers.skills; if (/contact|email|phone|hire|message/.test(text)) return chatAnswers.contact; if (/experience|cotmac|work/.test(text)) return chatAnswers.experience; return 'I can help with Biswajit’s projects, skills, experience, or contact details. Try asking “What are his key skills?”'; }
function openChat() { chatPanel.hidden = false; chatToggle.setAttribute('aria-expanded', 'true'); chatInput.focus(); }
function closeChat() { chatPanel.hidden = true; chatToggle.setAttribute('aria-expanded', 'false'); chatToggle.focus(); }
chatToggle.addEventListener('click', () => chatPanel.hidden ? openChat() : closeChat()); chatClose.addEventListener('click', closeChat);
document.querySelectorAll('.chat-suggestions button').forEach(button => button.addEventListener('click', () => { const question = button.textContent; addChatMessage(question, 'user'); setTimeout(() => addChatMessage(answerChat(question), 'bot'), 220); }));
chatForm.addEventListener('submit', event => { event.preventDefault(); const question = chatInput.value.trim(); if (!question) return; addChatMessage(question, 'user'); chatInput.value = ''; setTimeout(() => addChatMessage(answerChat(question), 'bot'), 220); });
window.addEventListener('load',()=>document.querySelector('.loader').classList.add('hide'));
