'use strict';

window.familyHub=(()=>{
  let groups=[],activeId='',section='tasks',details=null,feed=[],historyMore=false,available=null;
  let request=null,sendDraft=null,editTask=null,syncRequest=null,accountKey='',renderApp=()=>{};
  const safeAvatar=avatar=>typeof avatar==='string'&&avatar.startsWith('data:image/jpeg;base64,')?avatar:'';
  const group=()=>groups.find(item=>item.id===activeId);
  const asList=value=>Array.isArray(value)?value:[];
  const dateLabel=value=>value?fullTime(Date.parse(value)):'';
  const errorCopy=error=>{
    const message=error?.message||'';
    if(message.includes('family_group_unavailable'))return '这个家庭组或成员已不可用，请刷新。';
    if(message.includes('family_sender_required'))return '只有发起人可以编辑或删除这条提醒。';
    if(message.includes('family_owner_required'))return '只有组主可以管理邀请和其他成员。';
    if(message.includes('family_already_member'))return '你已经在这个家庭组里。';
    if(message.includes('family_invalid_name'))return '家庭组名称需要 1 至 24 个字。';
    return familyMessage(error);
  };

  function status(message=''){$('hubStatus').textContent=message}
  function paintAvatars(root,people){
    root.querySelectorAll('[data-hub-avatar]').forEach(el=>{
      const person=people[Number(el.dataset.hubAvatar)];
      if(person)paintAccountAvatar(el,person.name,safeAvatar(person.avatar));
    });
  }
  function avatar(index){return '<span class="acc-avatar hub-avatar" data-hub-avatar="'+index+'" aria-hidden="true"></span>'}
  function paintEntry(){
    const item=group()||groups[0],summary=$('familyEntrySummary'),faces=$('familyEntryAvatars');
    summary.textContent=item?item.name+' · '+item.open_count+' 件待完成':'查看家人待办和添加记录';
    const people=item?asList(item.members):[];
    faces.innerHTML=people.slice(0,3).map((_,i)=>avatar(i)).join('');
    paintAvatars(faces,people);
  }
  function reset(){
    const key=familyContext()?.id||'';
    if(key===accountKey)return;
    accountKey=key;groups=[];activeId='';section='tasks';details=null;feed=[];historyMore=false;available=null;
    sendDraft=null;request=null;syncRequest=null;
    $('familyHub').hidden=true;$('familyLegacy').hidden=false;
    $('hubCreateForm').reset();$('hubJoinForm').reset();
    clearPanelDraft();paintEntry();status();
  }
  function clearPanelDraft(){
    $('hubCode').value='';$('hubCodeWrap').hidden=true;
    closeTaskEditor();
  }
  async function fetchGroups(context){
    const data=await familyRpc(context,'family_hub_list');
    if(!familyIsCurrent(context))return false;
    available=true;groups=asList(data);
    if(!group()){activeId=groups[0]?.id||'';details=null}
    paintEntry();
    return true;
  }
  async function fetchDetail(context,id){
    const data=await familyRpc(context,'family_hub_detail',{p_group:id});
    if(!familyIsCurrent(context)||activeId!==id)return false;
    details=data;
    return true;
  }
  async function fetchFeed(context,append=false){
    const id=activeId;
    if(!id)return;
    const data=await familyRpc(context,'family_hub_history',{p_group:id,p_before:append?(feed.at(-1)?.id||null):null});
    if(!familyIsCurrent(context)||activeId!==id)return;
    const next=asList(data);
    feed=append?feed.concat(next):next;
    historyMore=next.length===40;
    renderHistory();
  }
  async function open(context){
    $('familyLegacy').hidden=true;
    try{
      if(!await fetchGroups(context))return;
    }catch(error){
      if(error?.code!=='PGRST202')throw error;
      if(!familyIsCurrent(context))return;
      available=false;$('familyHub').hidden=true;$('familyLegacy').hidden=false;
      return loadFamilyLinks(context);
    }
    if(!$('familyDialog').open)return;
    section='tasks';feed=[];historyMore=false;clearPanelDraft();
    $('familyLegacy').hidden=true;$('familyHub').hidden=false;
    if(activeId)await fetchDetail(context,activeId);
    if(!familyIsCurrent(context))return;
    render();
  }
  async function preview(){
    const context=familyContext();
    if(!context||available===false||document.hidden)return;
    try{await fetchGroups(context)}
    catch(error){if(error?.code==='PGRST202'&&familyIsCurrent(context))available=false}
  }
  function render(){
    const item=group(),people=asList(details?.members);
    $('hubGroupBody').hidden=!item;
    $('hubEmpty').hidden=!!item;
    $('hubGroupPicker').hidden=groups.length<2;
    $('hubGroupPicker').innerHTML=groups.map(g=>'<option value="'+attrEsc(g.id)+'">'+esc(g.name)+'</option>').join('');
    $('hubGroupPicker').value=activeId;
    const setup=$('hubSetup'),place=$(item?'hubMemberSetup':'hubSetupSlot');
    if(setup.parentNode!==place)place.appendChild(setup);
    if(!item)$('hubSetup').open=true;
    if(!item)return;
    $('hubName').textContent=item.name;
    $('hubStats').textContent=item.member_count+' 位成员 · '+item.open_count+' 件待完成';
    const faces=$('hubAvatars');
    faces.innerHTML=people.slice(0,5).map((_,i)=>avatar(i)).join('');
    paintAvatars(faces,people);
    $('hubTaskRecipient').innerHTML=people.filter(person=>!person.self).map(person=>'<option value="'+attrEsc(person.id)+'">'+esc(person.name)+'</option>').join('');
    $('hubAddTask').disabled=!people.some(person=>!person.self);
    $('hubInviteHint').hidden=!$('hubAddTask').disabled;
    $('hubInvite').hidden=!item.owner;
    if(document.activeElement!==$('hubRenameName'))$('hubRenameName').value=item.name;
    $('hubMembers').innerHTML=people.map((person,index)=>'<li class="hub-member">'+avatar(index)+
      '<span class="hub-person"><strong>'+esc(person.name)+'</strong><small>'+ (person.owner?'组主':person.self?'我':'成员')+'</small></span>'+
      (!person.owner&&(item.owner||person.self)?'<button class="mini-btn" type="button" data-hub-remove="'+attrEsc(person.id)+'">'+(person.self?'退出':'移除')+'</button>':'')+'</li>').join('');
    paintAvatars($('hubMembers'),people);
    renderTasks();
    renderHistory();
    selectSection(section);
  }
  function renderTasks(){
    const tasksList=asList(details?.tasks);
    $('hubTasks').innerHTML=tasksList.length?tasksList.map(task=>'<li class="hub-task">'+
      '<div class="hub-row"><strong>'+esc(task.title)+'</strong><span class="hub-state'+(task.completed_at?' done':'')+'">'+(task.completed_at?'已完成':'待完成')+'</span></div>'+
      '<div class="hub-task-meta"><span>'+esc(task.recipient)+'负责</span><span>'+esc(task.sender)+'添加</span></div>'+
      '<div class="hub-task-meta"><span>'+esc(dateLabel(task.due_at))+'</span><span>'+esc((LV[task.level]||LV[1]).n)+'</span></div>'+
      '<div class="hub-task-actions">'+
      (task.self?'<button class="mini-btn" type="button" data-hub-task="'+attrEsc(task.id)+'">'+(task.completed_at?'恢复待办':'标记完成')+'</button>':'')+
      (task.editable?'<button class="mini-btn" type="button" data-hub-edit="'+attrEsc(task.id)+'">编辑</button><button class="mini-btn hub-delete" type="button" data-hub-delete="'+attrEsc(task.id)+'">删除</button>':'')+'</div>'+
      '</li>').join(''):'<li class="hub-empty">这里还没有家庭组待办</li>';
  }
  function renderHistory(){
    $('hubHistory').innerHTML=feed.length?feed.map(event=>{
      const action=event.kind==='completed'?'完成了':event.kind==='reopened'?'恢复了':event.kind==='edited'?'编辑了':event.kind==='deleted'?'删除了':('给「'+event.recipient+'」添加了');
      return '<li class="hub-event"><span class="hub-event-dot" aria-hidden="true"></span>'+
        '<div><strong>'+esc(event.actor+action+'「'+event.title+'」')+'</strong><small>'+esc(dateLabel(event.at))+'</small></div></li>';
    }).join(''):'<li class="hub-empty">还没有添加或完成记录</li>';
    $('hubHistoryMore').hidden=!historyMore;
  }
  function selectSection(next){
    section=next;
    $('hubTabs').querySelectorAll('[data-hub-tab]').forEach(button=>{
      const selected=button.dataset.hubTab===section;
      button.setAttribute('aria-pressed',String(selected));
      $('hubPane-'+button.dataset.hubTab).hidden=!selected;
    });
  }
  async function act(action){
    const context=familyContext();
    if(request||!context)return;
    const token={};request=token;status('处理中…');
    try{
      const message=await action(context);
      if(familyIsCurrent(context))status(message||'');
    }catch(error){
      if(familyIsCurrent(context))status(errorCopy(error));
    }finally{if(request===token)request=null}
  }
  async function reload(context,requestedId=activeId){
    if(!await fetchGroups(context))return;
    if(groups.some(g=>g.id===requestedId))activeId=requestedId;
    details=null;
    if(activeId)await fetchDetail(context,activeId);
    if(!familyIsCurrent(context))return;
    if(section==='history')await fetchFeed(context);
    render();
  }
  function bindForm(id,action){
    $(id).addEventListener('submit',event=>{event.preventDefault();act(action)});
  }
  function closeTaskEditor(){
    $('hubAssignForm').reset();$('hubAssignForm').hidden=true;
    editTask=null;sendDraft=null;
  }
  function openTaskEditor(task){
    closeTaskEditor();
    editTask=task||null;
    $('hubTaskFormTitle').textContent=task?'编辑发给「'+task.recipient+'」的提醒':'为家人添加待办';
    $('hubTaskSubmit').textContent=task?'保存修改':'发送给家人';
    $('hubTaskRecipientRow').hidden=!!task;
    $('hubTaskRecipient').disabled=!!task;
    const ts=task?Date.parse(task.due_at):Date.now()+3600000;
    $('hubTaskDue').value=dayKey(ts)+'T'+timeStr(ts);
    $('hubTaskName').value=task?.title||'';
    $('hubTaskLevel').value=String(task?.level||1);
    $('hubAssignForm').hidden=false;
    $('hubTaskName').focus();
  }
  async function removeAssignment(context,task){
    await familyRpc(context,'family_hub_delete',{p_delivery:task.id});
    if(!familyIsCurrent(context))return;
    if(editTask?.id===task.id)closeTaskEditor();
    await reload(context);
    return '提醒已删除。';
  }
  async function submitAssignment(context){
    const to=$('hubTaskRecipient').value,title=$('hubTaskName').value.trim(),ts=parseLocalDT($('hubTaskDue').value),level=Number($('hubTaskLevel').value);
    if(editTask){
      const old=Date.parse(editTask.due_at),sameMinute=ts===Math.floor(old/60000)*60000;
      if(!title||!Number.isFinite(ts)||(!sameMinute&&ts<=Date.now()))return '请填写事项。新的提醒时间需要晚于现在。';
      await familyRpc(context,'family_hub_edit',{p_delivery:editTask.id,p_title:title,p_due_at:new Date(sameMinute?old:ts).toISOString(),p_level:level});
      if(!familyIsCurrent(context))return;
      closeTaskEditor();await reload(context);
      return '修改已保存。';
    }
    if(!to||!title||!Number.isFinite(ts)||ts<=Date.now())return '请填写事项并选择未来的提醒时间。';
    const key=JSON.stringify([activeId,to,title,ts,level]);
    if(sendDraft?.key!==key)sendDraft={key,id:crypto.randomUUID()};
    await assign(context,{group_id:activeId,recipient_id:to},sendDraft.id,title,ts,level);
    if(!familyIsCurrent(context))return;
    clearPanelDraft();await reload(context);
    return '已发给家人。';
  }
  function markReceivedDone(id,done,record=false){
    const task=tasks.find(item=>item.id==='family-'+id);
    if(!task)return false;
    const different=!!task.done!==done,changed=different||!task.familyCompletionSynced;
    task.familyCompletionSynced=true;
    task.done=done;
    if(different&&done){task.notified=true;if(record)recordHistory(task,false)}
    if(different&&!done){task.notified=false;task.escalateCount=0;task.lastShownAt=0}
    return changed;
  }
  function queue(task){
    const id=familySourceId(task),context=familyContext();
    if(!id||task.id!=='family-'+id||!context)return;
    const old=asList(meta.familyHubCompletion).filter(item=>item.id!==id);
    meta.familyHubCompletion=old.concat({id,done:!!task.done,token:crypto.randomUUID()});
    setTimeout(sync,0);
  }
  async function loadReceivedStates(context,ids){
    try{return asList(await familyRpc(context,'family_hub_sync',{p_ids:ids}))}
    catch(error){
      if(error?.code!=='PGRST202')throw error;
      return asList(await familyRpc(context,'family_hub_status',{p_ids:ids}));
    }
  }
  function applyRemoteChange(row,local){
    const id=row.delivery_id,notices=asList(meta.familyNotice);
    if(row.deleted_at){
      const removed=tasks.filter(task=>familySourceId(task)===id);
      removed.forEach(task=>{
        closeTaskEditors(task.id);
        if(lightReminderId===task.id)dismissLightReminder();
      });
      tasks=tasks.filter(task=>familySourceId(task)!==id);
      meta.familyNotice=notices.filter(item=>item.id!==id);
      if(notices.some(item=>item.id===id)&&$('familyNotice').open)$('familyNotice').close();
      return removed.length>0||meta.familyNotice.length!==notices.length;
    }
    const edited=Date.parse(row.edited_at),due=Date.parse(row.due_at);
    if(!local||!(edited>(local.familyRemoteEditedAt||0))||typeof row.title!=='string'||!Number.isFinite(due))return false;
    if(local.ts!==due||local.lv!==row.level){
      local.notified=!!local.done;local.lastShownAt=0;local.escalateCount=0;
      if(lightReminderId===local.id)dismissLightReminder();
      if(modalId===local.id)closeModal();
    }
    Object.assign(local,{title:row.title,ts:due,lv:row.level,familyRemoteEditedAt:edited});
    meta.familyNotice=notices.map(item=>item.id===id?{...item,title:row.title,ts:due}:item);
    if(notices.some(item=>item.id===id)&&$('familyNotice').open)$('familyNotice').close();
    return true;
  }
  async function sync(){
    const context=familyContext();
    if(!context||document.hidden||syncRequest?.id===context.id)return;
    const possible=tasks.filter(t=>t.id==='family-'+familySourceId(t));
    const queue=asList(meta.familyHubCompletion);
    if(!queue.length&&!possible.length)return;
    syncRequest=context;
    try{
      for(const change of queue){
        await familyRpc(context,'family_hub_set_done',{p_delivery:change.id,p_done:change.done}).catch(error=>{
          if(!error?.message?.includes('family_group_unavailable'))throw error;
        });
        if(!familyIsCurrent(context))return;
        meta.familyHubCompletion=asList(meta.familyHubCompletion).filter(item=>item.token!==change.token);
        const task=tasks.find(item=>item.id==='family-'+change.id);
        if(task)task.familyCompletionSynced=true;
        saveCurrent();
      }
      let changed=false;
      for(let start=0;start<possible.length;start+=100){
        const batch=possible.slice(start,start+100),byId=new Map(batch.map(task=>[familySourceId(task),task]));
        const rows=await loadReceivedStates(context,[...byId.keys()]);
        if(!familyIsCurrent(context))return;
        for(const row of rows){
          if(asList(meta.familyHubCompletion).some(item=>item.id===row.delivery_id))continue;
          const local=byId.get(row.delivery_id);
          if(applyRemoteChange(row,local))changed=true;
          if(row.deleted_at)continue;
          if(local?.done&&!local.familyCompletionSynced&&!row.completed_at){queue(local);changed=true;continue}
          if(markReceivedDone(row.delivery_id,!!row.completed_at))changed=true;
        }
      }
      if(changed){saveCurrent();renderApp();showFamilyNotice();window.XiaoBu?.arm()}
    }catch(error){}finally{if(syncRequest===context)syncRequest=null}
  }
  async function setDone(context,id){
    const target=asList(details?.tasks).find(task=>task.id===id&&task.self);
    if(!target)return;
    const done=!target.completed_at;
    await familyRpc(context,'family_hub_set_done',{p_delivery:id,p_done:done});
    if(!familyIsCurrent(context))return;
    meta.familyHubCompletion=asList(meta.familyHubCompletion).filter(item=>item.id!==id);
    markReceivedDone(id,done,true);
    saveCurrent();renderApp();
    await reload(context);
  }
  async function targets(context){
    try{return asList(await familyRpc(context,'family_hub_targets'))}
    catch(error){
      if(error?.code!=='PGRST202')throw error;
      return asList(await familyRpc(context,'family_list'));
    }
  }
  function assign(context,target,id,title,ts,level){
    if(!familyIsCurrent(context))throw new Error('family_login_required');
    if(!target.group_id)return assignFamilyTask(context,target.link_id,id,title,ts,level);
    return familyRpc(context,'family_hub_assign',{p_group:target.group_id,p_recipient:target.recipient_id,p_id:id,p_title:title,p_due_at:new Date(ts).toISOString(),p_level:level});
  }

  function init(refreshApp){
    renderApp=refreshApp;
    $('hubGroupPicker').addEventListener('change',event=>{
      const id=event.target.value;
      act(async context=>{
        activeId=id;details=null;feed=[];historyMore=false;clearPanelDraft();
        await fetchDetail(context,id);
        if(!familyIsCurrent(context))return;
        if(section==='history')await fetchFeed(context);
        render();
      });
    });
    $('hubTabs').addEventListener('click',event=>{
      const button=event.target.closest('[data-hub-tab]');
      if(!button)return;
      selectSection(button.dataset.hubTab);
      if(section==='history')act(fetchFeed);
      else act(context=>reload(context));
    });
    $('hubRefresh').addEventListener('click',()=>act(context=>reload(context)));
    $('hubHistoryMore').addEventListener('click',()=>act(context=>fetchFeed(context,true)));
    $('hubAddTask').addEventListener('click',()=>openTaskEditor(null));
    $('hubCancelTask').addEventListener('click',closeTaskEditor);
    $('hubTasks').addEventListener('click',event=>{
      const button=event.target.closest('[data-hub-task],[data-hub-edit],[data-hub-delete]');
      if(!button||request)return;
      const id=button.dataset.hubTask||button.dataset.hubEdit||button.dataset.hubDelete;
      const task=asList(details?.tasks).find(item=>item.id===id);
      if(!task)return;
      if(button.dataset.hubTask){act(context=>setDone(context,id));return}
      if(!task.editable)return;
      if(button.dataset.hubEdit){openTaskEditor(task);return}
      if(confirm('删除「'+task.title+'」？收件人的待办也会移除。'))act(context=>removeAssignment(context,task));
    });
    $('hubMembers').addEventListener('click',event=>{
      const button=event.target.closest('[data-hub-remove]');
      if(!button||!confirm(button.textContent==='退出'?'确定退出这个家庭组？':'确定移除这位家庭组成员？'))return;
      act(async context=>{
        await familyRpc(context,'family_hub_remove',{p_group:activeId,p_member:button.dataset.hubRemove});
        if(!familyIsCurrent(context))return;
        clearPanelDraft();await reload(context);
      });
    });
    $('hubInvite').addEventListener('click',()=>act(async context=>{
      const id=activeId,code=await familyRpc(context,'family_hub_invite',{p_group:id});
      if(!familyIsCurrent(context)||id!==activeId)return;
      $('hubCode').value=code;$('hubCodeWrap').hidden=false;
      return '邀请码 24 小时内有效，只能使用一次。';
    }));
    $('hubCopy').addEventListener('click',async()=>{
      const input=$('hubCode');
      input.select();
      try{await navigator.clipboard.writeText(input.value);status('邀请码已复制。')}
      catch(error){status('邀请码已选中，可以手动复制。')}
    });
    bindForm('hubCreateForm',async context=>{
      const id=await familyRpc(context,'family_hub_create',{p_name:$('hubCreateName').value.trim()});
      if(!familyIsCurrent(context))return;
      $('hubCreateForm').reset();$('hubSetup').open=false;section='tasks';clearPanelDraft();await reload(context,id);
    });
    bindForm('hubJoinForm',async context=>{
      const id=await familyRpc(context,'family_hub_join',{p_code:$('hubJoinCode').value.trim().replace(/-/g,'')});
      if(!familyIsCurrent(context))return;
      $('hubJoinForm').reset();$('hubSetup').open=false;section='tasks';clearPanelDraft();await reload(context,id);
    });
    bindForm('hubRenameForm',async context=>{
      await familyRpc(context,'family_hub_rename',{p_group:activeId,p_name:$('hubRenameName').value.trim()});
      if(!familyIsCurrent(context))return;
      await reload(context);return '组名已保存。';
    });
    bindForm('hubAssignForm',submitAssignment);
    window.addEventListener('online',sync);
    window.addEventListener('focus',sync);
    setInterval(()=>{
      sync();
      if($('familyDialog').open&&!$('familyHub').hidden&&!document.hidden&&!request&&activeId&&
        $('hubAssignForm').hidden&&!document.activeElement?.matches('#familyHub input,#familyHub select')){
        const context=familyContext();
        if(context)reload(context).catch(()=>{});
      }
    },20000);
  }
  return {init,open,reset,preview,queue,sync,targets,assign};
})();
