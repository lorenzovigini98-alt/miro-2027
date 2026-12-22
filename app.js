(function(){
  'use strict';

  var STORE_KEY='pedLinkedin2027.v1';
  var ICON={
    home:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8"/><path d="M5.3 9.5V21h13.4V9.5"/><path d="M9.2 21v-5.7h5.6V21"/></svg>',
    ideas:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.6 15.2A6.5 6.5 0 1 1 15.4 15.2C14.7 15.8 14.4 16.5 14.4 17.2h-4.8c0-.7-.3-1.4-1-2Z"/></svg>',
    approved:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8 14.4 4l2.5-.2.7 2.4 1.9 1.7-.8 2.4.8 2.4-1.9 1.7-.7 2.4-2.5-.2L12 21.2 9.6 20l-2.5.2-.7-2.4-1.9-1.7.8-2.4-.8-2.4 1.9-1.7.7-2.4 2.5.2L12 2.8Z"/><path d="m8.7 12.4 2.1 2.1 4.5-4.7"/></svg>',
    results:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    menu:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
    user:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.7-3.6 3.4-5.5 7.2-5.5s6.5 1.9 7.2 5.5"/></svg>',
    mic:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3M9 21h6"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></svg>',
    check:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>',
    square:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="3"/></svg>',
    close:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    trash:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6.5 7 .8 13h9.4l.8-13"/><path d="M10 11v5M14 11v5"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowUp:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    sparkles:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3Z"/><path d="m18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/></svg>',
    copy:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v9A2.5 2.5 0 0 0 6.5 18H8"/></svg>',
    external:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/></svg>',
    send:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 3-7.2 18-4-8.8L1 8.2 21 3Z"/><path d="M10 12.2 21 3"/></svg>',
    download:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></svg>',
    reset:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.2 5.5"/><path d="M4 4v7h7"/></svg>',
    lightbulb:'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.6 15.2A6.5 6.5 0 1 1 15.4 15.2C14.7 15.8 14.4 16.5 14.4 17.2h-4.8c0-.7-.3-1.4-1-2Z"/></svg>',
    trend:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 5-5 4 3 7-8"/><path d="M15 7h4v4"/></svg>'
  };

  var NAV=[
    {id:'piano',label:'Piano 2027',icon:'home'},
    {id:'idee',label:'Idee',icon:'ideas'},
    {id:'approvati',label:'Approvati',icon:'approved'},
    {id:'risultati',label:'Risultati',icon:'results'}
  ];

  function uid(prefix){return prefix+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
  function defaultState(){
    var now=Date.now();
    return {
      version:1,
      posts:[{
        id:'post-1',n:1,week:1,month:'Gennaio 2027',title:'Trend Tech 2027',category:'Strategia',day:'Giovedì',time:'09:15',status:'approved',platform:'LinkedIn',
        excerpt:'Analisi dei nuovi trend AI & personal branding nel 2027. Hook pronto per la pubblicazione.',
        body:'Nel 2027 l’AI non sarà più un vantaggio competitivo: sarà il punto di partenza. Ecco i 3 trend che stanno cambiando il personal branding e come trasformarli in contenuti che le persone vogliono davvero leggere.\n\n1. Contenuti human-first: l’esperienza personale batte l’output generico.\n2. Micro case study: numeri concreti, lezioni semplici.\n3. Costanza editoriale: un’idea forte a settimana vale più di dieci post improvvisati.\n\nQuale di questi vedi già succedere sul tuo feed?',
        checklist:{text:true,graphic:true,scheduled:false},publishedAt:null
      }],
      ideas:[
        {id:'idea-1',title:'AI e produttività: 3 workflow reali',note:'Raccontare cosa uso davvero ogni giorno e quanto tempo mi fa risparmiare.',createdAt:now-1000*60*90},
        {id:'idea-2',title:'Dietro le quinte di un post che ha funzionato',note:'Mostrare bozza, grafica e modifiche: il processo è più interessante del risultato perfetto.',createdAt:now-1000*60*60*26},
        {id:'idea-3',title:'5 errori che eviterei se ricominciassi da zero',note:'Formato lista breve, tono diretto, esperienza personale.',createdAt:now-1000*60*60*50},
        {id:'idea-4',title:'La regola delle 52 idee',note:'Un post a settimana per un anno: come tengo il backlog senza farmi bloccare.',createdAt:now-1000*60*60*74}
      ],
      kpis:{impressions:24500,engagement:8.4,followers:120},
      analytics:{
        trend:[
          {label:'Lug',value:8200},{label:'Ago',value:10600},{label:'Set',value:12900},
          {label:'Ott',value:15800},{label:'Nov',value:19800},{label:'Dic',value:24500}
        ],
        formats:[
          {name:'Carosello',value:11.2},{name:'Video breve',value:9.8},{name:'Testo',value:8.4},{name:'Immagine',value:6.9}
        ]
      }
    };
  }

  var state=loadState();
  var currentView='piano';
  var homeTab='piano';
  var deferredInstall=null;
  var recognition=null;
  var listening=false;
  var toastTimer=null;

  function loadState(){
    try{
      var raw=localStorage.getItem(STORE_KEY);
      if(!raw)return defaultState();
      var obj=JSON.parse(raw);
      if(!obj||obj.version!==1||!Array.isArray(obj.posts)||!Array.isArray(obj.ideas))return defaultState();
      if(!obj.kpis)obj.kpis={impressions:0,engagement:0,followers:0};
      if(!obj.analytics)obj.analytics=defaultState().analytics;
      return obj;
    }catch(err){return defaultState()}
  }
  function saveState(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state))}catch(err){}}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}
  function icon(name){return ICON[name]||''}
  function plannedPosts(){return state.posts.filter(function(p){return p.status==='approved'||p.status==='published'})}
  function approvedQueue(){return state.posts.filter(function(p){return p.status==='approved'}).sort(function(a,b){return a.week-b.week||a.n-b.n})}
  function publishedPosts(){return state.posts.filter(function(p){return p.status==='published'}).sort(function(a,b){return b.week-a.week})}
  function weekPost(){
    var q=approvedQueue();
    if(q.length)return q[0];
    var pub=publishedPosts();
    return pub.length?pub[pub.length-1]:null;
  }
  function monthForWeek(week){
    var months=['Gennaio 2027','Febbraio 2027','Marzo 2027','Aprile 2027','Maggio 2027','Giugno 2027','Luglio 2027','Agosto 2027','Settembre 2027','Ottobre 2027','Novembre 2027','Dicembre 2027'];
    return months[Math.min(11,Math.max(0,Math.floor((week-1)/4.35)))]
  }
  function fmtK(v,plus){
    var n=Number(v)||0;
    var out=n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(n);
    return (plus?'+':'')+out;
  }
  function fmtInt(v){var n=Number(v)||0;return (n>=10000?(n/1000).toFixed(1)+'k':n.toLocaleString('it-IT'))}
  function dateLabel(ts){
    var diff=Math.max(0,Date.now()-ts);
    if(diff<1000*60*60)return 'Adesso';
    if(diff<1000*60*60*24)return Math.max(1,Math.round(diff/1000/60/60))+' h fa';
    if(diff<1000*60*60*24*7)return Math.round(diff/1000/60/60/24)+' g fa';
    return new Date(ts).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  }

  function progressRing(week,count){
    var C=2*Math.PI*42;
    var mainLen=C*0.38, coralLen=C*0.085;
    return '<div class="ring" role="img" aria-label="Settimana '+week+', '+count+' '+(count===1?'post pianificato':'post pianificati')+'">'+
      '<svg viewBox="0 0 100 100" aria-hidden="true">'+
      '<circle class="ring-track" cx="50" cy="50" r="42"/>'+
      '<circle class="ring-main" cx="50" cy="50" r="42" stroke-dasharray="'+mainLen.toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-86 50 50)"/>'+
      '<circle class="ring-coral" cx="50" cy="50" r="42" stroke-dasharray="'+coralLen.toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-116 50 50)"/>'+
      '</svg><div class="ring-label"><span class="week">W '+week+'</span><span class="sep"></span><span class="num">'+count+'</span></div></div>';
  }

  function heroHTML(){
    var planned=plannedPosts();
    var count=planned.length;
    var week=Math.max(1,1,planned.reduce(function(m,p){return Math.max(m,p.week||1)},1));
    var pct=count?Math.max((count/52)*100,8):0;
    var next=approvedQueue()[0]||null;
    var nextLabel=next?esc(next.day)+' • '+esc(next.category):'Aggiungi la prossima idea';
    return '<section class="hero" aria-labelledby="heroTitle">'+
      '<div class="hero-top">'+progressRing(week,count)+
        '<div class="hero-actions"><button class="icon-btn" data-action="open-menu" aria-label="Apri il menu">'+icon('menu')+'</button><button class="icon-btn" data-action="open-profile" aria-label="Apri il profilo">'+icon('user')+'</button></div>'+
      '</div>'+
      '<div class="hero-copy">'+
        '<div class="eyebrow-row"><span class="badge badge-coral">2027</span><span class="badge badge-accent">PED LINKEDIN</span></div>'+
        '<h1 id="heroTitle">Si parte.</h1>'+
        '<p class="hero-sub">'+count+' / 52 post pianificati quest\'anno</p>'+
        '<p class="hero-goal">Traguardo 2027: 1 post a settimana</p>'+
        '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="52" aria-valuenow="'+count+'" aria-label="Post pianificati"><div class="progress-fill" style="width:'+pct.toFixed(2)+'%"></div></div>'+
        '<p class="hero-count">'+count+'/52 post fatti</p>'+
        '<span class="info-pill">Prossimo post: <strong>'+nextLabel+'</strong></span>'+
      '</div>'+
      '<img class="hero-avatar" src="assets/avatar.webp" alt="Avatar: creator seduto a gambe incrociate con taccuino e penna" fetchpriority="high">'+
      '<button class="quick-idea" data-action="quick-idea" aria-label="Aggiungi una idea rapida">'+icon('mic')+'<span>Idea rapida</span></button>'+
    '</section>';
  }

  function tabsHTML(){
    var tabs=[['piano','Piano 2027'],['idee','Idee'],['approvati','Approvati']];
    return '<div class="home-tabs" role="tablist" aria-label="Sezioni della dashboard">'+tabs.map(function(t){
      var active=homeTab===t[0];
      return '<button class="home-tab'+(active?' active':'')+'" role="tab" aria-selected="'+(active?'true':'false')+'" data-home-tab="'+t[0]+'">'+t[1]+'</button>';
    }).join('')+'</div>';
  }

  function checklistHTML(post){
    var items=[['text','Testo pronto'],['graphic','Grafica pronta'],['scheduled','Programma su LinkedIn']];
    return '<div class="checklist" role="group" aria-label="Checklist del post">'+items.map(function(it,i){
      var done=!!(post.checklist&&post.checklist[it[0]]);
      return (i?'<span class="check-dot" aria-hidden="true">•</span>':'')+
        '<button class="check-item'+(done?' done':'')+'" data-action="toggle-check" data-post="'+esc(post.id)+'" data-check="'+it[0]+'" aria-pressed="'+(done?'true':'false')+'" aria-label="'+it[1]+': '+(done?'fatto':'da fare')+'"><span class="check-box">'+(done?icon('check'):icon('square'))+'</span><span>'+it[1]+'</span></button>';
    }).join('')+'</div>';
  }

  function metaHTML(post){
    var status=post.status==='published'?'Pubblicato':'Approvato';
    return '<div class="post-meta"><span class="badge badge-mint">'+status+'</span><span class="platform"><span class="platform-mark">in</span>LinkedIn</span></div>';
  }

  function emptyHTML(iconName,title,text,action,label){
    return '<section class="card empty"><div class="empty-icon">'+icon(iconName)+'</div><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p>'+(action?'<button class="btn btn-primary" data-action="'+action+'">'+esc(label)+'</button>':'')+'</section>';
  }

  function postWeekHTML(post){
    if(!post)return emptyHTML('sparkles','Nessun post in programma','Trasforma una delle tue idee in un post approvato per vederlo qui.','quick-idea','Aggiungi una idea');
    var published=post.status==='published';
    var due=published?'Pubblicato con successo':'In uscita: <strong>'+esc(post.day)+' ore '+esc(post.time)+'</strong>';
    var cta=published?'Apri post':'Vedi e Pubblica';
    return '<section class="card post-week" aria-labelledby="weekPostTitle">'+
      '<div class="post-week-head"><span class="eyebrow-label">Il post della settimana</span><span class="post-week-date">Week '+post.week+' / '+esc(post.month)+'</span></div>'+
      '<div class="post-box">'+
        '<h2 class="post-title" id="weekPostTitle">Post #'+post.n+' • '+esc(post.title)+'</h2>'+
        metaHTML(post)+
        '<p class="post-excerpt">'+esc(post.excerpt)+'</p>'+
        checklistHTML(post)+
        '<div class="post-footer"><span class="due">'+icon('clock')+'<span>'+due+'</span></span><button class="btn btn-primary" data-action="open-post" data-post="'+esc(post.id)+'">'+cta+' '+icon('arrow')+'</button></div>'+
      '</div>'+
    '</section>';
  }

  function kpiCardsHTML(){
    var k=state.kpis;
    return '<div class="kpi-grid">'+
      '<div class="kpi"><div class="kpi-label">Impression</div><div class="kpi-value">'+fmtK(k.impressions,true)+'</div><div class="kpi-delta">'+icon('trend')+' +18%</div></div>'+
      '<div class="kpi"><div class="kpi-label">Engagement</div><div class="kpi-value">'+Number(k.engagement||0).toFixed(1)+'%</div><div class="kpi-delta">'+icon('trend')+' +1,2 pt</div></div>'+
      '<div class="kpi"><div class="kpi-label">Follower</div><div class="kpi-value">'+fmtK(k.followers,true)+'</div><div class="kpi-delta">'+icon('trend')+' +12%</div></div>'+
    '</div>';
  }

  function overviewHTML(){
    return '<section class="card overview" aria-labelledby="overviewTitle">'+
      '<img class="overview-art" src="assets/results.webp" alt="Illustrazione di una dashboard con grafici" loading="lazy">'+
      '<div class="overview-copy"><h2 class="overview-title" id="overviewTitle">Dati e risultati <span>· Panoramica 2027</span></h2>'+kpiCardsHTML()+'</div>'+
    '</section>';
  }

  function ideaCardHTML(idea){
    return '<article class="card list-card">'+
      '<div class="idea-item"><div class="idea-main">'+
        '<div class="idea-topline"><span class="badge badge-accent">Spunto</span><span class="idea-date">'+esc(dateLabel(idea.createdAt||Date.now()))+'</span></div>'+
        '<h3>'+esc(idea.title)+'</h3>'+(idea.note?'<p class="idea-note">'+esc(idea.note)+'</p>':'')+
        '<div class="idea-actions">'+
          '<button class="btn btn-soft" data-action="promote-idea" data-id="'+esc(idea.id)+'">'+icon('arrowUp')+' Trasforma in post</button>'+
          '<button class="btn btn-icon btn-ghost" data-action="delete-idea" data-id="'+esc(idea.id)+'" aria-label="Elimina idea: '+esc(idea.title)+'">'+icon('trash')+'</button>'+
        '</div>'+
      '</div></div>'+
    '</article>';
  }

  function ideasListHTML(){
    if(!state.ideas.length)return emptyHTML('lightbulb','Il backlog è vuoto','Registra uno spunto al volo: lo ritrovi qui pronto da trasformare in post.','quick-idea','Idea rapida');
    return '<div class="stack">'+state.ideas.map(ideaCardHTML).join('')+'</div>';
  }

  function queueHTML(){
    var q=approvedQueue();
    if(!q.length)return emptyHTML('approved','Nessun post in coda','Quando approvi un’idea la trovi qui, pronta per gli ultimi controlli e la pubblicazione.','quick-idea','Aggiungi una idea');
    return '<div class="stack">'+q.map(function(post){return postQueueCardHTML(post)}).join('')+'</div>';
  }

  function postQueueCardHTML(post){
    return '<article class="card post-week">'+
      '<div class="post-week-head"><div class="post-meta" style="margin-top:0">'+metaHTML(post).replace('<div class="post-meta">','').replace(/<\/div>$/,'')+'</div><span class="post-week-date">Settimana '+post.week+'</span></div>'+
      '<h2 class="post-title" style="margin-top:11px">Post #'+post.n+' • '+esc(post.title)+'</h2>'+
      '<p class="post-excerpt">'+esc(post.excerpt)+'</p>'+
      checklistHTML(post)+
      '<div class="post-footer"><span class="due">'+icon('clock')+'<span>In uscita: <strong>'+esc(post.day)+' ore '+esc(post.time)+'</strong></span></span><button class="btn btn-primary" data-action="open-post" data-post="'+esc(post.id)+'">Vedi e Pubblica '+icon('arrow')+'</button></div>'+
    '</article>';
  }

  function homePanelHTML(){
    if(homeTab==='idee'){
      return '<div class="home-mini-head"><h2>Idee in attesa</h2><span>'+state.ideas.length+' spunti</span></div>'+ideasListHTML();
    }
    if(homeTab==='approvati'){
      return '<div class="home-mini-head"><h2>Approvati</h2><span>'+approvedQueue().length+' in coda</span></div>'+queueHTML();
    }
    return postWeekHTML(weekPost())+overviewHTML();
  }

  function homeHTML(){return heroHTML()+tabsHTML()+'<div class="home-panel">'+homePanelHTML()+'</div>'}

  function pageHeadHTML(kicker,title,text){
    return '<header class="page-head"><div><span class="kicker">'+esc(kicker)+'</span><h1>'+esc(title)+'</h1><p>'+esc(text)+'</p></div><div class="page-actions"><button class="icon-btn" data-action="open-menu" aria-label="Apri il menu">'+icon('menu')+'</button><button class="icon-btn" data-action="open-profile" aria-label="Apri il profilo">'+icon('user')+'</button></div></header>';
  }

  function ideasViewHTML(){
    return pageHeadHTML('Backlog creativo','Idee','Tutti gli spunti in attesa di diventare post. Buttali giù adesso, li rifiniamo dopo.')+
      '<div style="display:flex;justify-content:flex-end;margin:-4px 0 12px"><button class="btn btn-primary" data-action="quick-idea">'+icon('mic')+' Idea rapida</button></div>'+ideasListHTML();
  }

  function approvatiViewHTML(){
    var q=approvedQueue(), pub=publishedPosts();
    return pageHeadHTML('Coda di pubblicazione','Approvati','Post pronti per gli ultimi controlli: testo, grafica e programmazione su LinkedIn.')+
      queueHTML()+
      (pub.length?'<div class="section-title"><h2>Pubblicati</h2><span class="count-pill">'+pub.length+'</span></div><div class="stack">'+pub.map(postPublishedCardHTML).join('')+'</div>':'');
  }

  function postPublishedCardHTML(post){
    return '<article class="card list-card"><div class="idea-item"><div class="idea-main"><div class="idea-topline"><span class="badge badge-mint">Pubblicato</span><span class="idea-date">Week '+post.week+' · '+esc(post.month)+'</span></div><h3>Post #'+post.n+' • '+esc(post.title)+'</h3><p class="idea-note">'+esc(post.excerpt)+'</p><div class="idea-actions"><button class="btn btn-outline" data-action="open-post" data-post="'+esc(post.id)+'">Apri post '+icon('arrow')+'</button></div></div></div></article>';
  }

  function lineChartHTML(points){
    var w=520,h=196,left=16,right=16,top=25,bottom=28;
    var max=Math.max.apply(null,points.map(function(p){return p.value}).concat([1]))*1.08;
    var step=(w-left-right)/Math.max(1,points.length-1);
    var pts=points.map(function(p,i){return {x:left+step*i,y:top+(h-top-bottom)*(1-p.value/max),label:p.label,value:p.value}});
    var line=pts.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
    var area=line+' L '+pts[pts.length-1].x.toFixed(1)+' '+(h-bottom)+' L '+pts[0].x.toFixed(1)+' '+(h-bottom)+' Z';
    var grid=[0.25,0.5,0.75,1].map(function(f){var y=top+(h-top-bottom)*(1-f);return '<line x1="'+left+'" y1="'+y.toFixed(1)+'" x2="'+(w-right)+'" y2="'+y.toFixed(1)+'"/>'}).join('');
    return '<svg class="chart" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Andamento delle impression: crescita da 8.200 a 24.500">'+
      '<defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0B57D0" stop-opacity=".22"/><stop offset="100%" stop-color="#0B57D0" stop-opacity="0"/></linearGradient></defs>'+
      '<g class="chart-grid">'+grid+'</g>'+
      '<path class="chart-area" d="'+area+'"/>'+
      '<path class="chart-line" d="'+line+'"/>'+
      pts.map(function(p,i){return '<circle class="chart-dot" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+(i===pts.length-1?'4':'3.2')+'"/>'}).join('')+
      pts.map(function(p,i){return '<text class="chart-label" x="'+p.x.toFixed(1)+'" y="'+(h-7)+'" text-anchor="middle">'+esc(p.label)+'</text>'}).join('')+
      '<text class="chart-value" x="'+pts[pts.length-1].x.toFixed(1)+'" y="'+(pts[pts.length-1].y-10).toFixed(1)+'" text-anchor="end">'+fmtK(pts[pts.length-1].value,false)+'</text>'+
    '</svg>';
  }

  function resultsViewHTML(){
    var k=state.kpis, a=state.analytics||defaultState().analytics;
    var max=Math.max.apply(null,(a.formats||[]).map(function(f){return f.value}).concat([1]));
    return pageHeadHTML('Analytics','Risultati','Una lettura semplice dei numeri: cosa funziona, cosa spingere e dove siamo rispetto al traguardo.')+
      '<section class="card results-hero" aria-labelledby="resultsOverviewTitle">'+
        '<img class="overview-art" src="assets/results.webp" alt="Dashboard 3D con grafici e andamento in crescita">'+
        '<div class="overview-copy"><h2 class="overview-title" id="resultsOverviewTitle">Dati e risultati <span>· Panoramica 2027</span></h2>'+kpiCardsHTML()+'</div>'+
      '</section>'+
      '<div class="metric-wide">'+
        '<div class="card metric-card"><div class="label">Impression</div><div class="value">'+fmtK(k.impressions,true)+'</div><div class="delta">↗ +18% vs periodo precedente</div></div>'+
        '<div class="card metric-card"><div class="label">Engagement</div><div class="value">'+Number(k.engagement||0).toFixed(1)+'%</div><div class="delta">↗ +1,2 punti percentuali</div></div>'+
        '<div class="card metric-card"><div class="label">Follower</div><div class="value">'+fmtK(k.followers,true)+'</div><div class="delta">↗ +12% nel mese</div></div>'+
      '</div>'+
      '<section class="card panel"><div class="panel-head"><div><h2>Andamento impression</h2><p>Ultimi 6 mesi · dati dimostrativi</p></div><span class="badge badge-mint">'+icon('trend')+' In crescita</span></div>'+lineChartHTML(a.trend||[])+'</section>'+
      '<section class="card panel"><div class="panel-head"><div><h2>Engagement per formato</h2><p>Quali contenuti ottengono più risposta</p></div></div><div class="format-list">'+(a.formats||[]).map(function(f){return '<div class="format-row"><span class="name">'+esc(f.name)+'</span><span class="bar-track"><span class="bar-fill" style="display:block;width:'+Math.round(f.value/max*100)+'%"></span></span><span class="val">'+Number(f.value).toFixed(1)+'%</span></div>'}).join('')+'</div></section>'+
      '<div class="insight" style="margin-top:14px">'+icon('sparkles')+'<span><strong>Insight:</strong> il traguardo è 1 post a settimana. Con '+plannedPosts().length+' post pianificati hai già acceso il motore: mantieni il ritmo e aggiorna i numeri dopo ogni pubblicazione.</span></div>';
  }

  function sidebarHTML(){
    var planned=plannedPosts().length;
    var pct=planned?Math.max((planned/52)*100,8):0;
    return '<button class="brand" data-view="piano" aria-label="PED LinkedIn 2027, vai al piano"><span class="brand-mark">P</span><span class="brand-copy"><strong>PED</strong><span>LinkedIn 2027</span></span></button>'+
      '<nav class="side-nav" aria-label="Navigazione principale">'+NAV.map(function(n){return '<button class="side-btn'+(currentView===n.id?' active':'')+'" data-view="'+n.id+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('')+'</nav>'+
      '<button class="btn btn-primary" data-action="new-post" style="width:100%;margin-top:4px">'+icon('plus')+' Nuovo Post</button>'+'<div class="side-spacer"></div>'+
      '<div class="side-goal"><span class="label">Traguardo 2027</span><strong>1 post a settimana</strong><p>'+planned+' / 52 post pianificati</p><div class="progress-track" style="max-width:none;margin-top:0"><div class="progress-fill" style="width:'+pct.toFixed(1)+'%"></div></div></div>'+
      '<button class="side-user" data-action="open-profile"><span class="side-user-avatar"><img src="assets/avatar.webp" alt=""></span><span>Profilo<small>Piano editoriale personale</small></span></button>';
  }

  function bottomDockHTML(){
    return '<nav class="bottom-nav" aria-label="Navigazione principale">'+NAV.map(function(n){return '<button class="nav-btn'+(currentView===n.id?' active':'')+'" data-view="'+n.id+'" aria-label="'+n.label+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('')+'</nav>'+
      '<button class="fab" data-action="new-post" aria-label="Nuovo Post">'+icon('plus')+'<span>Nuovo Post</span></button>';
  }

  function render(){
    document.getElementById('sidebar').innerHTML=sidebarHTML();
    document.getElementById('bottomDock').innerHTML=bottomDockHTML();
    var root=document.getElementById('viewRoot');
    root.innerHTML=currentView==='piano'?homeHTML():currentView==='idee'?ideasViewHTML():currentView==='approvati'?approvatiViewHTML():resultsViewHTML();
  }

  function setView(view){
    if(['piano','idee','approvati','risultati'].indexOf(view)<0)return;
    closeModal();
    currentView=view;
    if(view==='piano')homeTab='piano';
    render();
    try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
  }

  function setHomeTab(tab){
    homeTab=tab;
    render();
  }

  /* ---------- Modal helpers ---------- */
  var modalRoot=document.getElementById('modalRoot');

  function sheetHead(title,subtitle){
    return '<div class="sheet-handle"></div><div class="sheet-head"><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle||'')+'</p></div><button type="button" class="sheet-close" data-close aria-label="Chiudi">'+icon('close')+'</button></div>';
  }

  function openModal(html,kind,label,autofocus){
    stopListening();
    modalRoot.innerHTML='<div class="modal-overlay" data-modal-kind="'+esc(kind||'')+'"><div class="modal-sheet" role="dialog" aria-modal="true" aria-label="'+esc(label||'Finestra')+'">'+html+'</div></div>';
    document.body.classList.add('modal-open');
    if(autofocus){
      var target=modalRoot.querySelector('textarea,input,select');
      if(target)setTimeout(function(){try{target.focus({preventScroll:true})}catch(err){target.focus()}},90);
    }
  }

  function closeModal(){
    stopListening();
    modalRoot.innerHTML='';
    document.body.classList.remove('modal-open');
  }

  function toast(message){
    var el=document.getElementById('toast');
    if(!el)return;
    el.textContent=message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){el.classList.remove('show')},3000);
  }

  /* ---------- Menu e profilo ---------- */
  function openMenu(){
    var items=NAV.map(function(n){return '<button type="button" class="menu-item" data-view="'+n.id+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('');
    var html=sheetHead('Menu','PED LinkedIn 2027')+
      '<div class="menu-list">'+items+
        '<button type="button" class="menu-item" data-action="new-post">'+icon('plus')+'<span>Nuovo Post</span></button>'+
        '<button type="button" class="menu-item" data-action="install-app">'+icon('download')+'<span>Installa app</span></button>'+
        '<button type="button" class="menu-item" data-action="reset-demo">'+icon('reset')+'<span>Ripristina dati demo</span></button>'+
      '</div>'+
      '<div class="sheet-note">Piano editoriale personale. I dati restano salvati solo su questo dispositivo.</div>';
    openModal(html,'menu','Menu');
  }

  function openProfile(){
    var planned=plannedPosts().length;
    var pub=publishedPosts().length;
    var html=sheetHead('Profilo','Il tuo spazio editoriale 2027')+
      '<div class="profile-card"><div class="profile-avatar"><img src="assets/avatar.webp" alt="Avatar del creator con taccuino"></div><div><h3>PED LinkedIn 2027</h3><p>Piano editoriale personale · 1 post a settimana</p></div></div>'+
      '<div class="profile-stats">'+
        '<div class="profile-stat"><strong>'+planned+'/52</strong><span>post pianificati</span></div>'+
        '<div class="profile-stat"><strong>'+state.ideas.length+'</strong><span>idee in backlog</span></div>'+
        '<div class="profile-stat"><strong>'+pub+'</strong><span>post pubblicati</span></div>'+
      '</div>'+
      '<div class="sheet-note">L’avatar vive nella card principale: seduto a gambe incrociate con taccuino e penna, alone azzurro delicato. Tutto quello che salvi resta nel browser di questo dispositivo.</div>';
    openModal(html,'profile','Profilo');
  }

  /* ---------- Idea rapida + dettatura ---------- */
  function setListeningUI(on){
    var btn=document.getElementById('micBtn');
    var note=document.getElementById('listeningNote');
    if(btn){btn.classList.toggle('listening',!!on);btn.setAttribute('aria-pressed',on?'true':'false');btn.setAttribute('aria-label',on?'Ferma la dettatura':'Detta l’idea con il microfono')}
    if(note)note.classList.toggle('show',!!on);
  }

  function stopListening(){
    if(recognition){
      try{recognition.onend=null;recognition.onerror=null;recognition.abort?recognition.abort():recognition.stop()}catch(err){}
      recognition=null;
    }
    listening=false;
    setListeningUI(false);
  }

  function openIdeaModal(){
    var html=sheetHead('Idea rapida','Buttala giù adesso: la rifiniamo dopo.')+
      '<form id="ideaForm" novalidate>'+
        '<div class="field"><label for="ideaText">La tua idea</label>'+
          '<div class="idea-input-wrap"><textarea id="ideaText" maxlength="700" placeholder="Es. Dietro le quinte di un post che ha funzionato…"></textarea>'+
          '<button type="button" class="mic-btn" id="micBtn" aria-label="Detta l’idea con il microfono" aria-pressed="false">'+icon('mic')+'</button></div>'+
          '<div class="listening-note" id="listeningNote" aria-live="polite"><span>●</span><span>Ascolto… parla ora</span></div>'+
          '<div class="field-hint">Scrivi due righe oppure tocca il microfono e detta. Puoi anche usare il microfono della tastiera.</div>'+
        '</div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('sparkles')+' Salva idea</button></div>'+
      '</form>';
    openModal(html,'idea','Idea rapida',true);
    bindIdeaForm();
  }

  function bindIdeaForm(){
    var form=document.getElementById('ideaForm');
    var textarea=document.getElementById('ideaText');
    var micBtn=document.getElementById('micBtn');
    if(!form||!textarea)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var text=textarea.value.trim().replace(/\s+/g,' ');
      if(!text){toast('Scrivi almeno una riga o detta la tua idea.');textarea.focus();return}
      var title=text,note='';
      if(text.length>72){
        var first=text.match(/^.*?[.!?\n]/);
        var candidate=first?first[0].trim().replace(/[.!?]$/,''):'';
        title=(candidate.length>=22&&candidate.length<=82)?candidate:text.slice(0,68).trim()+'…';
        note=text;
      }
      state.ideas.unshift({id:uid('idea'),title:title,note:note,createdAt:Date.now()});
      saveState();closeModal();render();toast('Idea salvata: la trovi nel backlog.');
    });
    if(micBtn){
      micBtn.addEventListener('click',function(){
        var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
        if(!SR){toast('Dettatura non disponibile su questo browser: puoi scrivere l’idea qui.');return}
        if(listening){stopListening();return}
        try{
          recognition=new SR();
          recognition.lang='it-IT';recognition.interimResults=true;recognition.continuous=false;recognition.maxAlternatives=1;
          var base=textarea.value.trim();
          listening=true;setListeningUI(true);
          recognition.onresult=function(event){
            var finalText='',interim='';
            for(var i=event.resultIndex;i<event.results.length;i++){
              var chunk=event.results[i][0].transcript;
              if(event.results[i].isFinal)finalText+=chunk;else interim+=chunk;
            }
            textarea.value=((base?base+' ':'')+(finalText+interim)).trim();
          };
          recognition.onerror=function(event){
            listening=false;recognition=null;setListeningUI(false);
            if(event.error!=='aborted'&&event.error!=='no-speech')toast('Non riesco ad ascoltare. Riprova o scrivi l’idea.');
          };
          recognition.onend=function(){listening=false;recognition=null;setListeningUI(false)};
          recognition.start();
        }catch(err){listening=false;recognition=null;setListeningUI(false);toast('Dettatura non disponibile: puoi scrivere l’idea qui.')}
      });
    }
  }

  /* ---------- Nuovo post ---------- */
  function openComposer(){
    var planned=plannedPosts();
    var nextN=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
    var nextWeek=planned.reduce(function(m,p){return Math.max(m,p.week||0)},0)+1;
    var cats=['Strategia','Tech & AI','Personal branding','Storytelling','Dati & insight','Altro'];
    var days=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
    var html=sheetHead('Nuovo Post','Post #'+nextN+' · settimana '+nextWeek+' del 2027')+
      '<form id="composerForm" novalidate>'+
        '<div class="field"><label for="npTitle">Titolo</label><input id="npTitle" maxlength="80" autocomplete="off" placeholder="Es. Come uso l’AI per scrivere meglio"></div>'+
        '<div class="field"><label for="npHook">Hook / estratto</label><textarea id="npHook" maxlength="320" placeholder="La prima frase che deve fermare lo scroll…"></textarea></div>'+
        '<div class="field-row"><div class="field"><label for="npCat">Categoria</label><select id="npCat">'+cats.map(function(c){return '<option>'+esc(c)+'</option>'}).join('')+'</select></div>'+
        '<div class="field"><label for="npDay">Giorno</label><select id="npDay">'+days.map(function(d){return '<option'+(d==='Giovedì'?' selected':'')+'>'+d+'</option>'}).join('')+'</select></div></div>'+
        '<div class="field"><label for="npTime">Orario</label><input id="npTime" type="time" value="09:15"></div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('plus')+' Aggiungi al piano</button></div>'+
      '</form>'+
      '<div class="sheet-note">Lo trovi subito in <strong>Approvati</strong> con la checklist da completare.</div>';
    openModal(html,'composer','Nuovo Post',true);
    var form=document.getElementById('composerForm');
    if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var title=document.getElementById('npTitle').value.trim();
      var hook=document.getElementById('npHook').value.trim();
      if(!title){toast('Dai un titolo al post.');document.getElementById('npTitle').focus();return}
      if(!hook){toast('Aggiungi almeno una riga di hook.');document.getElementById('npHook').focus();return}
      var plannedNow=plannedPosts();
      var n=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
      var week=plannedNow.reduce(function(m,p){return Math.max(m,p.week||0)},0)+1;
      state.posts.push({id:uid('post'),n:n,week:week,month:monthForWeek(week),title:title,category:document.getElementById('npCat').value,day:document.getElementById('npDay').value,time:document.getElementById('npTime').value||'09:15',status:'approved',platform:'LinkedIn',excerpt:hook,body:hook,checklist:{text:false,graphic:false,scheduled:false},publishedAt:null});
      saveState();closeModal();currentView='approvati';homeTab='piano';render();toast('Post #'+n+' aggiunto al piano.');
      try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
    });
  }

  /* ---------- Anteprima e pubblicazione ---------- */
  function openPost(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post){toast('Post non trovato.');return}
    var published=post.status==='published';
    var head=sheetHead('Post #'+post.n+' · Anteprima',post.day+' ore '+post.time+' · '+post.category);
    var preview='<div class="post-preview"><h3>'+esc(post.title)+'</h3>'+metaHTML(post)+'<div class="body">'+esc(post.body||post.excerpt)+'</div>'+checklistHTML(post)+'</div>';
    var actions='<div class="sheet-actions"><button type="button" class="btn btn-outline" data-action="copy-post" data-post="'+esc(post.id)+'">'+icon('copy')+' Copia testo</button>'+
      '<a class="btn btn-outline" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener">'+icon('external')+' Apri LinkedIn</a>'+
      (published?'':'<button type="button" class="btn btn-primary" data-action="publish-post" data-post="'+esc(post.id)+'">'+icon('send')+' Segna come pubblicato</button>')+'</div>';
    var note=published?'Pubblicato. I numeri in Risultati sono dimostrativi: aggiornali con i dati reali.':'Controlla testo e grafica, copia il testo su LinkedIn e poi segna il post come pubblicato.';
    openModal(head+preview+actions+'<div class="sheet-note">'+note+'</div>','post:'+post.id,'Anteprima post');
  }

  function copyPostText(post){
    var text=post.title+'\n\n'+(post.body||post.excerpt||'');
    function fallback(){
      try{
        var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);if(ok)toast('Testo copiato negli appunti.');else toast('Copia non disponibile: seleziona il testo manualmente.');
      }catch(err){toast('Copia non disponibile: seleziona il testo manualmente.')}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast('Testo copiato negli appunti.')},fallback)}else fallback();
  }

  function toggleCheck(id,key){
    if(['text','graphic','scheduled'].indexOf(key)<0)return;
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post)return;
    post.checklist=post.checklist||{};
    if(post.status==='published'&&key==='scheduled'){toast('Questo post è già pubblicato.');return}
    post.checklist[key]=!post.checklist[key];
    saveState();render();
    var overlay=document.querySelector('.modal-overlay');
    if(overlay&&overlay.getAttribute('data-modal-kind')==='post:'+id)openPost(id);
  }

  function publishPost(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post)return;
    post.status='published';post.publishedAt=Date.now();post.checklist=post.checklist||{};post.checklist.scheduled=true;
    saveState();closeModal();render();toast('Post #'+post.n+' pubblicato! Aggiorna i risultati con i dati reali.');
  }

  function promoteIdea(id){
    var idx=-1;
    state.ideas.forEach(function(it,i){if(it.id===id)idx=i});
    if(idx<0)return;
    var idea=state.ideas.splice(idx,1)[0];
    var planned=plannedPosts();
    var n=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
    var week=planned.reduce(function(m,p){return Math.max(m,p.week||0)},0)+1;
    state.posts.push({id:uid('post'),n:n,week:week,month:monthForWeek(week),title:idea.title,category:'Contenuti',day:'Giovedì',time:'09:15',status:'approved',platform:'LinkedIn',excerpt:idea.note||idea.title,body:idea.note||idea.title,checklist:{text:false,graphic:false,scheduled:false},publishedAt:null});
    saveState();currentView='approvati';homeTab='piano';render();toast('Idea trasformata nel post #'+n+': completa la checklist.');
    try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
  }

  function deleteIdea(id){
    var before=state.ideas.length;
    state.ideas=state.ideas.filter(function(it){return it.id!==id});
    if(state.ideas.length===before)return;
    saveState();render();toast('Idea eliminata.');
  }

  function resetDemo(){
    if(!window.confirm('Ripristinare i dati demo? Le modifiche salvate verranno azzerate.'))return;
    state=defaultState();saveState();closeModal();currentView='piano';homeTab='piano';render();toast('Dati demo ripristinati.');
  }

  function installApp(){
    if((window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone){toast('Stai già usando PED LinkedIn 2027 come app.');return}
    if(deferredInstall){
      try{deferredInstall.prompt()}catch(err){}
      var choice=deferredInstall.userChoice;deferredInstall=null;
      if(choice&&choice.then)choice.then(function(res){toast(res&&res.outcome==='accepted'?'Installazione avviata.':'Installazione annullata.')});
      return;
    }
    var ua=navigator.userAgent||'';
    var iOS=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
    toast(iOS?'Per installare: tocca Condividi e poi “Aggiungi alla schermata Home”.':'Apri il menu del browser e scegli “Installa app” o “Aggiungi alla schermata Home”.');
  }

  /* ---------- Eventi ---------- */
  document.addEventListener('click',function(ev){
    var overlay=ev.target.closest?ev.target.closest('.modal-overlay'):null;
    if(overlay&&ev.target===overlay){closeModal();return}
    var closer=ev.target.closest?ev.target.closest('[data-close]'):null;
    if(closer){closeModal();return}
    var viewBtn=ev.target.closest?ev.target.closest('[data-view]'):null;
    if(viewBtn){ev.preventDefault();setView(viewBtn.getAttribute('data-view'));return}
    var tabBtn=ev.target.closest?ev.target.closest('[data-home-tab]'):null;
    if(tabBtn){setHomeTab(tabBtn.getAttribute('data-home-tab'));return}
    var actionEl=ev.target.closest?ev.target.closest('[data-action]'):null;
    if(!actionEl)return;
    var action=actionEl.getAttribute('data-action');
    if(action==='open-menu'){openMenu()}
    else if(action==='open-profile'){openProfile()}
    else if(action==='quick-idea'){openIdeaModal()}
    else if(action==='new-post'){openComposer()}
    else if(action==='toggle-check'){toggleCheck(actionEl.getAttribute('data-post'),actionEl.getAttribute('data-check'))}
    else if(action==='open-post'){openPost(actionEl.getAttribute('data-post'))}
    else if(action==='copy-post'){var p=state.posts.filter(function(x){return x.id===actionEl.getAttribute('data-post')})[0];if(p)copyPostText(p)}
    else if(action==='publish-post'){publishPost(actionEl.getAttribute('data-post'))}
    else if(action==='promote-idea'){promoteIdea(actionEl.getAttribute('data-id'))}
    else if(action==='delete-idea'){deleteIdea(actionEl.getAttribute('data-id'))}
    else if(action==='reset-demo'){resetDemo()}
    else if(action==='install-app'){installApp()}
  });

  document.addEventListener('keydown',function(ev){
    if(ev.key==='Escape'&&document.getElementById('modalRoot').innerHTML){closeModal()}
  });

  window.addEventListener('beforeinstallprompt',function(ev){ev.preventDefault();deferredInstall=ev});

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){});
    });
  }

  render();
})();
