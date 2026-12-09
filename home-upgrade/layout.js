(() => {
  if(window.xiaobuTourPractice&&!window.xiaobuTourRefresh) return;
  const searchIcon='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>';
  const plusIcon='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  document.addEventListener('DOMContentLoaded',()=>{
    const el=id=>document.getElementById(id);
    const taskView=el('view-alerts'), progress=el('view-calendar');
    const today=()=>dayKey(Date.now());
    const header=(title,description)=>`<header class="up-page-heading"><div><h1>${title}</h1>${description?`<p>${description}</p>`:''}</div></header>`;
    let lastNotice;

    el('v2Home').insertAdjacentHTML('beforeend',`
      <section class="up-overview" aria-label="今日任务概览">
        <dl><div><dd id="upToday">0</dd><dt>今日待办</dt></div><div><dd id="upOverdue">0</dd><dt>已逾期</dt></div><div><dd id="upDone">0</dd><dt>今天完成</dt></div></dl>
        <img src="xiaobu-penguin.png" alt="" width="90" height="90">
      </section>
      <button type="button" id="upOpenCapture" class="up-capture-launch"><span class="up-capture-icon">${plusIcon}</span><span><strong>快速添加</strong><small>比如，明早提醒我交作业</small></span></button>
      <div class="up-notice" data-up-notice hidden role="status"></div>`);
    const todoSection=el('todoList').closest('.sec');
    todoSection.querySelector('.sec-title').textContent='今天待办';
    el('overdueSec').querySelector('.sec-title').textContent='逾期待处理';
    el('postponeAll').textContent='批量推迟';
    todoSection.after(el('dayJump'));
    el('dayJump').after(Object.assign(document.createElement('section'),{id:'upHomeHabits',className:'sec'}));
    el('upHomeHabits').innerHTML='<div class="sec-head"><span class="sec-title">习惯打卡</span><button class="mini-btn" id="upSeeHabits" type="button">查看习惯</button></div><div id="upHabitCards"></div>';
    el('doneSec').innerHTML='<details class="up-disclosure"><summary><span class="sec-title">今天完成</span><span id="doneCount" class="sec-count"></span><span class="up-chevron" aria-hidden="true">›</span></summary><div id="doneList"></div></details>';

    const v2Tasks=el('v2Tasks');
    v2Tasks.querySelector('.v2-page-hi').replaceWith(document.createRange().createContextualFragment(header('任务')));
    // The existing task renderer owns this counter even when the layout does not display it.
    v2Tasks.querySelector('.up-page-heading').insertAdjacentHTML('beforeend','<span id="v2TasksCount" hidden></span>');
    v2Tasks.querySelector('.up-page-heading').insertAdjacentHTML('afterend',`
      <div class="up-view-switch" aria-label="任务视图"><button type="button" data-up-pane="tasks" aria-pressed="true">任务清单</button><button type="button" data-up-pane="habits" aria-pressed="false">习惯打卡</button></div>
      <label class="up-search" for="upTaskSearch">${searchIcon}<input type="search" id="upTaskSearch" aria-label="搜索任务" placeholder="搜索任务" autocomplete="off"></label>
      <div class="up-notice" data-up-notice hidden role="status"></div>`);
    el('v2Groups').insertAdjacentHTML('afterend','<p class="up-list-empty" id="upNoResults" hidden>没找到匹配的任务。</p><details class="up-disclosure up-task-categories"><summary>分类统计<span class="up-chevron" aria-hidden="true">›</span></summary></details>');
    v2Tasks.querySelector('.up-task-categories').append(v2Tasks.querySelector('.v2-cats'));
    v2Tasks.insertAdjacentHTML('beforeend','<details class="up-disclosure up-task-reminders"><summary>提醒设置<span class="up-chevron" aria-hidden="true">›</span></summary></details>');
    v2Tasks.querySelector('.up-task-reminders').append(el('alertList').closest('.sec'),el('demoBtn').closest('.sec'));
    taskView.dataset.upPane='tasks';

    const monthSection=el('calGrid').closest('.sec');
    progress.prepend(document.createRange().createContextualFragment(header('进度','点选日期，查看当天的事项。')),monthSection);
    monthSection.after(Object.assign(document.createElement('section'),{id:'upHistory',className:'sec'}));
    el('upHistory').innerHTML='<div class="sec-head"><span class="sec-title">最近完成</span></div><ul id="upHistoryList"></ul>';

    document.body.insertAdjacentHTML('beforeend',`
      <dialog id="upCapture" class="up-dialog phone-dialog" aria-labelledby="upCaptureTitle">
        <form id="upCaptureForm" novalidate>
          <header class="up-dialog-heading"><div><h2 id="upCaptureTitle">快速添加</h2><p>先说要做什么，再确认提醒时间。</p></div><button type="button" class="up-dialog-close" data-up-close aria-label="关闭">×</button></header>
          <label for="upPhrase">想记什么</label><textarea id="upPhrase" rows="2" maxlength="160" placeholder="明早提醒我交作业" autofocus></textarea>
          <button type="button" class="up-example" id="upExample">试试「明早提醒我交作业」</button>
          <div class="up-recognition" id="upRecognition" hidden>
            <label for="upTaskTitle">事项</label><input type="text" id="upTaskTitle" maxlength="100">
            <label for="upTaskWhen">提醒时间</label><input type="datetime-local" id="upTaskWhen">
            <p id="upRuleHint" aria-live="polite"></p>
          </div>
          <p id="upCaptureError" class="up-error" role="alert" hidden></p>
          <div class="up-dialog-actions"><button type="button" id="upAdvanced" class="up-secondary">更多选项</button><button type="submit" class="up-primary" id="upCaptureSubmit">识别内容</button></div>
        </form>
      </dialog>
      <dialog id="upBatch" class="up-dialog" aria-labelledby="upBatchTitle">
        <header class="up-dialog-heading"><div><h2 id="upBatchTitle">批量推迟</h2><p id="upBatchInfo" class="task-meta-time"></p></div><button type="button" class="up-dialog-close" data-up-close aria-label="关闭">×</button></header>
        <div class="up-dialog-actions"><button type="button" class="up-secondary" data-up-close>取消</button><button type="button" class="up-primary" id="upBatchConfirm">确认推迟</button></div>
      </dialog>`);

    const capture=el('upCapture'), phrase=el('upPhrase'), recognition=el('upRecognition');
    const timeInput=el('upTaskWhen'), titleInput=el('upTaskTitle'), error=el('upCaptureError');
    let captureDraft;
    let batchSelection;
    function openCapture() {
      if(document.documentElement.lang!=='zh-CN'||typeof capture.showModal!=='function'){
        resetSheet();openSheet();return;
      }
      el('upCaptureForm').reset();
      recognition.hidden=true;
      error.hidden=true;
      el('upCaptureSubmit').textContent='识别内容';
      captureDraft=null;
      showPhoneDialog(capture);
    }
    function readCapturePhrase(raw){
      const rule=parseTaskRecurrence(raw);
      const parsed=parseSmart(rule.text);
      const invalidTime=!parsed.ts&&/(?:\d{1,2}\s*[:：]\s*\d{2}|[\d零一二两三四五六七八九十]+\s*点|\d{1,2}月\d{1,2}[号日])/u.test(rule.text);
      const defaultTime=presetTime(1)>Date.now()?presetTime(1):presetTime(2);
      const title=taskTitleFromPhrase(rule.text,parsed.ts);
      const recurring=rule.repeat!=='none';
      const ts=parsed.ts||(invalidTime?null:recurring?presetTime(1):defaultTime);
      return {title,lv:parsed.lv,ts:ts&&recurring?firstRecurringTime(ts,rule.weekMask):ts,
        repeat:rule.repeat,weekMask:rule.weekMask,defaulted:!parsed.ts&&!invalidTime};
    }
    function parseCapture() {
      const raw=phrase.value.trim();
      if (!raw) {error.textContent='先写一句要记的事。';error.hidden=false;phrase.focus();return;}
      const parsed=captureDraft=readCapturePhrase(raw);
      titleInput.value=parsed.title;
      timeInput.value=parsed.ts?dayKey(parsed.ts)+'T'+timeStr(parsed.ts):'';
      recognition.hidden=false;
      error.hidden=true;
      const frequency=repeatLabel(parsed);
      const hint=!titleInput.value?'还缺一个要做的事项。'
        :!timeInput.value?'未能识别这个时间，请选一个提醒时间。'
        :parsed.defaulted?'未写提醒时间，暂设为'+fullTime(parsed.ts)+'，可以修改。'
        :parsed.lv===3?'已标为重要任务。':'确认后会显示在首页和任务清单。';
      el('upRuleHint').textContent=(frequency?frequency+'提醒。':'')+hint;
      el('upCaptureSubmit').textContent='确认记下';
      if(!titleInput.value)titleInput.focus();
      else if(!timeInput.value)timeInput.focus();
    }
    phrase.addEventListener('input',()=>{
      recognition.hidden=true;error.hidden=true;el('upCaptureSubmit').textContent='识别内容';
    });
    el('upExample').onclick=()=>{phrase.value='明早提醒我交作业';parseCapture();};
    el('upOpenCapture').onclick=openCapture;
    function selectedCaptureTime(){
      const ts=parseLocalDT(timeInput.value);
      return Number.isFinite(ts)&&captureDraft&&captureDraft.repeat!=='none'?firstRecurringTime(ts,captureDraft.weekMask):ts;
    }
    timeInput.addEventListener('change',()=>{
      if(!captureDraft||captureDraft.repeat==='none')return;
      const ts=selectedCaptureTime();
      if(Number.isFinite(ts))timeInput.value=dayKey(ts)+'T'+timeStr(ts);
    });
    el('upAdvanced').onclick=()=>{
      const draft=recognition.hidden?readCapturePhrase(phrase.value.trim())
        :{...captureDraft,title:titleInput.value.trim(),ts:selectedCaptureTime()};
      capture.close();
      if(draft.title&&draft.ts)fillSheet(draft);
      else {resetSheet();el('titleInput').value=draft.title;}
      openSheet();
    };
    el('upCaptureForm').onsubmit=event=>{
      event.preventDefault();
      if(!capture.open)return;
      if(recognition.hidden){parseCapture();return;}
      const title=titleInput.value.trim(),ts=selectedCaptureTime();
      if(!title||!Number.isFinite(ts)||ts<=0){
        error.textContent=!title?'补上要记的事项。':'请选择一个有效的提醒时间。';error.hidden=false;
        (!title?titleInput:timeInput).focus();return;
      }
      if(tasks.length>=DLIMIT.tasks){error.textContent='任务已达存储上限。';error.hidden=false;return;}
      const {lv,repeat,weekMask}=captureDraft;
      const task=sanitizeTask({id:makeId('up-',new Set(tasks.map(item=>item.id))),title,ts,lv,repeat,weekMask,created:Date.now()});
      if(!task){error.textContent='事项无法保存，请检查标题。';error.hidden=false;return;}
      tasks.unshift(task);
      if(!saveCurrent()){
        tasks.shift();saveCurrent();
        error.textContent='本地存储写入失败，尚未保存。';error.hidden=false;return;
      }
      calSelected=null;
      el('upTaskSearch').value='';v2Filter='all';showPane('tasks');
      render();capture.close();
      notify('已记下',task.title,'查看任务',()=>{
        el('upTaskSearch').value='';
        v2GoTab('alerts','all');showPane('tasks');
        requestAnimationFrame(()=>{
          const row=el('v2Groups').querySelector('[data-v2id="'+CSS.escape(task.id)+'"]');
          if(!row)return;
          setV2GroupClosed(row.closest('.v2-group'),false);
          row.scrollIntoView({block:'nearest'});
        });
      });
    };
    document.querySelectorAll('[data-up-close]').forEach(button=>button.onclick=()=>button.closest('dialog').close());

    el('postponeAll').onclick=()=>{
      const overdue=tasks.filter(task=>!task.done&&task.special!=='terminus'&&isOver(task.ts));
      if(!overdue.length)return;
      const target=postponeTs(20);
      batchSelection={source:tasks, selected:new Set(overdue), target};
      el('upBatchInfo').textContent=`将 ${overdue.length} 项逾期任务推迟到 ${fullTime(target)}。`;
      el('upBatch').showModal();
    };
    el('upBatchConfirm').onclick=()=>{
      const batch=batchSelection;
      el('upBatch').close();
      if(!batch||batch.source!==tasks||batch.target<=Date.now())return;
      const overdue=tasks.filter(task=>batch.selected.has(task)&&!task.done&&isOver(task.ts));
      if(!overdue.length)return;
      for(const task of overdue){task.ts=batch.target;task.notified=false;task.escalateCount=0;task.lastShownAt=0;}
      save();render();
      notify(`已推迟 ${overdue.length} 项`,fullTime(batch.target),'查看安排',()=>gotoCalDay(dayKey(batch.target)),true);
    };

    function notify(label, detail, action, run, isTime=false){
      lastNotice={source:tasks,label,detail,action,run,isTime};
      refreshNotice();
    }
    function refreshNotice() {
      for(const notice of document.querySelectorAll('[data-up-notice]')){
        notice.hidden=!lastNotice;
        notice.replaceChildren();
        if(!lastNotice)continue;
        const text=document.createElement('span');
        const label=document.createElement('span');label.textContent=lastNotice.label;
        const detail=document.createElement('span');detail.textContent=lastNotice.detail;
        if(lastNotice.isTime)detail.className='task-meta-time';
        else detail.setAttribute('data-locale-ignore','');
        text.append(label,' · ',detail);
        const button=document.createElement('button');button.type='button';button.textContent=lastNotice.action;button.onclick=lastNotice.run;
        notice.append(text,button);
      }
    }
    function showPane(pane){
      taskView.dataset.upPane=pane;
      taskView.querySelectorAll('[data-up-pane]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.upPane===pane)));
    }
    taskView.querySelectorAll('[data-up-pane]').forEach(button=>button.onclick=()=>showPane(button.dataset.upPane));
    el('upSeeHabits').onclick=()=>{v2GoTab('alerts');showPane('habits');};
    el('v2Bell').onclick=()=>{v2GoTab('alerts','all');showPane('tasks');taskView.querySelector('.up-task-reminders').open=true;};
    function searchTasks(){
      const search=el('upTaskSearch').value.trim().toLocaleLowerCase();
      if(v2Filter==='done'){el('upNoResults').hidden=true;return}
      let matches=0;
      const groups=el('v2Groups').querySelectorAll('.v2-group');
      for(const group of groups){
        let visible=0;
        const rows=group.querySelectorAll('.v2-task');
        for(const row of rows){
          const has=!search||(row.querySelector('.tt')?.textContent||'').toLocaleLowerCase().includes(search);
          row.hidden=!has;
          visible+=Number(has);
          if(row.dataset.v2state!=='done'&&!row.querySelector('.up-task-snooze')){
            const snooze=document.createElement('button');snooze.type='button';snooze.className='up-task-snooze';snooze.textContent='推迟';
            snooze.onclick=event=>{event.stopPropagation();openLate(row.dataset.v2id);};
            row.append(snooze);
          }
        }
        const count=group.querySelector('.v2-group-h .n');
        if(count)count.textContent=`${search?visible:rows.length} 件`;
        group.hidden=!visible;
        matches+=visible;
        setV2GroupClosed(group,!(search&&visible)&&v2FoldedGroups.has(group.dataset.v2group));
      }
      el('upNoResults').hidden=!search||matches>0;
    }
    el('upTaskSearch').addEventListener('input',()=>{if(v2Filter==='done')renderTasksV2();else searchTasks()});
    new MutationObserver(searchTasks).observe(el('v2Groups'),{childList:true});

    function homeCounts(){
      const key=focusKey();
      el('upToday').textContent=tasks.filter(task=>!task.done&&task.special!=='terminus'&&dayKey(task.ts)===key).length;
      el('upOverdue').textContent=tasks.filter(task=>!task.done&&task.special!=='terminus'&&dayKey(task.ts)<today()).length;
      el('upDone').textContent=tasks.filter(task=>task.done&&dayKey(task.ts)===key).length;
      const cards=[...el('todoList').querySelectorAll(':scope > .habit-card')];
      el('upHabitCards').replaceChildren(...cards);
      if(!cards.length){const note=document.createElement('p');note.className='up-list-empty';note.textContent=habits.length?'今天的习惯已打卡。':'还没有习惯。';el('upHabitCards').append(note);}
      if(!el('todoList').children.length){const empty=document.createElement('p');empty.className='up-list-empty';empty.textContent='今天没有待办了。';el('todoList').append(empty);}
    }
    function renderHistory(){
      const rows=(meta.history||[]).slice().reverse().sort((a,b)=>b.at-a.at).slice(0,4).map(record=>{
        const item=document.createElement('li'),title=document.createElement('span'),time=document.createElement('time');
        title.setAttribute('data-locale-ignore','');title.textContent=record.title;
        time.className='task-meta-time';time.textContent=fullTime(record.at);
        item.append(title,time);return item;
      });
      if(!rows.length){const item=document.createElement('li');item.textContent='还没有完成记录';rows.push(item);}
      el('upHistoryList').replaceChildren(...rows);
    }
    window.xiaobuHomeLayout={
      afterRender(){
        if(lastNotice&&lastNotice.source!==tasks){lastNotice=undefined;refreshNotice();}
        homeCounts();renderHistory();
      },
      taskCompleted(task,record){
        if(!document.querySelector('#view-today.on,#view-alerts.on'))return;
        const owner=tasks;
        notify('已完成',task.title,'撤销完成',()=>{
          if(tasks===owner&&tasks.includes(task)&&task.done){
            const index=meta.history.indexOf(record);
            if(index>=0)meta.history.splice(index,1);
            toggleDone(task.id,true);
          }
          lastNotice=undefined;refreshNotice();
        });
      }
    };
    el('mainNav').addEventListener('click',event=>{
      const tab=event.target.closest('[data-tab]');
      if(tab?.dataset.tab==='today')calSelected=null;
      if(tab?.dataset.tab==='alerts')showPane('tasks');
    },true);

    document.documentElement.dataset.homeUpgrade='on';
    render();
  },{once:true});
})();
