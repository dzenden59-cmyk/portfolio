// Screenshot of the real app, own account, sorted by views.
const media = {"reel-4friends": {"title": "4 друга, 5 млн и квартиры", "label": "3D, ИИ-видео и моушн", "duration": 77.9}, "blog-lesha-misha": {"title": "Лёша и Миша: одна зарплата", "label": "Анимационная серия", "duration": 51.367}, "reel-anxiety": {"title": "Тревога: упражнение на бумаге", "label": "Анимация и упражнение", "duration": 29.833}, "reel-lakhta": {"title": "Лахту закрутили штопором", "label": "Моушн-графика и 3D", "duration": 72.341}, "reel-toll-road": {"title": "Платная дорога 12 500 ₽/мес", "label": "ИИ-сторителлинг и графика", "duration": 57.467}, "reel1002": {"title": "Какой район Питера лучший?", "label": "Карты и моушн-графика", "duration": 76.067}, "reel1010": {"title": "Дом, который велели снести", "label": "Визуальная история", "duration": 108.933333}, "vocal-filters-3d": {"title": "5 фильтров голоса · Вариант A (3D)", "label": "Пробный Reels · 3D-анатомия гортани", "duration": 10.602}, "vocal-filters-2d": {"title": "5 фильтров голоса · Вариант B (2D МРТ)", "label": "Пробный Reels · 2D МРТ-графика", "duration": 10.602}, "vocal-vatican": {"title": "140 лет Ватикан скрывал одну мелодию", "label": "Коллажная анимация и графика", "duration": 70.506}, "vocal-expert": {"title": "Почему песни длятся 3 минуты", "label": "Второй ролик преподавателя", "url": "https://www.instagram.com/reel/DcOx2dEs1Ja/", "duration": 72.212993}};
const proof = {vocal:{title:'Вокал — статистика',src:'stats-vocal.webp',note:'За 30 дней работы на небольшом аккаунте. Размер аккаунта — 1 900 подписчиков. Период работы указан автором.'},realty:{title:'Недвижимость — статистика',src:'stats-realty.webp',note:'За 30 дней работы на небольшом аккаунте. Размер аккаунта — 550 подписчиков. Период работы указан автором.'},personal:{title:'Личный аккаунт — статистика',src:'stats-personal.webp',note:'Диапазон отчёта на скрине: 31 июля — 28 октября. Активная работа над аккаунтом — 30 дней.'}};

proof['operator-01']={title:'Операторская работа — кадр 1',src:'operator-frame-01.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-02']={title:'Операторская работа — кадр 2',src:'operator-frame-02.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-03']={title:'Операторская работа — кадр 3',src:'operator-frame-03.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-04']={title:'Операторская работа — кадр 4',src:'operator-frame-04.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-05']={title:'Операторская работа — кадр 5',src:'operator-frame-05.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-06']={title:'Операторская работа — кадр 6',src:'operator-frame-06.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-07']={title:'Операторская работа — кадр 7',src:'operator-frame-07.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-08']={title:'Операторская работа — кадр 8',src:'operator-frame-08.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-09']={title:'Операторская работа — кадр 9',src:'operator-frame-09.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-10']={title:'Операторская работа — кадр 10',src:'operator-frame-10.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-11']={title:'Операторская работа — кадр 11',src:'operator-frame-11.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-12']={title:'Операторская работа — кадр 12',src:'operator-frame-12.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-13']={title:'Операторская работа — кадр 13',src:'operator-frame-13.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['operator-14']={title:'Операторская работа — кадр 14',src:'operator-frame-14.webp',note:'Кадр из предоставленных автором материалов. Роль: видеооператор.'};
proof['kids-1']={title:'Детский YouTube — выпуски и просмотры',src:'kids-proof-1.webp',note:'Режиссура и организация съёмок, помощь продюсеру.'};
proof['kids-2']={title:'Детский YouTube — выпуски и просмотры',src:'kids-proof-2.webp',note:'Режиссура и организация съёмок, помощь продюсеру.'};
proof.producerdash={title:'ProducerDash',src:'producerdash-real.jpg',note:'Настоящий экран приложения. Личный аккаунт, сохранённые метрики от 19 октября 2026.'};
const modal=document.querySelector('#media-modal'), player=document.querySelector('#player'), photo=document.querySelector('#proof-image'), title=document.querySelector('#modal-title'), note=document.querySelector('#media-note'), source=document.querySelector('#source-link'), error=document.querySelector('#media-error');
let opener;
for(const el of document.querySelectorAll('[data-duration]')){const s=Math.round(media[el.dataset.duration].duration);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function openModal(button){opener=button;error.hidden=true;modal.showModal();document.body.classList.add('modal-open');}
for(const button of document.querySelectorAll('[data-video]')){if(button.hasAttribute('data-ab-open'))continue;button.addEventListener('click',()=>{const id=button.dataset.video,m=media[id];photo.hidden=true;player.hidden=false;player.src='assets/'+id+'.mp4';player.poster='assets/'+id+'.webp';title.textContent=m.title;note.textContent=m.label;source.hidden=!m.url;if(m.url)source.href=m.url;else source.removeAttribute('href');openModal(button);player.play().catch(()=>{});});}
for(const button of document.querySelectorAll('[data-proof]'))button.addEventListener('click',()=>{const p=proof[button.dataset.proof];player.pause();player.hidden=true;photo.hidden=false;photo.src='assets/'+p.src;photo.alt=p.title;title.textContent=p.title;note.textContent=p.note;source.hidden=true;source.removeAttribute('href');openModal(button);});
document.querySelector('#close-modal').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();}});
modal.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load();photo.removeAttribute('src');document.body.classList.remove('modal-open');opener?.focus();});
player.addEventListener('error',()=>{if(player.getAttribute('src')){error.hidden=false;error.textContent=source.hidden?'Не удалось загрузить видео. Попробуйте открыть просмотр ещё раз.':'Не удалось загрузить видео. Используйте ссылку на оригинал ниже.';}});

const tabs=[...document.querySelectorAll('[role="tab"]')];
let syncShootingGallery=()=>{};
function selectProjects(platform,focus=false){for(const t of tabs){const selected=t.id===platform+'-tab';t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;if(selected&&focus)t.focus();}if(platform==='youtube')requestAnimationFrame(syncShootingGallery);}
for(const t of tabs){t.addEventListener('click',()=>selectProjects(t.id.replace('-tab','')));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();selectProjects(e.key==='Home'?'instagram':e.key==='End'?'youtube':t.id==='instagram-tab'?'youtube':'instagram',true);}});}
for(const a of document.querySelectorAll('[data-view]'))a.addEventListener('click',()=>selectProjects(a.dataset.view));
for(const a of document.querySelectorAll('a[href="#cases"]'))a.addEventListener('click',()=>selectProjects('instagram'));

const abModal=document.querySelector('#ab-modal'),abStage=document.querySelector('#ab-stage'),abVidA=document.querySelector('#ab-video-a'),abVidB=document.querySelector('#ab-video-b'),abDivider=document.querySelector('#ab-divider'),abPlay=document.querySelector('#ab-play'),abSeek=document.querySelector('#ab-seek'),abTime=document.querySelector('#ab-time'),abMute=document.querySelector('#ab-mute');
if(abModal&&abStage&&abVidA&&abVidB){
  let abOpener,abRaf=0,abSeeking=false,abMuted=false,abMode='split',abSplit=35,lastSyncCheck=0,lastHardSeek=0,drag=null;
  const abModes=[...abModal.querySelectorAll('[data-ab-mode]')];
  const fmtTime=s=>{const n=Math.max(0,Math.floor(s||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
  const activeVideo=()=>abMode==='b'?abVidB:abVidA;
  const getDur=v=>(Number.isFinite(v.duration)&&v.duration>0)?v.duration:10.602;
  const applyAudioRouting=()=>{
    if(abMode==='b'){abVidA.muted=true;abVidB.muted=abMuted;}
    else{abVidA.muted=abMuted;abVidB.muted=true;}
  };
  const setAbSplit=val=>{
    const n=Number(val);
    abSplit=Math.min(96,Math.max(4,Number.isFinite(n)?n:35));
    abStage.style.setProperty('--split',abSplit+'%');
    if(abDivider)abDivider.setAttribute('aria-valuenow',String(Math.round(abSplit)));
  };
  const syncAbUi=()=>{
    const v=activeVideo(),dur=getDur(v);
    if(!abSeeking&&dur>0){abSeek.value=String(Math.round((v.currentTime/dur)*1000));abTime.textContent=fmtTime(v.currentTime)+' / '+fmtTime(Math.round(dur));}
    const playing=!v.paused&&!v.ended;
    abPlay.classList.toggle('is-playing',playing);
    abPlay.setAttribute('aria-label',playing?'Пауза':'Воспроизвести');
    abMute.classList.toggle('is-muted',abMuted);
    abMute.setAttribute('aria-label',abMuted?'Включить звук':'Выключить звук');
  };
  const safePlay=video=>{
    const p=video.play();
    if(p&&typeof p.then==='function'){
      p.then(()=>syncAbUi()).catch(err=>{
        if(err&&err.name==='NotAllowedError'&&!abMuted){
          abMuted=true;
          applyAudioRouting();
          const p2=video.play();
          if(p2&&typeof p2.then==='function')p2.then(()=>syncAbUi()).catch(()=>syncAbUi());
          else syncAbUi();
        }else syncAbUi();
      });
    }
  };
  const playActive=()=>{
    applyAudioRouting();
    if(abMode==='a'){
      abVidB.pause();abVidB.playbackRate=1;
      safePlay(abVidA);
    }else if(abMode==='b'){
      abVidA.pause();abVidA.playbackRate=1;
      safePlay(abVidB);
    }else{
      if(abVidB.readyState>=1&&Math.abs(abVidB.currentTime-abVidA.currentTime)>0.12)abVidB.currentTime=abVidA.currentTime;
      abVidB.playbackRate=1;
      safePlay(abVidA);
      abVidB.play().catch(()=>{});
    }
    syncAbUi();
  };
  const pauseBoth=()=>{
    abVidA.pause();abVidB.pause();
    abVidA.playbackRate=1;abVidB.playbackRate=1;
    syncAbUi();
  };
  const setAbMode=mode=>{
    const next=mode==='a'||mode==='b'?mode:'split';
    const prev=abMode,prevVid=activeVideo(),wasPlaying=!prevVid.paused&&!prevVid.ended,t=prevVid.currentTime||0;
    abMode=next;
    abStage.dataset.mode=next;
    for(const b of abModes)b.setAttribute('aria-pressed',String(b.dataset.abMode===next));
    if(prev!==next){
      if(next==='a'){
        if(abVidA.readyState>=1&&Math.abs(abVidA.currentTime-t)>0.08)abVidA.currentTime=t;
        abVidB.pause();abVidB.playbackRate=1;
      }else if(next==='b'){
        if(abVidB.readyState>=1&&Math.abs(abVidB.currentTime-t)>0.08)abVidB.currentTime=t;
        abVidA.pause();abVidA.playbackRate=1;
      }else{
        if(prev==='b'&&abVidA.readyState>=1)abVidA.currentTime=t;
        if(abVidB.readyState>=1)abVidB.currentTime=abVidA.readyState>=1?abVidA.currentTime:t;
        abVidB.playbackRate=1;
      }
      applyAudioRouting();
      if(wasPlaying)playActive();else pauseBoth();
    }else{
      applyAudioRouting();
      syncAbUi();
    }
  };
  const abTick=now=>{
    if(!abModal.open){abRaf=0;return;}
    if(abMode==='split'&&now-lastSyncCheck>=200){
      lastSyncCheck=now;
      if(!abVidA.paused&&!abVidA.ended&&!abVidA.seeking&&!abVidB.seeking&&abVidB.readyState>=2){
        if(abVidB.paused)abVidB.play().catch(()=>{});
        const drift=abVidB.currentTime-abVidA.currentTime,abs=Math.abs(drift);
        if(abs<=0.04){if(abVidB.playbackRate!==1)abVidB.playbackRate=1;}
        else if(abs<=0.35){abVidB.playbackRate=drift>0?0.94:1.06;}
        else if(now-lastHardSeek>500){abVidB.playbackRate=1;abVidB.currentTime=abVidA.currentTime;lastHardSeek=now;}
      }
    }
    syncAbUi();
    abRaf=requestAnimationFrame(abTick);
  };
  const openAbModal=(mode,btn)=>{
    abOpener=btn;
    abMode=mode==='a'||mode==='b'?mode:'split';
    abStage.dataset.mode=abMode;
    for(const b of abModes)b.setAttribute('aria-pressed',String(b.dataset.abMode===abMode));
    if(abMode==='split')setAbSplit(35);
    abMuted=false;
    applyAudioRouting();
    if(!abVidA.getAttribute('poster'))abVidA.poster='assets/vocal-filters-3d.webp';
    if(!abVidB.getAttribute('poster'))abVidB.poster='assets/vocal-filters-2d.webp';
    if(abVidA.getAttribute('src')!=='assets/vocal-filters-3d.mp4')abVidA.src='assets/vocal-filters-3d.mp4';
    if(abVidB.getAttribute('src')!=='assets/vocal-filters-2d.mp4')abVidB.src='assets/vocal-filters-2d.mp4';
    abVidA.playbackRate=1;abVidB.playbackRate=1;
    try{abVidA.currentTime=0;}catch{}
    try{abVidB.currentTime=0;}catch{}
    abModal.showModal();
    document.body.classList.add('modal-open');
    playActive();
    cancelAnimationFrame(abRaf);
    lastSyncCheck=0;lastHardSeek=0;
    abRaf=requestAnimationFrame(abTick);
  };
  const pointerToSplit=clientX=>{
    const r=abStage.getBoundingClientRect();
    return r.width?((clientX-r.left)/r.width)*100:abSplit;
  };
  const finishPointer=(e,cancelled)=>{
    if(!drag||e.pointerId!==drag.pointerId)return;
    const wasActive=drag.active,wasNear=drag.nearHandle,moved=Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY);
    drag=null;
    abStage.classList.remove('is-dragging');
    try{if(abStage.hasPointerCapture?.(e.pointerId))abStage.releasePointerCapture(e.pointerId);}catch{}
    if(!cancelled&&!wasActive&&!wasNear&&moved<=6){
      const v=activeVideo();
      if(v.paused||v.ended)playActive();else pauseBoth();
    }
  };
  abStage.addEventListener('pointerdown',e=>{
    if(e.button&&e.button!==0)return;
    if(abMode!=='split'){
      drag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,isSplit:false,active:false,nearHandle:false};
      return;
    }
    const r=abStage.getBoundingClientRect(),dividerX=r.left+(abSplit/100)*r.width,nearHandle=Math.abs(e.clientX-dividerX)<=28;
    drag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,isSplit:true,active:nearHandle,nearHandle};
    try{abStage.setPointerCapture?.(e.pointerId);}catch{}
    if(nearHandle){abStage.classList.add('is-dragging');setAbSplit(pointerToSplit(e.clientX));}
  });
  abStage.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.pointerId||!drag.isSplit)return;
    if(!drag.active&&Math.abs(e.clientX-drag.startX)>4){drag.active=true;abStage.classList.add('is-dragging');}
    if(drag.active)setAbSplit(pointerToSplit(e.clientX));
  });
  abStage.addEventListener('pointerup',e=>finishPointer(e,false));
  abStage.addEventListener('pointercancel',e=>finishPointer(e,true));
  if(abDivider){
    abDivider.addEventListener('keydown',e=>{
      if(abMode!=='split')return;
      const step=e.shiftKey?10:3;
      if(e.key==='ArrowLeft'){e.preventDefault();setAbSplit(abSplit-step);}
      else if(e.key==='ArrowRight'){e.preventDefault();setAbSplit(abSplit+step);}
      else if(e.key==='Home'){e.preventDefault();setAbSplit(4);}
      else if(e.key==='End'){e.preventDefault();setAbSplit(96);}
    });
  }
  for(const btn of document.querySelectorAll('[data-ab-open]'))btn.addEventListener('click',()=>openAbModal(btn.dataset.abOpen,btn));
  for(const btn of abModes)btn.addEventListener('click',()=>setAbMode(btn.dataset.abMode));
  abPlay.addEventListener('click',()=>{const v=activeVideo();if(v.paused||v.ended)playActive();else pauseBoth();});
  abMute.addEventListener('click',()=>{abMuted=!abMuted;applyAudioRouting();syncAbUi();});
  const syncSeekPos=()=>{
    const v=activeVideo(),dur=getDur(v),t=(Number(abSeek.value)/1000)*dur;
    if(abMode==='split'){
      if(abVidA.readyState>=1)abVidA.currentTime=t;
      if(abVidB.readyState>=1)abVidB.currentTime=t;
    }else if(v.readyState>=1)v.currentTime=t;
  };
  const endSeek=syncBoth=>{
    abSeeking=false;
    if(syncBoth)syncSeekPos();
    syncAbUi();
  };
  abSeek.addEventListener('pointerdown',()=>{abSeeking=true;});
  abSeek.addEventListener('input',()=>{
    const v=activeVideo(),dur=getDur(v),t=(Number(abSeek.value)/1000)*dur;
    if(v.readyState>=1)v.currentTime=t;
    abTime.textContent=fmtTime(t)+' / '+fmtTime(Math.round(dur));
  });
  abSeek.addEventListener('change',()=>endSeek(true));
  abSeek.addEventListener('pointerup',()=>{if(abSeeking)endSeek(true);});
  abSeek.addEventListener('pointercancel',()=>{if(abSeeking)endSeek(false);});
  abSeek.addEventListener('blur',()=>{if(abSeeking)endSeek(false);});
  for(const vid of[abVidA,abVidB]){
    vid.addEventListener('play',()=>{if(vid===activeVideo())syncAbUi();});
    vid.addEventListener('pause',()=>{if(vid===activeVideo())syncAbUi();});
    vid.addEventListener('ended',()=>{
      if(vid!==activeVideo())return;
      abVidA.playbackRate=1;abVidB.playbackRate=1;
      if(abVidA.readyState>=1)abVidA.currentTime=0;
      if(abVidB.readyState>=1)abVidB.currentTime=0;
      playActive();
    });
  }
  document.querySelector('#ab-close').addEventListener('click',()=>abModal.close());
  abModal.addEventListener('click',e=>{if(e.target===abModal){const b=abModal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)abModal.close();}});
  abModal.addEventListener('close',()=>{
    cancelAnimationFrame(abRaf);abRaf=0;drag=null;abSeeking=false;
    abStage.classList.remove('is-dragging');
    pauseBoth();
    try{abVidA.currentTime=0;}catch{}
    try{abVidB.currentTime=0;}catch{}
    document.body.classList.remove('modal-open');
    abOpener?.focus();
  });
}

const shootingGallery=document.querySelector('#shooting-gallery'),shootingPrev=document.querySelector('#shooting-prev'),shootingNext=document.querySelector('#shooting-next'),shootingCount=document.querySelector('#shooting-count');
if(shootingGallery&&shootingPrev&&shootingNext&&shootingCount){
  const items=[...shootingGallery.querySelectorAll('button')];
  const total=items.length;
  syncShootingGallery=()=>{
    if(!shootingGallery.clientWidth||!total)return;
    const maxScroll=Math.max(0,shootingGallery.scrollWidth-shootingGallery.clientWidth);
    const left=shootingGallery.scrollLeft;
    const step=items[0].getBoundingClientRect().width+12;
    const idx=left>=maxScroll-4?total:Math.min(total,Math.max(1,Math.round(left/step)+1));
    shootingCount.textContent=idx+' / '+total;
    shootingPrev.disabled=left<=4;
    shootingNext.disabled=left>=maxScroll-4;
  };
  const shiftGallery=dir=>{
    const amount=Math.max(220,shootingGallery.clientWidth*0.78);
    shootingGallery.scrollBy({left:dir*amount,behavior:'smooth'});
  };
  shootingPrev.addEventListener('click',()=>shiftGallery(-1));
  shootingNext.addEventListener('click',()=>shiftGallery(1));
  shootingGallery.addEventListener('scroll',syncShootingGallery,{passive:true});
  window.addEventListener('resize',syncShootingGallery,{passive:true});
  syncShootingGallery();
}
