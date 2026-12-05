(() => {
  if(!window.xiaobuTourPractice) return;
  const title = '整理书桌';
  const stages = [
    ['记下一件事','点底部的加号，就能把事情和时间记下来。','#quickAdd'],
    ['到点叫你','普通提醒到点会在屏幕中间弹出。',null],
    ['完成一小步','点任务左边的圈，再去进度看看。','[data-tab="alerts"]'],
    ['问问小步','想和我说一句，点右下角的企鹅。','#xiaobuBtn'],
    ['认识家庭组','到「我的」找家庭组，可以给家人添加提醒。','[data-tab="me"]']
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const timing = {
    early: {targetHold:1050,screenHold:650,keystroke:125,writtenHold:750},
    later: {targetHold:1400,screenHold:900,keystroke:145,writtenHold:1000}
  };
  const guide = document.createElement('aside');
  guide.className = 'live-guide';
  guide.hidden = true;
  guide.setAttribute('aria-label','小步新手导览');
  guide.innerHTML = `
    <div class="live-guide-note">
      <div class="live-guide-head penguin-speaker" aria-hidden="true"></div>
      <div><span class="live-guide-step"></span><p class="live-guide-line" aria-live="polite"></p></div>
      <button class="live-guide-close" data-tour="close" type="button" aria-label="退出导览">×</button>
    </div>
    <div class="live-guide-controls">
      <button data-tour="back" type="button">上一步</button>
      <button data-tour="play" type="button">演示这一步</button>
      <button data-tour="next" type="button">下一步</button>
    </div>`;
  const ring = document.createElement('div');
  ring.className = 'live-guide-focus';
  ring.hidden = true;
  ring.setAttribute('aria-hidden','true');
  const shade = document.createElement('div');
  shade.className = 'live-guide-shade';
  shade.setAttribute('aria-hidden','true');
  document.body.append(shade,ring,guide);

  const get = selector => document.querySelector(selector);
  const control = name => guide.querySelector('[data-tour="'+name+'"]');
  const task = () => tasks.find(item=>item.id===practiceId);
  const tab = name => '[data-tab="'+name+'"]';
  let step = 0;
  let practiceId;
  let reminder;
  let operation;
  let pointed;
  let restoreFamilyContext;

  function playbackPace() {
    return step<2 ? timing.early : timing.later;
  }

  const familyDialog = get('#familyDialog');
  const closeControl = control('close');
  function blockPageInput(event) {
    if (!operation || !event.isTrusted || closeControl.contains(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  for (const type of ['pointerdown','pointerup','click','dblclick','auxclick',
    'contextmenu','touchstart','touchmove','wheel','keydown','keyup','beforeinput','paste','drop']) {
    window.addEventListener(type,blockPageInput,{capture:true,passive:false});
  }
  document.addEventListener('focusin',event=>{
    if (operation && event.target !== closeControl && event.target !== demoInput) {
      closeControl.focus({preventScroll:true});
    }
  },true);
  let demoInput;
  const familyMembers = [
    {id:'guide-self',name:'我',self:true,owner:true},
    {id:'guide-sister',name:'姐姐',self:false,owner:false}
  ];
  let familyTasks = [];

  function usePracticeFamily() {
    const original = familyContext;
    const context = {id:'guide-self',client:{
      async rpc(name,args) {
        const group={id:'guide-family',name:'我们一家',owner:true,member_count:familyMembers.length,
          open_count:familyTasks.length,members:familyMembers};
        switch(name) {
          case 'family_hub_list': return {data:[group]};
          case 'family_hub_detail': return {data:{members:familyMembers,tasks:familyTasks}};
          case 'family_hub_history':
            return {data:familyTasks.map(item=>({id:item.id,kind:'assigned',actor:'我',
              recipient:item.recipient,title:item.title,at:item.created_at}))};
          case 'family_hub_assign':
            familyTasks=[{id:args.p_id,title:args.p_title,due_at:args.p_due_at,level:args.p_level,
              created_at:new Date().toISOString(),recipient:'姐姐',sender:'我'},...familyTasks];
            return {data:args.p_id};
          default: return {data:[]};
        }
      }
    }};
    familyContext=()=>context;
    restoreFamilyContext=()=>{familyContext=original;window.familyHub.reset()};
    window.familyHub.reset();
  }

  function moveGuideIntoFamily() {
    clearFocus();
    familyDialog.append(shade,ring,guide);
    guide.classList.add('live-guide-in-family');
    ring.classList.add('live-guide-focus-in-family');
    closeControl.focus({preventScroll:true});
    moveRing(null);
  }

  function leaveFamily() {
    if(!restoreFamilyContext) return;
    if(familyDialog.open) familyDialog.close();
    guide.classList.remove('live-guide-in-family');
    ring.classList.remove('live-guide-focus-in-family');
    guide.style.removeProperty('top');
    document.body.append(shade,ring,guide);
    restoreFamilyContext();
    restoreFamilyContext=undefined;
    clearFocus();
  }

  function speak(message) {
    window.xiaobuSpeech.type(guide.querySelector('.live-guide-line'),'咕咕嘎嘎，'+message,{delay:35});
    window.xiaobuPenguinReminder?.play(guide);
  }

  function clearFocus() {
    pointed=null;
    ring.getAnimations().forEach(animation=>animation.cancel());
    ring.hidden=true;
  }

  function moveRing(target, animated = false) {
    const inFamily=guide.parentElement===familyDialog;
    const container=inFamily?familyDialog.getBoundingClientRect():null;
    const bounds=target?.getBoundingClientRect();
    if(inFamily) {
      const nearTop=!!bounds && bounds.top<container.top+familyDialog.clientHeight*.47;
      const position=nearTop?familyDialog.clientHeight-guide.offsetHeight-10:56;
      guide.style.top=(familyDialog.scrollTop+Math.max(6,position))+'px';
    }
    if(!target?.isConnected || guide.hidden || !target.getClientRects().length ||
      target.closest('#sheet:not(.on),#modal:not(.on),#xb:not(.on),.view:not(.on),dialog:not([open])')) {
      ring.hidden = true;
      return;
    }
    const scroller=target.closest('.editor-scroll,.scroll,#familyDialog');
    const area=scroller?.getBoundingClientRect();
    const x=Math.max(3,bounds.left-4,area?.left??0);
    const y=Math.max(3,bounds.top-4,area?.top??0);
    const w=Math.min(innerWidth-3,bounds.right+4,area?.right??innerWidth)-x;
    const h=Math.min(innerHeight-3,bounds.bottom+4,area?.bottom??innerHeight)-y;
    if (w<4 || h<4) {
      ring.hidden = true;
      return;
    }
    const left=inFamily?x+familyDialog.scrollLeft-container.left-familyDialog.clientLeft:x;
    const top=inFamily?y+familyDialog.scrollTop-container.top-familyDialog.clientTop:y;
    const showAboveNavigation = !operation && target.closest('#mainNav');
    guide.dataset.side = bounds.top < innerHeight * .46 || showAboveNavigation ? 'bottom' : 'top';
    ring.style.width=w+'px';
    ring.style.height=h+'px';
    ring.style.transform='translate('+left+'px,'+top+'px)';
    const radius=parseFloat(getComputedStyle(target).borderTopLeftRadius)||0;
    const roundIcon=radius>100||getComputedStyle(target).borderTopLeftRadius.endsWith('%');
    ring.style.borderRadius=Math.min(h/2,roundIcon?h/2:Math.max(8,radius+3))+'px';
    ring.hidden=false;
    if(animated && !motion.matches) ring.animate([{borderColor:'transparent'},{}], {duration:130,easing:'ease-out'});
  }
  window.addEventListener('resize',()=>moveRing(pointed));
  document.addEventListener('scroll',()=>moveRing(pointed),{capture:true,passive:true});

  function check(signal){
    if(signal.aborted) throw new DOMException('Tour stopped','AbortError');
  }
  async function pause(ms,signal){
    check(signal);
    await new Promise(resolve=>{
      const finish=()=>{
        clearTimeout(timer);
        signal.removeEventListener('abort',finish);
        resolve();
      };
      const timer=setTimeout(finish,ms);
      signal.addEventListener('abort',finish,{once:true});
    });
    check(signal);
  }
  async function find(selector,signal) {
    for(let attempt=0;attempt<35;attempt++){
      check(signal);
      const node=get(selector);
      if(node && node.getBoundingClientRect().width) return node;
      await pause(70,signal);
    }
    throw Error('Tour target unavailable: '+selector);
  }
  async function focus(selector,signal,scroll=true) {
    clearFocus();
    const target=await find(selector,signal);
    if(scroll) {
      const scroller=target.closest('.editor-scroll,.sheet.on,.scroll,#xbBody,.modal.on,#familyDialog[open]');
      if(scroller) {
        const area=scroller.getBoundingClientRect();
        const box=target.getBoundingClientRect();
        if(box.bottom>area.bottom-12 || box.top<area.top+12) {
          scroller.scrollTop+=box.top-area.top-(area.height-box.height)/2;
        }
      }
    }
    window.scrollTo(0,0);
    get('.app').scrollTop=0;
    get('.phone').scrollTop=0;
    pointed=target;
    moveRing(target,true);
    await pause(playbackPace().targetHold,signal);
    return target;
  }
  async function tap(selector,signal,{scroll=true,keepHighlight=false} = {}) {
    const target=await focus(selector,signal,scroll);
    if(!keepHighlight) clearFocus();
    if(target.matches('button[type="submit"]') && target.form) {
      // Practice keeps native form navigation disabled, but still runs the app's submit handler.
      if(!target.form.reportValidity()) throw Error('Tour form could not be submitted: '+selector);
      target.form.dispatchEvent(new SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:target}));
    } else target.click();
    if(selector==='#familyEntry' && familyDialog.open) moveGuideIntoFamily();
    await pause(playbackPace().screenHold,signal);
  }
  async function type(selector,value,signal) {
    const input=await focus(selector,signal);
    const pace=playbackPace();
    demoInput=input;
    input.focus({preventScroll:true});
    input.value='';
    for(const char of value){
      check(signal);
      input.value+=char;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      if(!motion.matches) await pause(pace.keystroke,signal);
    }
    await pause(pace.writtenHold,signal);
    demoInput=undefined;
    closeControl.focus({preventScroll:true});
  }

  function restoreReminder() {
    if(!reminder) return;
    const session=reminder;
    reminder=undefined;
    const item=task();
    if(modalId===practiceId) closeModal();
    if(!item) return;
    item.lv=session.original.lv;
    if(item.ts===session.tempTs){
      item.ts=session.original.ts;
      if(session.action!=='muted') {
        item.notified=session.original.notified;
        item.escalateCount=session.original.escalateCount;
        item.lastShownAt=session.original.lastShownAt;
      }
    }
    save();
    // Completing an open task already renders through the app's completion handler.
    if(session.action!=='completed' || session.alreadyDone) render();
  }

  const reminderModal=get('#modal');
  reminderModal.addEventListener('click',event=>{
    if(!reminder || modalId!==practiceId) return;
    if(event.target.closest('#mDone')) {
      reminder.action='completed';
      if(reminder.alreadyDone) {
        event.stopImmediatePropagation();
        closeModal();
      }
    }else if(event.target.closest('#mKnown')) {
      reminder.action='muted';
    }
  },true);
  new MutationObserver(()=>{
    if(!reminder || reminderModal.classList.contains('on')) return;
    const result=reminder.action || (task()?.ts!==reminder.tempTs?'postponed':'dismissed');
    operation?.abort();
    clearFocus();
    guide.dataset.side='bottom';
    restoreReminder();
    if(step!==1 || guide.hidden) return;
    const confirmation={
      completed:'练习任务已完成。点「下一步」，去进度里看看。',
      muted:'后续提醒已关闭。点「下一步」，继续练习。',
      postponed:'提醒时间已更新。点「下一步」，继续练习。',
      dismissed:'提醒已收起。可以重播这一步，也可以继续。'
    };
    speak(confirmation[result]);
  }).observe(reminderModal,{attributes:true,attributeFilter:['class']});

  async function createTask(signal,show=true){
    if(task()) return;
    const ids=new Set(tasks.map(item=>item.id));
    if(show){
      await tap('#quickAdd',signal,{scroll:false});
      await type('#titleInput',title,signal);
      speak('选「明天 09:00」，然后点记下来。');
      await tap('#timeChips [data-i="2"]',signal,{keepHighlight:true});
      await tap('#saveBtn',signal);
    } else {
      get('#quickAdd').click();
      const input=get('#titleInput');
      input.value=title;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      get('#timeChips [data-i="2"]').click();
      get('#saveBtn').click();
    }
    const added=tasks.find(item=>!ids.has(item.id) && item.title===title);
    if(!added) throw Error('Could not save the tour task');
    practiceId=added.id;
    clearFocus();
  }

  async function demonstrate(signal) {
    clearFocus();
    leaveFamily();
    restoreReminder();
    if(get('#sheet').classList.contains('on')) closeSheet();
    if(window.XiaoBu?._state.open) window.XiaoBu.close();
    if(step===0){
      if(!task()) await createTask(signal);
      else {
        speak('刚才那件事已经记下了，可以在「任务」里看。');
        await tap(tab('alerts'),signal,{scroll:false});
      }
      speak('记好了，明天 09:00 整理书桌。');
      return;
    }
    if(step===4){
      await tap(tab('me'),signal,{scroll:false});
      speak('家庭组在「我的」里。正式使用时，先登录邮箱账号。');
      usePracticeFamily();
      await tap('#familyEntry',signal);
      await tap('[data-hub-tab="members"]',signal);
      speak('在「成员与设置」里能生成邀请码，也可以创建或加入家庭组。');
      if(get('#hubSetup').open) await focus('#hubSetup > summary',signal);
      else await tap('#hubSetup > summary',signal);
      await focus('#hubCreateName',signal);
      await focus('#hubJoinCode',signal);
      await tap('[data-hub-tab="tasks"]',signal);
      speak('回到「待办」，选家人、写下事情，再设提醒时间。');
      await tap('#hubAddTask',signal);
      await type('#hubTaskName','一起吃晚饭',signal);
      await tap('#hubTaskSubmit',signal);
      await focus('#hubTasks .hub-task',signal);
      speak('练习提醒已出现在家庭组待办里，家人完成后可以在这里看状态。');
      return;
    }
    await createTask(signal,false);
    if(step===1){
      const pace=playbackPace();
      const item=task();
      const tempTs=Date.now()-100;
      const session={tempTs,alreadyDone:item.done,original:{ts:item.ts,lv:item.lv,notified:item.notified,
        escalateCount:item.escalateCount,lastShownAt:item.lastShownAt}};
      reminder=session;
      Object.assign(item,{ts:tempTs,lv:2,notified:false,escalateCount:0,lastShownAt:0});
      if(session.alreadyDone) openModal(item.id,true);
      else checkReminders();
      if(modalId!==practiceId || !reminderModal.classList.contains('on')) {
        restoreReminder();
        throw Error('Tour reminder did not open');
      }
      await pause(pace.screenHold,signal);
      if(reminder!==session) return;
      pointed=get('#mDone') || reminderModal.querySelector('.penguin-bubble');
      moveRing(pointed,true);
      speak('这就是普通提醒，你可以完成或推迟。');
      await pause(pace.targetHold,signal);
    }else if(step===2){
      await tap(tab('alerts'),signal,{scroll:false});
      const item=task();
      if(!item.done) {
        await tap('#v2Groups [data-v2id="'+CSS.escape(item.id)+'"] .ring',signal);
      }
      speak('完成啦。现在去「进度」，看看这条任务记在哪天。');
      await tap(tab('calendar'),signal,{scroll:false});
      const date='#calGrid [data-key="'+dayKey(item.ts)+'"]';
      if(!get(date)) await tap('#calNext',signal);
      await tap(date,signal);
      speak('日历上的日期可以点开，查看当天的安排。');
    }else{
      await tap('#xiaobuBtn',signal,{scroll:false});
      await find('#xb.on .room-stage[data-activity] .room-mascot:not([hidden])',signal);
      await pause(playbackPace().screenHold,signal);
      await type('#xbText','明天 9 点提醒我交作业',signal);
      await tap('#xbSend',signal,{scroll:false});
      speak('在对话里也能记一件事，刚才那条已经提交给小步了。');
      await find('#xb .room-response-card:not([hidden])',signal);
      await focus('#xb .room-bubble:not([hidden])',signal,false);
    }
  }

  function showStep(index){
    clearFocus();
    leaveFamily();
    restoreReminder();
    if(get('#sheet').classList.contains('on')) closeSheet();
    if(window.XiaoBu?._state.open) window.XiaoBu.close();
    if(calSelected) get('#backToday').click();
    v2GoTab('today');
    step=index;
    const [heading,message,selector]=stages[step];
    guide.querySelector('.live-guide-step').textContent=(step+1)+' / '+stages.length+' · '+heading;
    control('back').disabled=step===0;
    control('play').textContent='演示这一步';
    control('next').textContent=step===stages.length-1?'结束导览':'下一步';
    guide.dataset.side='bottom';
    pointed=selector?get(selector):null;
    moveRing(pointed);
    speak(message);
  }
  function leave() {
    operation?.abort();
    guide.hidden=true;
    clearFocus();
    leaveFamily();
    restoreReminder();
    window.xiaobuSpeech.stop(guide.querySelector('.live-guide-line'));
    window.xiaobuPenguinReminder?.stop(guide);
    parent.postMessage({type:'xiaobu-tour-done'},'*');
  }
  function start(){
    guide.hidden=false;
    showStep(0);
    control('play').focus({preventScroll:true});
    parent.postMessage({type:'xiaobu-tour-ready'},'*');
  }

  familyDialog.addEventListener('close',()=>{
    if(familyDialog.open)return;
    if(restoreFamilyContext) {
      operation?.abort();
      leaveFamily();
    }
  });
  guide.addEventListener('click',async event=>{
    const action=event.target.closest('[data-tour]')?.dataset.tour;
    if(action==='close'){leave();return}
    if(operation) return;
    if(action==='back' && step>0) showStep(step-1);
    if(action==='next') {
      if(step===stages.length-1) leave();
      else showStep(step+1);
    }
    if(action!=='play') return;
    operation=new AbortController();
    document.documentElement.classList.add('live-guide-playing');
    closeControl.focus({preventScroll:true});
    const signal=operation.signal;
    control('back').disabled=true;
    control('next').disabled=true;
    control('play').disabled=true;
    control('play').textContent='演示中';
    try {
      await demonstrate(signal);
    }catch(error){
      if(error.name!=='AbortError') {
        console.error(error.message);
        speak('这一步没能播完，可以再点一次演示。');
      }
    }finally{
      operation=undefined;
      demoInput=undefined;
      document.documentElement.classList.remove('live-guide-playing');
      control('back').disabled=step===0;
      control('next').disabled=false;
      control('play').disabled=false;
      control('play').textContent='重播这一步';
    }
  });

  const boot=get('#bootSplash');
  if(boot.classList.contains('off')) start();
  else {
    const observer=new MutationObserver(()=>{
      if(!boot.classList.contains('off')) return;
      observer.disconnect();
      start();
    });
    observer.observe(boot,{attributes:true,attributeFilter:['class']});
  }
})();
