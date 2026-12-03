import './styles.css';

const courses = [
  {code:'CS301',name:'Data Structures',teacher:'Dr. Priya Kumar',progress:78,color:'purple',initials:'DS'},
  {code:'CS302',name:'Database Systems',teacher:'Prof. Arjun Rao',progress:64,color:'blue',initials:'DB'},
  {code:'CS303',name:'Java Programming',teacher:'Ms. Nandhini S',progress:86,color:'orange',initials:'JV'},
  {code:'CS304',name:'Machine Learning',teacher:'Dr. Karthik M',progress:52,color:'green',initials:'ML'}
];
let tasks = [
  {id:1,title:'Submit Data Structures assignment',course:'Data Structures',due:'Today · 11:59 PM',tag:'Assignment',done:false},
  {id:2,title:'Review SQL normalization notes',course:'Database Systems',due:'Tomorrow · 9:00 AM',tag:'Study',done:false},
  {id:3,title:'Prepare Java practical record',course:'Java Programming',due:'Dec 06 · 2:00 PM',tag:'Practical',done:true}
];
const timetable = [
  ['09:00 AM','10:00 AM','Data Structures','Block A · Room 204','Lecture','purple'],
  ['10:15 AM','11:15 AM','Database Systems','Block C · Lab 02','Lab session','blue'],
  ['11:30 AM','12:30 PM','Java Programming','Block B · Room 108','Lecture','orange'],
  ['02:00 PM','03:00 PM','Machine Learning','Block A · Room 301','Tutorial','green']
];
let active = 'Overview', query = '';
const $ = (s,root=document) => root.querySelector(s);
const dateText = new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
const icon = {
  grid:'▦', book:'▤', task:'☷', calendar:'▦', chart:'↗', bell:'♧', plus:'＋', arrow:'↗',
  cap:'⌑', settings:'⚙', help:'?'
};
function taskMarkup(t){return `<div class="task-row ${t.done?'done':''}"><button class="check ${t.done?'checked':''}" data-task="${t.id}" aria-label="Toggle task">${t.done?'✓':''}</button><div class="task-copy"><b>${escapeHtml(t.title)}</b><small>${escapeHtml(t.course)} · ${escapeHtml(t.due)}</small></div><span class="tag ${t.tag.toLowerCase()}">${t.tag}</span></div>`}
function courseMarkup(c){return `<div class="course-row"><div class="course-icon ${c.color}">${c.initials}</div><div class="course-info"><div class="course-title"><b>${c.name}</b><small>${c.code}</small></div><small class="teacher">${c.teacher}</small><div class="progress"><i class="${c.color}" style="width:${c.progress}%"></i></div></div><span class="percent">${c.progress}%</span></div>`}
function scheduleMarkup(s){return `<div class="schedule-row"><div class="time"><b>${s[0]}</b><small>${s[1]}</small></div><i class="schedule-line ${s[5]}"></i><div class="schedule-copy"><b>${s[2]}</b><small>${s[3]}</small></div><span class="class-tag">${s[4]}</span></div>`}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 const filtered = courses.filter(c=>(c.name+' '+c.code+' '+c.teacher).toLowerCase().includes(query.toLowerCase()));
 const done = tasks.filter(t=>t.done).length;
 $('#app').innerHTML = `
 <aside class="sidebar" id="sidebar">
  <div class="brand"><span class="brand-mark">⌑</span><span>campus<span class="accent">flow</span></span><button class="close-menu" id="closeMenu">×</button></div>
  <div class="student"><div class="avatar">RA</div><div><b>Raasid Ahamed</b><small>Student · AI &amp; DS</small></div><span class="chevron">⌄</span></div>
  <div class="nav-label">WORKSPACE</div><nav>
   ${[['Overview','▦'],['My courses','▤'],['Assignments','☷'],['Timetable','▦']].map(([n,i])=>`<button class="nav-item ${active===n?'active':''}" data-nav="${n}"><span>${i}</span>${n}${n==='Assignments'?`<small>${tasks.filter(t=>!t.done).length}</small>`:''}</button>`).join('')}
  </nav>
  <div class="nav-label personal">PERSONAL</div><nav>
   <button class="nav-item ${active==='Progress'?'active':''}" data-nav="Progress"><span>↗</span>My progress</button>
   <button class="nav-item ${active==='Calendar'?'active':''}" data-nav="Calendar"><span>▦</span>Calendar</button>
  </nav>
  <div class="side-bottom"><div class="tip"><div class="tip-icon">✦</div><b>Keep your momentum</b><p>Small steps every day add up to big progress.</p><button id="tipButton">Study tips →</button></div>
   <button class="nav-item muted" data-toast="Settings are coming soon">⚙　Settings</button><button class="nav-item muted" data-toast="Help centre is coming soon">?　Help &amp; support</button>
   <div class="semester"><i></i> Semester 5 · 2026–27 <span>v1.0</span></div>
  </div>
 </aside>
 <button class="scrim" id="scrim"></button>
 <main class="main">
  <header class="topbar"><div class="crumb"><button id="openMenu">☰</button> Workspace <span>/</span> <b>${active}</b></div>
   <div class="top-actions"><label class="search">⌕ <input id="search" placeholder="Search courses..." value="${escapeHtml(query)}"><kbd>⌘ K</kbd></label><button class="bell" id="bell">♧<i></i></button><div class="mini-avatar">RA</div></div>
   <div class="notice hidden" id="notice"><b>Notifications</b><p>• Data Structures assignment is due today.</p><p>• Your weekly progress is ready.</p></div>
  </header>
  <div class="content">
   <section class="welcome"><div><div class="date">●　${dateText}</div><h1>${active==='Overview'?'Your learning space':active}, <em>Raasid.</em></h1><p>Make today count. You're doing better than you think.</p></div><button class="primary" id="addTask">＋ Add a task</button></section>
   ${active==='Overview'?`
   <section class="stats">
    ${stat('Attendance','92.4','%','↗ 2.4%','purple',92.4,'vs last month')}
    ${stat('Current CGPA','8.42',' / 10','↗ 0.18','blue',84.2,'this semester')}
    ${stat('Courses in progress','04','','Semester 5','orange',68,'active courses')}
    ${stat('Tasks completed',String(done).padStart(2,'0'),` / ${String(tasks.length).padStart(2,'0')}`,'↗ Keep it up','green',tasks.length?done/tasks.length*100:0,'your task list')}
   </section>
   <section class="dashboard">
    <article class="panel"><div class="panel-head"><div><small>YOUR SEMESTER</small><h2>My courses</h2></div><button class="link" data-nav="My courses">View all →</button></div><div>${courses.slice(0,3).map(courseMarkup).join('')}</div></article>
    <article class="panel"><div class="panel-head"><div><small>STAY ON TRACK</small><h2>Upcoming tasks</h2></div><button class="link" data-nav="Assignments">View all →</button></div><div>${tasks.slice(0,4).map(taskMarkup).join('')}</div><button class="add-link" id="addTask2">＋ Add another task</button></article>
    <article class="panel"><div class="panel-head"><div><small>YOUR DAY</small><h2>Today's schedule</h2></div><button class="link" data-nav="Timetable">Full timetable →</button></div><div>${timetable.map(scheduleMarkup).join('')}</div></article>
    <article class="panel focus"><div class="panel-head"><div><small>YOUR CONSISTENCY</small><h2>Weekly focus</h2></div><button class="link" data-nav="Progress">Details →</button></div>
     <div class="focus-total"><div><b>12.5 <small>hrs</small></b><span>↗ +18% this week</span></div><label>◎　Goal: 15 hrs</label></div>
     <div class="bars">${[['M',2.5],['T',1.8],['W',3.2],['T',2.1],['F',1.7],['S',3.8],['S',1.4]].map((d,i)=>`<div><i style="height:${d[1]/4*100}%" class="${i===5?'highlight':''}"></i><small>${d[0]}</small></div>`).join('')}</div><div class="chart-foot">● Study hours <span>Updated just now</span></div>
    </article>
   </section>`:
   active==='My courses'?`<section class="page-panel"><div class="panel-head"><div><small>SEMESTER 5</small><h2>All courses</h2></div><span class="muted">${filtered.length} courses</span></div><div class="course-grid">${filtered.map(c=>`<article class="course-card"><div class="course-icon ${c.color}">${c.initials}</div><small>${c.code}</small><h3>${c.name}</h3><p>${c.teacher}</p><div class="progress"><i class="${c.color}" style="width:${c.progress}%"></i></div><div class="card-bottom">${c.progress}% complete <button data-toast="Opening ${c.name}">Continue →</button></div></article>`).join('')}</div></section>`:
   active==='Assignments'?`<section class="page-panel"><div class="panel-head"><div><small>YOUR TO-DO LIST</small><h2>Assignments &amp; tasks</h2></div><span class="muted">${tasks.length} total</span></div>${tasks.map(taskMarkup).join('')}</section>`:
   active==='Timetable'?`<section class="page-panel"><div class="panel-head"><div><small>SEMESTER 5</small><h2>Weekly timetable</h2></div><span class="muted">Monday – Saturday</span></div>${timetable.map(scheduleMarkup).join('')}</section>`:
   `<section class="page-panel placeholder"><div class="placeholder-icon">${active==='Progress'?'↗':'▦'}</div><h2>${active==='Progress'?'Your progress at a glance':'Your academic calendar'}</h2><p>Your semester summary is available in the overview. Connect your college data to make this section more detailed.</p><button class="primary" data-nav="Overview">Back to overview →</button></section>`}
  </div>
  <footer>© 2026 CampusFlow <span>Built for better learning ✦</span><span>Need help? <a href="mailto:support@example.com">Contact support</a></span></footer>
 </main>
 <div class="modal hidden" id="modal"><form id="taskForm"><div class="modal-head"><div><small>STAY ORGANIZED</small><h2>Add a new task</h2></div><button type="button" id="closeModal">×</button></div><label for="taskTitle">Task title</label><input id="taskTitle" placeholder="e.g. Revise operating systems notes" required><div class="modal-actions"><button type="button" class="secondary" id="cancelModal">Cancel</button><button class="primary">＋ Add task</button></div></form></div>
 <div class="toast hidden" id="toast"></div>`;
 bind();
}
function stat(label,value,suffix,change,color,progress,foot){return `<article class="stat-card"><div class="stat-head">${label}<span class="stat-icon ${color}">${color==='purple'?'▦':color==='blue'?'⌑':color==='orange'?'▤':'✓'}</span></div><div class="stat-value">${value}<small>${suffix}</small></div><div class="stat-foot"><b>${change}</b><span>${foot}</span></div><div class="mini-progress ${color}"><i style="width:${progress}%"></i></div></article>`}
function showToast(message){const el=$('#toast');el.textContent=message;el.classList.remove('hidden');setTimeout(()=>el.classList.add('hidden'),2200)}
function bind(){
 document.querySelectorAll('[data-nav]').forEach(el=>el.addEventListener('click',()=>{active=el.dataset.nav;render()}));
 document.querySelectorAll('[data-toast]').forEach(el=>el.addEventListener('click',()=>showToast(el.dataset.toast)));
 document.querySelectorAll('[data-task]').forEach(el=>el.addEventListener('click',()=>{const t=tasks.find(x=>x.id===Number(el.dataset.task));t.done=!t.done;render()}));
 $('#search')?.addEventListener('input',e=>{query=e.target.value;if(active==='My courses'){const pos=e.target.selectionStart;render();$('#search').focus();$('#search').setSelectionRange(pos,pos)}});
 $('#addTask')?.addEventListener('click',openModal);$('#addTask2')?.addEventListener('click',openModal);
 $('#closeModal')?.addEventListener('click',closeModal);$('#cancelModal')?.addEventListener('click',closeModal);
 $('#modal')?.addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
 $('#taskForm')?.addEventListener('submit',e=>{e.preventDefault();const title=$('#taskTitle').value.trim();if(!title)return;tasks.unshift({id:Date.now(),title,course:'Personal task',due:'Added just now',tag:'Task',done:false});closeModal();render();showToast('Task added successfully')});
 $('#bell')?.addEventListener('click',()=>$('#notice').classList.toggle('hidden'));
 $('#tipButton')?.addEventListener('click',()=>showToast('Keep going — every study session counts!'));
 $('#openMenu')?.addEventListener('click',()=>{$('#sidebar').classList.add('open');$('#scrim').classList.add('show')});
 $('#closeMenu')?.addEventListener('click',closeMenu);$('#scrim')?.addEventListener('click',closeMenu);
}
function openModal(){$('#modal').classList.remove('hidden');$('#taskTitle').focus()}
function closeModal(){$('#modal').classList.add('hidden')}
function closeMenu(){$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show')}
render();
