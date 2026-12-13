'use strict';

const paths = {
  messages: '<path d="M21 11a7 7 0 0 1-7 7H8l-5 3v-5a7 7 0 0 1 4-12h7a7 7 0 0 1 7 7Z"/><path d="M8 11h.01m4 0h.01m4 0h.01" stroke-width="2.7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  call: '<path d="m8 3 3 5-2 2a13 13 0 0 0 5 5l2-2 5 3v3c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/>',
  shield: '<path d="M12 22c5-2 8-6 8-11V5l-8-3-8 3v6c0 5 3 9 8 11Z"/><path d="m8.5 12 2.4 2.4 4.6-4.6"/>',
  logo: '<path d="M12 2.5 21.5 8v8L12 21.5 2.5 16V8L12 2.5Z"/><path d="m7 13 3-3 2 2 5-5m-3 0h3v3M7 16h10"/>',
  today: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  spark: '<path d="M12 3c.8 5.1 3.9 8.2 9 9-5.1.8-8.2 3.9-9 9-.8-5.1-3.9-8.2-9-9 5.1-.8 8.2-3.9 9-9Z"/>',
  inbox: '<path d="M5 4h14l3 11v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4L5 4Z"/><path d="M2 15h6l2 3h4l2-3h6"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 1 0 14 0m-7 7v4m-3 0h6"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  refresh: '<path d="M20 8a8 8 0 1 0 .6 7M20 3v5h-5"/>',
  down: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.6 2.6L16 9"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  heart: '<path d="M20.5 5.5a4.8 4.8 0 0 0-6.8 0L12 7l-1.7-1.5a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.7a4.8 4.8 0 0 0 0-6.8Z"/>',
  moon: '<path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  wallet: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8h15m3 3h-5a2 2 0 0 0 0 4h5m-5-2h.01"/>',
  people: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/>',
  book: '<path d="M12 5v15M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1Z"/>',
  home: '<path d="m3 11 9-8 9 8m-16-2v12h14V9m-10 12v-7h6v7"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  cup: '<path d="M4 5h13v7a6 6 0 0 1-12 0V5m12 2h2a2 2 0 1 1 0 4h-2M3 21h18"/>',
  leaf: '<path d="M20 4C9 3 4 7 4 13a6 6 0 0 0 6 6c6 0 10-5 10-15ZM3 21l11-11"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-8l1-8Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',
  audio: '<path d="M4 9h4l5-4v14l-5-4H4Zm13 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  next: '<path d="m9 6 6 6-6 6"/>'
};

const tones = {
  mint: ['#245541','#D9F4E5'], violet: ['#4545F5','#DCD6FF'], blue: ['#2456A0','#E2EDFF'],
  amber: ['#795016','#FFF0D7'], pink: ['#963D65','#FCE4EF']
};
const pillars = [
  ['health','Health & Fitness','heart','mint','6,420 steps','of 8,000 steps today',80,'Your 08:00 waterfront walk is logged. Take a short walk after lunch to close most of the gap.'],
  ['sleep','Sleep & Recovery','moon','violet','7h 24m','of an 8h sleep goal',92,'You woke at 06:54. A consistent 23:00 bedtime would help you reach your eight-hour goal.'],
  ['work','Career & Productivity','target','blue','2 focus blocks','one planned for this morning',67,'The investor deck is the top priority. Your second focus block is reserved for the weekly metrics review.'],
  ['money','Money & Finance','wallet','amber','AED 640','remaining in weekly dining budget',64,'You have spent AED 360 of your AED 1,000 weekly dining budget. Utilities are due on Tuesday.'],
  ['relationships','Relationships','people','pink','2 check-ins','planned this week',50,'Maya confirmed dinner for 19:30. You also planned to call Omar on Sunday.'],
  ['learning','Learning & Growth','book','blue','35 min','of 60 min this week',58,'Your current course is Product Strategy. The next lesson takes about 15 minutes.'],
  ['home','Home & Environment','home','mint','2 of 3','weekly home routines complete',67,'The final home task this week is to order supplies. Your grocery list already has five items.'],
  ['travel','Travel & Experiences','compass','amber','1 trip','Abu Dhabi · 12 December',40,'The museum visit is booked for 11:00. Pick a lunch spot and check the drive time before you leave.'],
  ['nutrition','Food & Nutrition','cup','pink','1.2 L','of a 2 L hydration goal',60,'Your lunch plan is a chicken grain bowl. Keep a glass of water nearby for the afternoon.'],
  ['mind','Mindfulness','leaf','violet','5 min','of 10 min planned today',50,'You completed a five-minute breathing exercise. A short reset at 16:15 is available for approval.'],
  ['purpose','Purpose & Contribution','bolt','mint','1 hour','mentoring this month',50,'You have one mentoring session later this month. Bring feedback on the mentee’s portfolio.']
].map(([id,name,icon,tone,value,detail,progress,insight]) => ({id,name,icon,tone,value,detail,progress,insight}));
const schedule = [
  {id:'walk',time:'08:00',title:'Waterfront walk',meta:'Health & Fitness · 30 min',icon:'heart',tone:'mint'},
  {id:'deck',time:'10:30',title:'Investor deck review',meta:'Career & Productivity · 45 min',icon:'target',tone:'blue'},
  {id:'maya',time:'19:30',title:'Dinner with Maya',meta:'Relationships · DIFC',icon:'people',tone:'pink'}
];
const recommendations = [
  {id:'focus',time:'11:30',title:'Protect 45 minutes for deep work',description:'There’s a gap after your deck review. Use it to revise the story while the feedback is fresh.',task:'Deep work · Investor deck',meta:'Career & Productivity · 45 min',icon:'target',tone:'mint'},
  {id:'security',time:'13:00',title:'Schedule a digital security check',description:'Review an unfamiliar sign-in and a pending smart-camera update in the demo.',task:'Review digital security',meta:'Home & Environment · 10 min',icon:'shield',tone:'amber'},
  {id:'reset',time:'16:15',title:'Take a five-minute reset',description:'You’re halfway to your mindfulness goal. There’s room for a short breathing break before the evening.',task:'Mindfulness reset',meta:'Mindfulness · 5 min',icon:'leaf',tone:'violet'}
];
const securityCases = [
  {id:'account', title:'Unfamiliar email sign-in', event:'The sample account shows a successful sign-in from an unrecognized device at 07:42.',
    advice:'Open the provider’s app or website directly and review recent activity. If the sign-in was unauthorized, change the password, sign out other sessions, and enable two-factor authentication.',
    source:'https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account'},
  {id:'camera', title:'Smart camera update', event:'The sample front-door camera has a firmware update available.',
    advice:'Check for the update in the manufacturer’s app. Enable automatic updates if available and review who can access the camera feed.',
    source:'https://consumer.ftc.gov/articles/how-secure-your-home-security-cameras'},
  {id:'malware', title:'Possible malware on a laptop', event:'The sample laptop started redirecting browser tabs after a download.',
    advice:'Pause sensitive activity on that laptop. Update its trusted security software and run a scan. If the behavior persists, contact trusted technical support.',
    source:'https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it'}
];
const channels = {
  email:{name:'Email',icon:'mail',tone:'blue'},
  whatsapp:{name:'WhatsApp',icon:'messages',tone:'mint'},
  sms:{name:'Texts',icon:'messages',tone:'violet'},
  team:{name:'Team chat',icon:'people',tone:'pink'},
  calls:{name:'Calls',icon:'call',tone:'amber'}
};
const inbox = [
  {id:'maya',channel:'whatsapp',name:'Maya Hassan',time:'08:34',title:'Dinner at 19:30',unread:true,
    message:'Booked us a table for 19:30 in DIFC. I’ll send the pin later. Can you still make it?',
    draft:'Yes, 19:30 works. See you there!'},
  {id:'leila',channel:'email',name:'Leila Rahman',time:'08:22',title:'Investor deck ahead of the review',unread:true,priority:true,
    message:'Morning Alex. Can you send the latest LifeOS deck before our 10:30 review? I’d like to skim the traction slide first.',
    draft:'Morning Leila. I’ll send the updated deck before 10:30 and flag the traction slide.'},
  {id:'product',channel:'team',name:'Product team',time:'08:10',title:'Friday metrics are in',unread:true,
    message:'The metrics snapshot is ready. Activation is up three points this week. Can you check the chart before we add it to the deck?',
    draft:'Thanks for pulling this together. I’ll review the activation chart during the deck review.'},
  {id:'courier',channel:'sms',name:'Building concierge',time:'07:58',title:'Delivery confirmation',unread:true,priority:true,
    message:'Your delivery is due between 12:00 and 14:00. Can we leave it at reception if you’re out?',
    draft:'Yes, reception is fine. Thank you.'},
  {id:'omar',channel:'calls',name:'Omar Nasser',time:'07:46',title:'Missed call',unread:true,
    message:'One missed call this morning. Omar’s voicemail says he wants to confirm your Sunday catch-up.'},
  {id:'museum',channel:'email',name:'Museum visitor services',time:'Yesterday',title:'Abu Dhabi booking confirmed',
    message:'Your visit for 12 December is confirmed. Entry is at 11:00. You can present the booking from your phone.',
    draft:'Thank you. I’ve saved the booking details.'},
  {id:'noura',channel:'whatsapp',name:'Noura Ali',time:'Yesterday',title:'Mentoring session',
    message:'I’ve added two projects to my portfolio. Could we take a look at the second one when we meet?',
    draft:'Of course. Let’s start with the second project at our next session.'}
];
const initial = {
  done:{walk:true}, decisions:{}, notes:{}, securityReviewed:{}, inboxRead:{}, inboxReplies:{}, inboxCallbacks:{}, spoken:false,
  messages:[{role:'assistant',text:'Hi Alex. I can brief you on your day, check any lifestyle pillar, or explain a recommendation. What’s on your mind?'}]
};
const storageKey = 'lifeos-demo-v021';
let saved;
try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
let state = {...structuredClone(initial),...saved};
let current = 'today';
let inboxFilter = 'all';
let inboxQuery = '';
let toastTimer;
let recognition;
let voiceTimer;
let installEvent;
let draft = '';
let voiceMessage = '';
const main = document.querySelector('#main');
const dialog = document.querySelector('#sheet');
const views = [
  ['today','Today','today'],['one-touch','One Touch','messages'],['pillars','Pillars','grid'],
  ['assistant','Assistant','spark'],['approvals','Approvals','inbox']
];

function store() {
  try { localStorage.setItem(storageKey,JSON.stringify(state)); }
  catch { notify('Changes will last for this session only.'); }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
}
function tile(name,tone) {
  const [color,background] = tones[tone];
  return '<span class="tile" style="--tone:'+color+';--tile:'+background+'">'+icon(name)+'</span>';
}
function notify(text) {
  const box = document.querySelector('#toast');
  box.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.textContent = ''; },3200);
}
function dayPlan() {
  return schedule.concat(recommendations.filter(item => state.decisions[item.id] === 'approved')
    .map(item => ({...item,title:item.task}))).sort((a,b) => a.time.localeCompare(b.time));
}
function pending() {
  return recommendations.filter(item => !state.decisions[item.id]);
}
function navigation() {
  const counts = {approvals:pending().length,'one-touch':inbox.filter(isUnread).length};
  const markup = views.map(([id,title,glyph]) => {
    const count = counts[id];
    const label = id === 'approvals' ? 'pending' : 'unread';
    return '<button data-view="'+id+'"'+(current === id ? ' aria-current="page"' : '')+'>'+icon(glyph)+
      '<span>'+title+'</span>'+(count ? '<span class="nav-count" aria-label="'+count+' '+label+'">'+count+'</span>' : '')+'</button>';
  }).join('');
  document.querySelectorAll('nav').forEach(nav => { nav.innerHTML = markup; });
}
function topLine(label) {
  return '<div class="topline"><p class="date">'+label+'</p><div class="top-actions"><span class="demo">Demo V02.1</span>'+
    '<button class="icon-button" data-action="install" aria-label="Install LifeOS">'+icon('down')+'</button></div></div>';
}
function sectionHead(title,action='') {
  return '<div class="section-head"><h2>'+title+'</h2>'+action+'</div>';
}
function renderSchedule() {
  return '<div class="panel">'+dayPlan().map(item => {
    const done = !!state.done[item.id];
    return '<div class="briefrow"><time class="time">'+item.time+'</time>'+tile(item.icon,item.tone)+
      '<div><p class="item-title">'+item.title+'</p><p class="item-meta">'+item.meta+'</p></div>'+
      '<button class="check" data-action="complete" data-id="'+item.id+'" aria-pressed="'+done+
      '" aria-label="Complete '+item.title+'">'+icon(done ? 'check' : 'circle')+'</button></div>';
  }).join('')+'</div>';
}
function renderRecommendation(item,showDecision=false) {
  const decision = state.decisions[item.id];
  return '<article class="rec"><div class="rec-head">'+tile(item.icon,item.tone)+'<span class="label">Suggested · '+item.time+
    '</span></div><h3>'+item.title+'</h3><p>'+item.description+'</p><div class="rec-actions">'+
    (decision ? '<span class="badge">'+(decision === 'approved' ? 'Added to Today' : 'Dismissed')+'</span>'+
      (showDecision ? '<button class="quiet" data-action="undo" data-id="'+item.id+'">Undo</button>' : '') :
      '<button class="primary" data-action="approved" data-id="'+item.id+'">'+icon('check')+' Approve</button>'+
      '<button class="quiet" data-action="dismissed" data-id="'+item.id+'">Dismiss</button>')+'</div></article>';
}
function renderSecurityCard() {
  const count = securityCases.filter(item => !state.securityReviewed[item.id]).length;
  return '<section class="security-card panel" aria-labelledby="security-heading">'+tile('shield','amber')+
    '<div class="security-copy"><h2 id="security-heading">Digital Security</h2><p>'+
    (count ? count+' of '+securityCases.length+' demo alerts to review' : 'All demo alerts reviewed')+
    '</p></div><button class="secondary" data-action="security">Review</button></section>';
}
function renderToday() {
  const metrics = [pillars[0],pillars[1],pillars[3]].map(p =>
    '<button class="metric" data-action="pillar" data-id="'+p.id+'">'+tile(p.icon,p.tone)+'<b>'+p.value+'</b><small>'+p.name+'</small></button>').join('');
  return topLine('Saturday, 6 December · Dubai')+
    '<section class="hero" aria-labelledby="hero-title"><canvas id="orb" aria-hidden="true"></canvas><div class="hero-copy">'+
    '<p class="eyebrow">'+icon('spark')+' Your daily briefing</p><h1 id="hero-title">One life.<br><span>One intelligence.</span></h1>'+
    '<p>Good morning, Alex. Here’s what matters today.</p><button class="primary" data-action="brief">'+icon('mic')+' Brief me</button></div></section>'+
    '<div class="dashboard"><div class="stack"><section class="brief">'+sectionHead('Today’s plan',
      '<small class="badge">'+dayPlan().filter(item => state.done[item.id]).length+' / '+dayPlan().length+' complete</small>')+
    renderSchedule()+'</section>'+renderInboxCard()+'<section class="glance">'+sectionHead('Life at a glance',
      '<button class="quiet" data-view="pillars">All 11 pillars</button>')+'<div class="snapshot">'+metrics+'</div></section></div>'+
    '<div class="stack">'+renderSecurityCard()+'<section class="proactive">'+sectionHead('Proactive recommendations',pending().length ?
      '<span class="badge">'+pending().length+' pending</span>' : '')+
    (pending().map(item => renderRecommendation(item)).join('') ||
      '<p class="empty">You’re caught up. Review past decisions in <button class="quiet" data-view="approvals">Approvals</button>.</p>')+'</section></div></div>';
}
function pageTitle(eyebrow,title,description) {
  return topLine(eyebrow)+'<header class="page-title"><h1>'+title+'</h1><p>'+description+'</p></header>';
}
function isUnread(item) {
  return item.unread && !state.inboxRead[item.id];
}
function needsReply(item) {
  return item.priority && !state.inboxReplies[item.id]?.length;
}
function renderInboxCard() {
  const unread = inbox.filter(isUnread).length;
  return '<section class="one-touch-card panel" aria-labelledby="one-touch-heading">'+tile('messages','mint')+
    '<div class="security-copy"><h2 id="one-touch-heading">One Touch</h2><p>'+
    (unread ? unread+' unread across your inbox' : 'You’re up to date')+
    '</p></div><button class="secondary" data-view="one-touch">Open inbox</button></section>';
}
function inboxRows() {
  const query = inboxQuery.trim().toLowerCase();
  const matches = inbox.filter(item => {
    const inFilter = inboxFilter === 'all' || item.channel === inboxFilter ||
      (inboxFilter === 'priority' && needsReply(item));
    const searchable = [item.name,item.title,item.message,channels[item.channel].name].join(' ').toLowerCase();
    return inFilter && searchable.includes(query);
  });
  return matches.map(item => {
    const channel = channels[item.channel];
    const reply = state.inboxReplies[item.id]?.at(-1);
    const preview = reply ? 'You: '+reply : state.inboxCallbacks[item.id] ? 'Demo callback logged' : item.message;
    return '<button class="inbox-row" data-action="openThread" data-id="'+item.id+'">'+tile(channel.icon,channel.tone)+
      '<span class="inbox-row-copy"><span class="inbox-row-top"><strong>'+item.name+'</strong><time>'+item.time+'</time></span>'+
      '<span class="inbox-subject">'+item.title+'</span><span class="inbox-preview">'+escapeHtml(preview)+'</span>'+
      '<span class="inbox-meta">'+channel.name+(needsReply(item) ? ' <span class="priority-chip">Needs reply</span>' : '')+
      (isUnread(item) ? ' <span class="unread-label">Unread</span>' : '')+'</span></span></button>';
  }).join('') || '<p class="inbox-empty empty">No conversations match this view.</p>';
}
function inboxStatus() {
  const unread = inbox.filter(isUnread).length;
  const priority = inbox.filter(needsReply).length;
  return unread+' unread · '+priority+' awaiting a reply';
}
function renderOneTouch() {
  const filters = [['all','All'],['priority','Needs reply'],...Object.entries(channels).map(([id,channel]) => [id,channel.name])];
  return pageTitle('Communication','One Touch','Email, WhatsApp, texts, team chat, and calls in one inbox.')+
    '<a class="whatsapp-live" href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer">Open live WhatsApp Web &#8599;</a><div class="inbox-layout"><section class="panel inbox-panel" aria-label="Demo inbox"><header class="inbox-toolbar">'+
    '<div class="section-head"><h2>Inbox</h2><span class="badge" id="inbox-status">'+inboxStatus()+'</span></div>'+
    '<input type="search" id="inbox-search" class="note-field" placeholder="Search conversations" aria-label="Search conversations" value="'+escapeHtml(inboxQuery)+'">'+
    '<div class="inbox-filters" aria-label="Filter inbox">'+filters.map(([id,label]) =>
      '<button class="prompt" data-action="inboxFilter" data-id="'+id+'" aria-pressed="'+(inboxFilter === id)+'">'+label+'</button>').join('')+
    '</div></header><div id="inbox-rows">'+inboxRows()+'</div></section>'+
    '<aside class="panel inbox-brief"><span class="ai-mark">'+icon('spark')+'</span><h2>Inbox briefing</h2>'+
    '<p>Ask LifeOS what needs a reply first, or get a draft from inside a conversation.</p>'+
    '<button class="secondary" data-action="inboxBrief">'+icon('spark')+' Brief my inbox</button>'+
    '<p class="item-meta">Sample conversations and replies stay in this demo.</p></aside></div>';
}
function refreshInbox() {
  document.querySelector('#inbox-rows').innerHTML = inboxRows();
  document.querySelector('#inbox-status').textContent = inboxStatus();
  navigation();
}
function openThread(id) {
  const item = inbox.find(entry => entry.id === id);
  const channel = channels[item.channel];
  const replies = state.inboxReplies[id] || [];
  state.inboxRead[id] = true;
  store();
  refreshInbox();
  const followUp = item.channel === 'calls' ?
    '<div class="rec-actions"><button class="primary" data-action="inboxCallback" data-id="'+id+'"'+
    (state.inboxCallbacks[id] ? ' disabled' : '')+'>'+icon('call')+(state.inboxCallbacks[id] ? 'Demo callback logged' : 'Log demo callback')+'</button></div>' :
    '<form id="inbox-reply" data-id="'+id+'"><label for="reply-text">Reply</label><textarea class="note-field" id="reply-text" name="reply" maxlength="500" required placeholder="Write a demo reply…"></textarea>'+
    '<div class="rec-actions"><button type="submit" class="primary">'+icon('send')+' Send demo reply</button>'+
    '<button type="button" class="secondary" data-action="inboxDraft" data-id="'+id+'">'+icon('spark')+' Draft with LifeOS</button></div></form>';
  document.querySelector('[data-action=openThread][data-id="'+id+'"]')?.focus({preventScroll:true});
  sheet(item.name,'<p class="thread-channel">'+channel.name+' · '+item.time+'</p><h3 class="thread-subject">'+item.title+'</h3>'+
    '<div class="thread-log"><p class="bubble" aria-label="From '+item.name+'">'+item.message+'</p>'+
    replies.map(reply => '<p class="bubble user" aria-label="Your demo reply">'+escapeHtml(reply)+'</p>').join('')+'</div>'+followUp);
  const log = dialog.querySelector('.thread-log');
  log.scrollTop = log.scrollHeight;
}
function renderPillars() {
  return pageTitle('Life overview','Your 11 pillars','Explore what’s happening across the different parts of your life.')+
    '<div class="pillar-grid">'+pillars.map(p => '<button class="pillar" data-action="pillar" data-id="'+p.id+
    '" style="--tone:'+tones[p.tone][0]+'"><div class="pillar-top">'+tile(p.icon,p.tone)+icon('next')+'</div><h2>'+
    p.name+'</h2><span class="value">'+p.value+'</span><p>'+p.detail+'</p>'+
    '<div class="progress" aria-hidden="true"><span style="width:'+p.progress+'%"></span></div></button>').join('')+'</div>';
}
function renderApprovals() {
  const reviewed = recommendations.filter(item => state.decisions[item.id]);
  return pageTitle('Action center','Approvals','Review suggested actions before they’re added to your demo plan.')+
    '<div class="stack page-list"><section>'+sectionHead('Awaiting approval','<span class="badge">'+pending().length+'</span>')+
    (pending().map(item => renderRecommendation(item)).join('') || '<p class="empty">There are no pending requests.</p>')+
    '</section>'+(reviewed.length ? '<section>'+sectionHead('Reviewed')+reviewed.map(item => renderRecommendation(item,true)).join('')+'</section>' : '')+'</div>';
}
const prompts = ['What’s on today?', 'How did I sleep?', 'Why the focus block?', 'How’s my budget?'];
function renderAssistant() {
  return pageTitle('Personal intelligence','Assistant','Talk or type to explore your day with LifeOS.')+
    '<div class="chat-card"><div class="chat-head"><div class="chat-id"><span class="ai-mark">'+icon('spark')+
    '</span><div><h2>LifeOS</h2><small>Simulated assistant</small></div></div>'+
    '<button class="icon-button" data-action="audio" aria-pressed="'+state.spoken+'" aria-label="Read replies aloud" title="Read replies aloud">'+icon('audio')+'</button></div>'+
    '<div class="chat-log" role="log" aria-label="Conversation">'+state.messages.map(message => '<p class="bubble '+message.role+
    '" aria-label="'+(message.role === 'user' ? 'You' : 'LifeOS')+'">'+escapeHtml(message.text)+'</p>').join('')+'</div>'+
    '<div class="prompt-list">'+prompts.map((prompt,i) => '<button class="prompt" data-action="prompt" data-id="'+i+'">'+prompt+'</button>').join('')+'</div>'+
    '<form class="composer" id="ask"><button type="button" class="icon-button voice'+(recognition ? ' listening' : '')+
    '" data-action="voice" aria-label="'+(recognition ? 'Stop listening' : 'Speak to LifeOS')+'">'+icon(recognition ? 'stop' : 'mic')+
    '</button><input name="question" aria-label="Message LifeOS" autocomplete="off" maxlength="300" placeholder="Ask LifeOS…" value="'+escapeHtml(draft)+
    '"><button type="submit" class="primary" aria-label="Send message">'+icon('send')+'</button></form>'+
    '<p class="voice-status" role="status">'+escapeHtml(voiceMessage || 'Tap the microphone to speak, or use keyboard dictation.')+'</p></div>';
}
function render() {
  navigation();
  main.innerHTML = ({today:renderToday,'one-touch':renderOneTouch,pillars:renderPillars,assistant:renderAssistant,approvals:renderApprovals}[current])();
  if (current === 'today') drawOrb();
  if (current === 'assistant') {
    const log = document.querySelector('.chat-log');
    log.scrollTop = log.scrollHeight;
  }
}
function show(view, updateUrl=true) {
  if (!views.some(([id]) => id === view)) view = 'today';
  if (view !== 'assistant') stopVoice();
  if (dialog.open) dialog.close();
  const changed = view !== current;
  current = view;
  if (changed && updateUrl) history.pushState(null,'','#'+view);
  render();
  if (changed) {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
}
function sheet(title,content) {
  dialog.innerHTML = '<div class="section-head"><h2 id="sheet-title">'+title+
    '</h2><form method="dialog"><button class="icon-button" aria-label="Close">'+icon('close')+'</button></form></div>'+content;
  if (!dialog.open) dialog.showModal();
}
function openPillar(id) {
  const p = pillars.find(pillar => pillar.id === id);
  const notes = state.notes[id] || [];
  sheet(p.name,'<p><strong>'+p.value+'</strong> · '+p.detail+'</p><p>'+p.insight+'</p>'+
    (notes.length ? '<ul class="notes">'+notes.map(note => '<li>'+escapeHtml(note)+'</li>').join('')+'</ul>' : '')+
    '<form id="note" data-id="'+id+'"><label for="note-text">Add a check-in</label><textarea class="note-field" id="note-text" name="note" maxlength="240" required placeholder="How is this going today?"></textarea>'+
    '<div class="rec-actions"><button class="primary" type="submit">Save check-in</button>'+
    (id === 'home' ? '<button class="secondary" type="button" data-action="security">Digital Security</button>' : '')+
    '<button class="quiet" type="button" data-action="askPillar" data-id="'+id+'">Ask LifeOS</button></div></form>');
}
function openSecurity() {
  sheet('Digital Security','<p>Practice responding to sample alerts. This demo uses simulated account and device activity.</p>'+
    securityCases.map(item => {
      const reviewed = !!state.securityReviewed[item.id];
      return '<article class="security-case"><h3>'+item.title+'</h3><p>'+item.event+'</p><p>'+item.advice+
        '</p><div class="rec-actions"><button class="secondary" data-action="securityReview" data-id="'+item.id+
        '" aria-pressed="'+reviewed+'" aria-label="Reviewed: '+item.title+'">'+icon(reviewed ? 'check' : 'circle')+
        (reviewed ? 'Reviewed' : 'Mark reviewed')+'</button><a class="source-link" href="'+item.source+
        '" target="_blank" rel="noopener noreferrer">FTC guidance</a></div></article>';
    }).join(''));
}
function installSheet() {
  sheet('Install LifeOS','<p>On iPhone, open this demo’s HTTPS address in Safari.</p><ol><li>Open the Share menu.</li><li>Tap <strong>Add to Home Screen</strong>.</li><li>Turn on <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>.</li></ol>'+
    '<p>Launch LifeOS from the mint icon on your Home Screen.</p><div class="rec-actions">'+
    '<button class="secondary" data-action="share">Share this link</button><button class="quiet" data-action="reset">Reset demo</button></div>');
}
function answer(question) {
  const q = question.toLowerCase();
  if (/one touch|inbox|whatsapp|messages|missed calls|email|texts/.test(q) && !/hacked|sign.in|phishing|malware/.test(q)) {
    const priority = inbox.filter(needsReply);
    const calls = inbox.filter(item => item.channel === 'calls' && !state.inboxCallbacks[item.id]);
    return 'One Touch has '+inboxStatus()+'.'+
      (priority.length ? '\nSuggested reply order\n'+priority.map(item => item.name+' · '+item.title).join('\n') : '')+
      (calls.length ? '\nMissed call to follow up · '+calls.map(item => item.name).join(', ') : '')+
      '\nOpen One Touch to review the conversations.';
  }
  if (/\b(security|cyber|iot|virus|malware|hacks?|hacked|router|phishing)\b|smart.?home|smart camera|unfamiliar.*sign.in/.test(q)) {
    const remaining = securityCases.filter(item => !state.securityReviewed[item.id]).length;
    const match = /virus|malware|laptop/.test(q) ? securityCases[2] :
      /camera|iot|smart.?home|router/.test(q) ? securityCases[1] :
      /account|sign.in|hacked/.test(q) ? securityCases[0] : null;
    return (match ? match.advice+' ' : '')+'Today’s Digital Security card has '+remaining+' of 3 simulated alerts left to review. It covers an unfamiliar sign-in, a smart camera update, and possible malware.';
  }
  if (/why.*(focus|deep work)|recommend/.test(q)) {
    const decision = state.decisions.focus;
    return 'Your deck review ends at 11:15 and the sample calendar is free at 11:30. I suggested a 45-minute follow-up while the feedback is fresh. '+(decision === 'approved' ? 'That block is on Today’s plan.' : decision === 'dismissed' ? 'You dismissed it. You can undo that from Approvals.' : 'You can approve it in Approvals to add it to Today.');
  }
  if (/\bapprove\b|\bdismiss\b/.test(q)) return 'Open Approvals to review the suggested time and approve or dismiss it. I’ll reflect your decision in Today’s plan.';
  if (/brief|what.s on|today.s plan|schedule|agenda|my day/.test(q)) {
    const plan = dayPlan().filter(item => !state.done[item.id]);
    return plan.length ? 'Here’s what’s left on your Dubai schedule today.\n'+plan.map(item => item.time+' · '+item.title).join('\n')+
      (pending().length ? '\nYou also have '+pending().length+' recommendations awaiting approval.' : '') : 'You’ve completed everything on Today’s plan.';
  }
  const keywords = [/health|fitness|walk|steps/,/sleep|bedtime|recovery/,/career|work|deck|productiv/,/money|budget|finance|spend/,/relationship|maya|omar/,/learning|course|lesson/,/home|house|grocer/,/travel|trip|museum/,/food|nutrition|water|lunch/,/mindfulness|breath|reset/,/purpose|mentor|contribution/];
  const explicit = pillars.find(p => q.includes(p.name.toLowerCase()));
  const p = explicit || pillars[keywords.findIndex(pattern => pattern.test(q))];
  if (p) {
    const notes = state.notes[p.id] || [];
    return p.value+' · '+p.detail+'. '+p.insight+(notes.length ? '\nLatest check-in: '+notes.at(-1) : '');
  }
  if (/hello|^hi\b|^hey\b/.test(q)) return 'Hi Alex. Want a daily briefing or an update on one of your pillars?';
  return 'I can help with your demo schedule, recommendations, sleep, spending, and the rest of your lifestyle pillars. Try “What’s on today?” or ask about a pillar by name.';
}
function speak(text) {
  if (!('speechSynthesis' in window)) { notify('Read-aloud is unavailable in this browser.'); return; }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = .95;
  utterance.onerror = event => {
    if (!['interrupted','canceled'].includes(event.error)) notify('Read-aloud is unavailable. Your reply is in the chat.');
  };
  speechSynthesis.speak(utterance);
}
function send(text, read=false, focusTarget='') {
  const question = text.trim().slice(0,300);
  if (!question) return;
  const reply = answer(question);
  state.messages.push({role:'user',text:question},{role:'assistant',text:reply});
  state.messages = state.messages.slice(-40);
  draft = '';
  store();
  render();
  if (focusTarget) document.querySelector(focusTarget)?.focus({preventScroll:true});
  if (read || state.spoken) speak(reply);
}
function voiceUI(message) {
  voiceMessage = message;
  const status = document.querySelector('.voice-status');
  const button = document.querySelector('.composer .voice');
  if (!button || !status) return;
  status.textContent = message;
  button.classList.toggle('listening',!!recognition);
  button.setAttribute('aria-label',recognition ? 'Stop listening' : 'Speak to LifeOS');
  button.innerHTML = icon(recognition ? 'stop' : 'mic');
}
function stopVoice(message='') {
  const session = recognition;
  recognition = undefined;
  clearTimeout(voiceTimer);
  if (session) session.abort();
  voiceUI(message);
}
function startVoice() {
  if (recognition) { stopVoice('Listening stopped.'); return; }
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fallback = 'You can type or use the microphone on your iPhone keyboard.';
  if (!Recognition) { voiceUI('In-app speech recognition is unavailable here. '+fallback); return; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const session = new Recognition();
  session.lang = 'en-US';
  session.onresult = event => {
    if (recognition !== session) return;
    const transcript = event.results[0][0].transcript;
    clearTimeout(voiceTimer);
    recognition = undefined;
    voiceUI('Voice message transcribed.');
    send(transcript,true,'.composer .voice');
  };
  session.onerror = () => {
    if (recognition === session) stopVoice('Voice input couldn’t start or finish. '+fallback);
  };
  session.onend = () => {
    if (recognition === session) stopVoice('No speech captured. '+fallback);
  };
  recognition = session;
  try {
    session.start();
    voiceUI('Listening… Tap again to stop.');
    voiceTimer = setTimeout(() => stopVoice('Listening timed out. '+fallback),13000);
  } catch {
    stopVoice('Voice input is unavailable. '+fallback);
  }
}
function drawOrb() {
  const canvas = document.querySelector('#orb');
  if (!canvas?.clientWidth) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const density = Math.min(devicePixelRatio,2);
  canvas.width = width*density;
  canvas.height = height*density;
  const ctx = canvas.getContext('2d');
  ctx.scale(density,density);
  const x = width*.52;
  const y = height*.5;
  const radius = Math.min(height*.40,width*.41);
  const glow = ctx.createRadialGradient(x,y,0,x,y,radius*1.55);
  glow.addColorStop(0,'#38e4b536');
  glow.addColorStop(.55,'#39d6c11b');
  glow.addColorStop(1,'#39d6c100');
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,width,height);
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(-.31);
  for (let orbit=0;orbit<3;orbit++) {
    ctx.strokeStyle = ['#8affd63d','#65dabe31','#88cddd25'][orbit];
    ctx.setLineDash(orbit === 2 ? [2,5] : []);
    ctx.beginPath();
    ctx.ellipse(0,0,radius*(1.12+orbit*.22),radius*(.29+orbit*.16),orbit*.26,0,Math.PI*2);
    ctx.stroke();
  }
  ctx.restore();

  const body = ctx.createRadialGradient(x-radius*.35,y-radius*.45,4,x,y,radius);
  body.addColorStop(0,'#3bd6bd22');
  body.addColorStop(.85,'#26818438');
  body.addColorStop(1,'#85ffcf40');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x,y,radius,0,Math.PI*2);
  ctx.fill();
  for (let i=0;i<1850;i++) {
    const axial = 1 - 2*(i+.5)/1850;
    const radial = Math.sqrt(1-axial*axial);
    const angle = i*2.39996323;
    const horizontal = radial*Math.cos(angle);
    const depth = radial*Math.sin(angle);
    const rotatedY = axial*.91-depth*.415;
    const face = axial*.415+depth*.91;
    const strand = Math.sin(10*rotatedY+3*horizontal+2*face) > .63;
    ctx.fillStyle = face > 0 ? (strand ? '#acffecc4' : '#6be8ce69') : '#37a9ad23';
    const size = strand && face > 0 ? 1.35 : .8;
    ctx.fillRect(x+horizontal*radius,y+rotatedY*radius,size,size);
  }
  for (let i=1;i<59;i++) {
    const theta = i*2.39996323;
    const distance = radius*(1.03+((i*17)%31)/38);
    const sx = x+Math.cos(theta)*distance;
    const sy = y+Math.sin(theta)*distance*.76;
    ctx.fillStyle = i%9 ? '#6adbb870' : '#b4ffdebf';
    ctx.fillRect(sx,sy,i%9 ? 1 : 2,i%9 ? 1 : 2);
  }
  ctx.strokeStyle = '#9dffd349';
  ctx.beginPath();
  ctx.arc(x,y,radius,0,Math.PI*2);
  ctx.stroke();
}

const actions = {
  complete(id) {
    state.done[id] = !state.done[id];
    store();
    render();
    document.querySelector('[data-action=complete][data-id="'+id+'"]')?.focus({preventScroll:true});
  },
  approved(id) {
    state.decisions[id] = 'approved';
    store();
    render();
    main.focus({preventScroll:true});
    notify('Added to Today’s plan.');
  },
  dismissed(id) {
    state.decisions[id] = 'dismissed';
    store();
    render();
    main.focus({preventScroll:true});
    notify('Recommendation dismissed.');
  },
  undo(id) {
    delete state.decisions[id];
    delete state.done[id];
    store();
    render();
    document.querySelector('[data-action=approved][data-id="'+id+'"]')?.focus({preventScroll:true});
    notify('Recommendation returned to Approvals.');
  },
  inboxFilter(id) {
    inboxFilter = id;
    document.querySelectorAll('[data-action=inboxFilter]').forEach(button =>
      button.setAttribute('aria-pressed',button.dataset.id === id));
    refreshInbox();
  },
  openThread,
  inboxBrief() {
    show('assistant');
    send('Brief me on my One Touch inbox.');
  },
  inboxDraft(id) {
    const field = document.querySelector('#reply-text');
    if (field.value.trim()) {
      field.focus();
      field.select();
      notify('Your draft is already open.');
      return;
    }
    field.value = inbox.find(item => item.id === id).draft;
    field.focus();
  },
  inboxCallback(id) {
    state.inboxCallbacks[id] = true;
    store();
    openThread(id);
  },
  security:openSecurity,
  securityReview(id) {
    state.securityReviewed[id] = !state.securityReviewed[id];
    store();
    render();
    openSecurity();
    dialog.querySelector('[data-id="'+id+'"]').focus();
  },
  pillar:openPillar,
  askPillar(id) {
    const p = pillars.find(pillar => pillar.id === id);
    show('assistant');
    send('Tell me about '+p.name+'.');
  },
  brief() {
    show('assistant');
    send('Brief me on today.',true);
  },
  prompt(id) { send(prompts[Number(id)],false,'.prompt[data-id="'+id+'"]'); },
  voice:startVoice,
  audio() {
    if (!('speechSynthesis' in window)) { notify('Read-aloud is unavailable in this browser.'); return; }
    state.spoken = !state.spoken;
    store();
    document.querySelector('[data-action=audio]').setAttribute('aria-pressed',state.spoken);
    if (state.spoken) {
      stopVoice();
      speak(state.messages.filter(message => message.role === 'assistant').at(-1).text);
    } else speechSynthesis.cancel();
  },
  async install() {
    if (installEvent) {
      const event = installEvent;
      installEvent = undefined;
      await event.prompt();
      return;
    }
    installSheet();
  },
  async share() {
    const url = new URL(location.href);
    url.hash = '';
    try {
      if (navigator.share) await navigator.share({url:url.href,title:'LifeOS Demo V02.1'});
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url.href);
        dialog.close();
        notify('Link copied.');
      } else throw new Error('Clipboard unavailable');
    } catch (error) {
      if (error.name !== 'AbortError') {
        sheet('Share LifeOS','<label for="share-url">Copy this address</label><input class="note-field" id="share-url" readonly value="'+escapeHtml(url.href)+'">');
        document.querySelector('#share-url').select();
      }
    }
  },
  reset() {
    sheet('Reset demo?','<p>This clears demo conversations, check-ins, tasks and decisions on this device.</p>'+
      '<div class="rec-actions"><button class="primary" data-action="resetConfirmed">Reset demo</button><button class="quiet" data-action="install">Cancel</button></div>');
  },
  resetConfirmed() {
    state = structuredClone(initial);
    draft = '';
    inboxFilter = 'all';
    inboxQuery = '';
    stopVoice();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    store();
    show('today');
    notify('Demo reset.');
  }
};

document.querySelector('.rail').insertAdjacentHTML('beforeend','<button class="icon-button mobile-only" data-action="install" aria-label="Install LifeOS">'+icon('down')+'</button>');
document.querySelectorAll('[data-icon]').forEach(marker => { marker.innerHTML = icon(marker.dataset.icon); });
document.addEventListener('click',event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.view) {
    if (button.dataset.view !== current) show(button.dataset.view);
  } else if (button.dataset.action) {
    actions[button.dataset.action](button.dataset.id);
  }
});
document.addEventListener('input',event => {
  if (event.target.name === 'question') draft = event.target.value;
  if (event.target.id === 'inbox-search') {
    inboxQuery = event.target.value;
    document.querySelector('#inbox-rows').innerHTML = inboxRows();
  }
});
document.addEventListener('submit',event => {
  if (event.target.id === 'ask') {
    event.preventDefault();
    if (recognition) stopVoice();
    send(event.target.elements.question.value,false,'.composer input');
  }
  if (event.target.id === 'inbox-reply') {
    event.preventDefault();
    const id = event.target.dataset.id;
    const reply = event.target.elements.reply.value.trim();
    if (!reply) return;
    state.inboxReplies[id] = [...(state.inboxReplies[id] || []).slice(-19),reply];
    store();
    openThread(id);
    document.querySelector('#reply-text').focus();
  }
  if (event.target.id === 'note') {
    event.preventDefault();
    const id = event.target.dataset.id;
    const note = event.target.elements.note.value.trim();
    if (!note) return;
    state.notes[id] = [...(state.notes[id] || []).slice(-9),note];
    store();
    openPillar(id);
    document.querySelector('#note-text').focus();
  }
});
window.addEventListener('resize',drawOrb);
function locationView() {
  if (location.hash) return location.hash.slice(1);
  return document.body.dataset.startView || 'today';
}
window.addEventListener('popstate',() => show(locationView(),false));
window.addEventListener('beforeinstallprompt',event => {
  event.preventDefault();
  installEvent = event;
});
show(locationView(),false);
if ('serviceWorker' in navigator) window.addEventListener('load',() => {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('LifeOS offline setup:',error));
});
