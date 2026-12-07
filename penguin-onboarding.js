(() => {
  if(window.xiaobuTourPractice) return;
  const intro = document.createElement('dialog');
  intro.className='live-guide-intro';
  intro.setAttribute('aria-label','小步开场对话');
  intro.innerHTML=`
    <div class="live-guide-intro-scene">
      <div class="live-guide-intro-penguin" data-penguin-full-body aria-hidden="true">
        <img src="xiaobu-penguin.png" alt="">
      </div>
      <div class="live-guide-intro-bubble">
        <p class="live-guide-intro-line" aria-hidden="true"></p>
        <span class="live-guide-intro-announcement" role="status"></span>
        <button class="live-guide-intro-advance" type="button" autofocus>轻触屏幕继续 <span aria-hidden="true">›</span></button>
        <div class="live-guide-intro-choices" hidden>
          <button type="button" data-intro-choice="skip">跳过</button>
          <button type="button" data-intro-choice="watch">观看</button>
        </div>
      </div>
    </div>`;
  document.body.append(intro);

  const openingLines=[
    '咕咕嘎嘎，人类你好，我叫小步，是一只爱吃鱼的企鹅。',
    '咕嘎，我是你的小助手~也可以说是鹅助，开玩笑的啦。',
    '咕，是否观看新手导览影片？'
  ];
  const introResponses={
    watch: '嘎嘎，这可是我老大废了很大劲做出来的，要认真看完噢。',
    skip: '嘎，真是个性急的人类，真拿你没办法，想看随时可以在“个人”处找到噢。'
  };
  const koreanIntroLines=new Map([
    [openingLines[0],'꾸꾸꽥꽥, 인간 안녕! 난 샤오부야. 물고기를 좋아하는 펭귄이지.'],
    [openingLines[1],'꾸꽥, 난 네 작은 도우미야. 펭귄 도우미라고 불러도 돼. 농담이야!'],
    [openingLines[2],'꾸, 처음 사용 가이드를 볼래?'],
    [introResponses.watch,'꽥꽥, 우리 대장이 열심히 만든 거야. 끝까지 잘 봐 줘!'],
    [introResponses.skip,'꽥, 성격 급한 인간이네. 어쩔 수 없지! 보고 싶을 땐 「내 정보」에서 언제든 볼 수 있어.'],
  ]);
  document.fonts.load('1rem "Xiaobu Dialogue Round"',
    openingLines.join('')+Object.values(introResponses).join('')).catch(()=>{});
  const introLine=intro.querySelector('.live-guide-intro-line');
  const announcement=intro.querySelector('.live-guide-intro-announcement');
  const advance=intro.querySelector('.live-guide-intro-advance');
  const choices=intro.querySelector('.live-guide-intro-choices');
  let openingIndex=0;
  let choice;
  let finishTyping;
  let exitTimer;
  let pending;
  let shown;
  let offerTimer;
  const seenThisVisit=new Set();
  const seenKey=account=>'xiaobu_onboarding_v1:'+account;

  function showIntroLine(text,onComplete){
    if(document.documentElement.lang==='ko')text=koreanIntroLines.get(text)??text;
    announcement.textContent=text;
    window.xiaobuPenguinReminder?.play(intro);
    finishTyping=window.xiaobuSpeech.type(introLine,text,{delay:52,onComplete:()=>{
      finishTyping=undefined;
      onComplete?.();
    }});
  }

  function finishIntro(){
    if(!intro.open) return;
    clearTimeout(exitTimer);
    window.xiaobuPenguinReminder?.stop(intro);
    intro.close();
    if(choice==='watch') openPractice();
    else {
      v2GoTab('today');
      document.querySelector('[data-tab=today]').focus({preventScroll:true});
    }
  }

  intro.addEventListener('cancel',event=>event.preventDefault());
  intro.addEventListener('click',event=>{
    const picked=event.target.closest('[data-intro-choice]')?.dataset.introChoice;
    if(picked && !choice) {
      choice=picked;
      markSeen();
      choices.hidden=true;
      advance.hidden=false;
      advance.focus({preventScroll:true});
      showIntroLine(introResponses[choice],()=>{
        exitTimer=setTimeout(finishIntro,choice==='watch'?3800:5000);
      });
      return;
    }
    if(choice) {
      if(finishTyping) finishTyping();
      else finishIntro();
      return;
    }
    if(openingIndex===openingLines.length-1) {
      finishTyping?.();
      return;
    }
    openingIndex++;
    const asking=openingIndex===openingLines.length-1;
    showIntroLine(openingLines[openingIndex],asking?()=>{
      advance.hidden=true;
      choices.hidden=false;
      choices.querySelector('[data-intro-choice="watch"]').focus({preventScroll:true});
    }:undefined);
  });

  function startIntro(){
    openingIndex=0;
    choice=undefined;
    choices.hidden=true;
    advance.hidden=false;
    intro.showModal();
    showIntroLine(openingLines[0]);
  }

  function markSeen(){
    if(!shown) return;
    seenThisVisit.add(shown.account);
    try{localStorage.setItem(seenKey(shown.account),'1')}catch{}
    shown.onSeen?.();
  }

  function tryOffer(){
    clearTimeout(offerTimer);
    if(!pending || pending.account!==currentUser) {
      pending=undefined;
      return;
    }
    const blocked=document.querySelector(
      '#bootSplash:not(.off),.welcome.on,.sheet.on,.modal.on,#xb.on,dialog[open]'
    );
    if(blocked || !adResolved) {
      offerTimer=setTimeout(tryOffer,250);
      return;
    }
    shown=pending;
    pending=undefined;
    startIntro();
  }

  function offer(account,onSeen){
    if(!account || seenThisVisit.has(account) || (intro.open && shown?.account===account)) return;
    try{if(localStorage.getItem(seenKey(account))==='1') return}catch{}
    pending={account,onSeen};
    tryOffer();
  }

  const practice=document.createElement('dialog');
  practice.className='live-guide-practice';
  practice.setAttribute('aria-label','小步新手导览');
  practice.innerHTML=`
    <div class="live-guide-practice-status">
      <p role="status"></p>
      <button type="button">关闭</button>
    </div>`;
  document.body.append(practice);
  const status=practice.querySelector('.live-guide-practice-status');
  const statusLine=status.querySelector('p');
  status.querySelector('button').addEventListener('click',()=>practice.close());
  let frame;
  let loading;
  let readyTimer;
  let request;

  practice.addEventListener('close',()=>{
    loading?.abort();
    clearTimeout(readyTimer);
    frame?.remove();
    frame=undefined;
  });

  window.addEventListener('message',event=>{
    if(!frame || event.source!==frame.contentWindow || event.origin!=='null' || !practice.open) return;
    if(event.data?.type==='xiaobu-tour-ready') {
      clearTimeout(readyTimer);
      status.hidden=true;
      frame.focus();
    }
    if(event.data?.type==='xiaobu-tour-done') practice.close();
  });

  // The opaque-origin frame gets its own throwaway storage. Its CSP also disables cloud calls.
  function initializePractice(){
    window.xiaobuTourPractice=true;
    window.xiaobuTourRefresh=true;
    function storage(){
      const entries=new Map();
      return {
        get length(){return entries.size},
        key:index=>Array.from(entries.keys())[index]??null,
        getItem:key=>entries.get(String(key))??null,
        setItem:(key,value)=>{entries.set(String(key),String(value))},
        removeItem:key=>entries.delete(String(key)),
        clear:()=>entries.clear()
      };
    }
    Object.defineProperty(window,'localStorage',{value:storage()});
    Object.defineProperty(window,'sessionStorage',{value:storage()});
    localStorage.setItem('qingji_welcomed_v1','1');
    localStorage.setItem('qingji_guide_v1','3');
    localStorage.setItem('xiaobu_interface_language_v1','zh-CN');
  }

  async function openPractice(){
    if(practice.open) return;
    status.hidden=false;
    statusLine.textContent='正在打开导览…';
    practice.showModal();
    const attempt=request=new AbortController();
    loading=attempt;
    function unavailable(){
      if(attempt!==request || !practice.open) return;
      attempt.abort();
      frame?.remove();
      frame=undefined;
      statusLine.textContent='导览暂时打不开，请关闭后再试。';
    }
    readyTimer=setTimeout(unavailable,14000);
    try{
      const base=new URL('./',location.href);
      const url=new URL('index.html',base);
      const response=await fetch(url,{signal:attempt.signal});
      if(!response.ok) throw Error('Practice page unavailable');
      const html=await response.text();
      if(attempt.signal.aborted || !practice.open) return;
      const head=/<meta charset="UTF-8">/i;
      if(!head.test(html)) throw Error('Practice page has no charset marker');
      const allowed=base.origin;
      const csp=`default-src 'none'; script-src ${allowed} 'unsafe-inline'; style-src ${allowed} 'unsafe-inline'; img-src ${allowed} data: blob:; font-src ${allowed} data:; connect-src 'none'; object-src 'none'; base-uri ${allowed}; form-action 'none'; worker-src 'none'`;
      const baseHref=base.href.replaceAll('&','&amp;').replaceAll('"','&quot;');
      frame=document.createElement('iframe');
      frame.title='小步导览练习';
      frame.setAttribute('sandbox','allow-scripts');
      frame.srcdoc=html.replace(head,marker=>marker+
        `<meta http-equiv="Content-Security-Policy" content="${csp}"><base href="${baseHref}"><script>(${initializePractice.toString()})();</script>`)
        .replace('</body>','<script defer src="penguin-tour.js?v=xb109"></script></body>');
      practice.append(frame);
    }catch{
      if(!attempt.signal.aborted) {
        clearTimeout(readyTimer);
        unavailable();
      }
    }
  }

  window.xiaobuOnboarding={offer,open:openPractice};
  const profileEntry=document.getElementById('guideCard');
  profileEntry.onclick=openPractice;
  guideStepsSync();
  syncGuideEntry();
  offerCloudOnboarding();
})();
