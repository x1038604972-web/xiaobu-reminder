(() => {
  if(window.xiaobuTourPractice&&!window.xiaobuTourRefresh) return;
  const asset='home-upgrade/xiaobu-writing.webp?v=xb105';
  const backIcon='<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m14 6-6 6 6 6"/></svg>';
  const revealIcon='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';
  const icon=path=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">${path}</svg>`;
  const clockIcon=icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3 2"/>');
  const calendarIcon=icon('<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M8 3.5v4m8-4v4M4 10h16m-12 4h2m4 0h2"/>');
  const bellIcon=icon('<path d="M9 19h6m4-3H5c1.5-1 2-2.5 2-6a5 5 0 0 1 10 0c0 3.5.5 5 2 6Z"/>');
  const moreIcon=icon('<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="var(--editor-soft)"/><circle cx="15" cy="12" r="2" fill="var(--editor-soft)"/><circle cx="10" cy="18" r="2" fill="var(--editor-soft)"/>');

  document.addEventListener('DOMContentLoaded',()=>{
    const get=id=>document.getElementById(id);
    const sheet=get('sheet');
    const phone=sheet.closest('.phone');
    document.documentElement.dataset.taskEditor='on';

    function element(tag,className){const node=document.createElement(tag);node.className=className;return node;}
    const toolbar=element('header','editor-toolbar');
    const back=document.createElement('button');back.type='button';back.className='editor-back';back.setAttribute('aria-label','返回');back.innerHTML=backIcon;
    const art=document.createElement('img');art.alt='';art.width=104;art.height=104;art.src=asset;
    toolbar.append(back,get('sheetTitle'));
    sheet.querySelector(':scope > .grab').hidden=true;

    const content=element('div','editor-scroll');
    const titleGroup=element('section','editor-group editor-intent');
    const label=document.createElement('label');label.className='editor-label';label.htmlFor='titleInput';label.textContent='要做什么';
    const intentHead=element('div','editor-intent-head');
    const intentText=element('div','editor-intent-text');
    intentText.append(label,sheet.querySelector('.input-hint'));
    get('titleInput').placeholder='比如，明早提醒我交作业';
    const artFrame=element('div','editor-art');
    artFrame.append(art);
    intentHead.append(intentText,artFrame);
    const templateRow=get('tplRow');
    titleGroup.append(intentHead,sheet.querySelector('.task-title-field'),get('parsePreviewSheet'),templateRow);

    const settings=element('div','editor-group editor-settings');
    const timeGroup=element('section','editor-time');
    const timeHeading=get('timeChips').previousElementSibling;
    timeHeading.insertAdjacentHTML('afterbegin',calendarIcon);
    timeGroup.append(timeHeading,get('timeChips'),get('customTime'));

    const other=get('elderTaskOptions');
    const reminderGroup=element('section','editor-reminder');
    const reminderHeading=other.querySelector('.reminder-label-row');
    reminderHeading.firstElementChild.insertAdjacentHTML('afterbegin',bellIcon);
    const reminderDetail=element('p','editor-reminder-detail');
    reminderDetail.setAttribute('aria-live','polite');
    reminderGroup.append(reminderHeading,get('lvChips'),reminderDetail);
    const more=element('details','editor-group editor-more');
    const summary=document.createElement('summary');
    summary.innerHTML=`<span class="editor-more-icon">${moreIcon}</span><span class="editor-more-text"><strong>更多选项</strong><small>重复、备注和子任务</small></span>${revealIcon}`;
    templateRow.querySelectorAll('button').forEach(button=>{button.textContent=button.dataset.tpl;});
    const repeatHeading=get('repeatChips').previousElementSibling;
    const subHeading=get('subEditor').previousElementSibling;
    more.append(summary,repeatHeading,get('repeatChips'),get('weekPicker'),get('noteToggle'),get('noteBox'),subHeading,get('subEditor'));
    const reminderSlot=element('div','editor-reminder-slot');
    reminderSlot.setAttribute('data-elder-extra','');
    reminderSlot.append(reminderGroup);
    settings.append(timeGroup,reminderSlot);
    other.append(more);
    const elderButton=sheet.querySelector('[data-elder-more="sheet"]');
    content.append(titleGroup,settings,elderButton,other);

    const footer=element('footer','editor-footer');
    const footerLine=element('div','editor-receipt');
    footerLine.innerHTML=clockIcon;footerLine.append(get('sheetSummary'));
    footer.append(footerLine,get('saveBtn'),get('sheetDel'));
    sheet.append(toolbar,content,footer);
    sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-labelledby','sheetTitle');
    sheet.inert=true;

    const options=get('timeChips');
    const levels=get('lvChips');
    function syncOptions(){
      if(options.firstElementChild?.dataset.i==='0'){
        options.prepend(options.querySelector('[data-i="1"]'),options.querySelector('[data-i="2"]'));
      }
      options.querySelectorAll('button').forEach(button=>{
        if(/^[12]$/.test(button.dataset.i)&&!button.firstElementChild){
          const match=button.textContent.trim().match(/^(.+?)\s+(\d{1,2}:\d{2})$/u);
          if(match){
            const day=element('span','editor-preset-day');
            const time=element('strong','editor-preset-value');
            day.textContent=match[1];
            time.textContent=match[2];
            button.replaceChildren(day,' ',time);
          }
        }
      });
      for(const button of sheet.querySelectorAll('#timeChips .chip,#lvChips .chip,#repeatChips .chip')){
        button.setAttribute('aria-pressed',String(button.classList.contains('on')));
      }
      const text=levels.querySelector('.chip.on small')?.textContent??'';
      if(reminderDetail.textContent!==text)reminderDetail.textContent=text;
    }
    const choices=new MutationObserver(syncOptions);
    for(const group of [options,levels,get('repeatChips')]){
      choices.observe(group,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
    }
    new MutationObserver(()=>{
      sheet.classList.toggle('elder-expanded',elderButton.getAttribute('aria-expanded')==='true');
    }).observe(elderButton,{attributes:true,attributeFilter:['aria-expanded']});
    syncOptions();

    function fitCreateEditor(){
      const viewport=window.visualViewport;
      if(!viewport||!phone||!sheet.matches('.on.editor-creating'))return;
      const frame=phone.getBoundingClientRect();
      const bottom=Math.max(0,frame.bottom-viewport.offsetTop-viewport.height);
      if(bottom>1){
        const available=Math.max(0,frame.height-bottom);
        sheet.style.setProperty('--editor-viewport-top',Math.max(0,Math.min(frame.height*.25,available-310))+'px');
        sheet.style.setProperty('--editor-viewport-bottom',bottom+'px');
      }else{
        sheet.style.removeProperty('--editor-viewport-top');
        sheet.style.removeProperty('--editor-viewport-bottom');
      }
    }
    window.visualViewport?.addEventListener('resize',fitCreateEditor);
    window.visualViewport?.addEventListener('scroll',fitCreateEditor);

    let typingTimer,confirmationTimer,slideTimer;
    const saveButton=get('saveBtn');
    function clearConfirmation(){
      clearTimeout(typingTimer);clearTimeout(confirmationTimer);clearTimeout(slideTimer);
      const bubble=get('upRecordBubble'),status=get('upRecordStatus');
      if(bubble){bubble.hidden=true;bubble.textContent=''}
      if(status)status.textContent='';
      sheet.classList.remove('editor-confirming','editor-sliding');
      sheet.style.removeProperty('--editor-confirm-top');
      saveButton.disabled=false;
    }
    window.xiaobuTaskEditor={
      confirmRecorded(){
        const bubble=get('upRecordBubble'),status=get('upRecordStatus');
        if(!bubble||!status||window.xiaobuTourPractice||!sheet.matches('.on.editor-creating'))return false;
        saveButton.disabled=true;
        document.activeElement?.blur();
        v2GoTab('today');
        phone.scrollTop=0;
        sheet.closest('.app').scrollTop=0;
        get('view-today').closest('.scroll').scrollTop=0;
        const overview=bubble.closest('.up-overview').getBoundingClientRect();
        sheet.style.setProperty('--editor-confirm-top',Math.ceil(overview.bottom-phone.getBoundingClientRect().top+8)+'px');
        sheet.classList.add('editor-confirming');
        const message='咕咕嘎嘎，我记下了';
        bubble.hidden=false;bubble.setAttribute('aria-hidden','true');
        status.textContent=message;
        let length=matchMedia('(prefers-reduced-motion: reduce)').matches?message.length:1;
        function typeNext(){
          bubble.textContent=message.slice(0,length);
          if(length<message.length){
            length++;typingTimer=setTimeout(typeNext,65);
          }else{
            confirmationTimer=setTimeout(()=>{
              bubble.hidden=true;
              sheet.classList.add('editor-sliding');
              closeSheet();
              slideTimer=setTimeout(()=>{clearConfirmation();resetSheet()},320);
            },1000);
          }
        }
        typeNext();
        return true;
      }
    };

    let opened=false;
    let returnFocus;
    back.onclick=()=>closeSheet();
    const sync=new MutationObserver(()=>{
      const visible=sheet.classList.contains('on');
      if(visible===opened)return;
      opened=visible;
      sheet.inert=!visible;
      if(visible){
        clearConfirmation();
        returnFocus=document.activeElement;
        content.scrollTop=0;
        fitCreateEditor();
        more.open=pendingRepeat!=='none'||!!get('noteInput').value||editingSubs.length>0;
        back.focus({preventScroll:true});
      }else{
        if(!sheet.classList.contains('editor-sliding'))clearConfirmation();
        if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
      }
    });
    sync.observe(sheet,{attributes:true,attributeFilter:['class']});
    sheet.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!get('voicePanel').classList.contains('on')){event.preventDefault();closeSheet();return;}
      if(event.key!=='Tab'||get('voicePanel').classList.contains('on'))return;
      const targets=[...sheet.querySelectorAll('button,input,textarea,summary')].filter(node=>!node.disabled&&node.getClientRects().length&&getComputedStyle(node).visibility==='visible');
      const first=targets[0],last=targets.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });

  },{once:true});
})();
