import {createRoomMotion} from './motion.js?v=xb87';

const assetPath=new URL('./assets/',import.meta.url).pathname;
const params=new URLSearchParams(location.search);
if(location.hostname==='127.0.0.1'&&params.get('preview')==='room') {
  const startPreview=()=>{
    if(window.previewRoomRequested) return;
    window.previewRoomRequested=true;
    const assistant=window.XiaoBu;
    if(!assistant) return;
    assistant.boot();
    mountAssistantRoom(assistant,{preview:true,fixed:params.get('activity')});
    assistant.open();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startPreview,{once:true});
  else startPreview();
}

export function mountAssistantRoom(assistant,{preview=false,fixed}={}){
  const box=document.getElementById('xb');
  if(!box||box.dataset.roomMounted) return;
  box.dataset.roomMounted='true';
  const header=box.querySelector('.xb-head');
  const inputRow=box.querySelector('.xb-input');
  const input=document.getElementById('xbText');
  const original=document.getElementById('xbBody');
  const originalChips=document.getElementById('xbChips');
  const subtitle=document.getElementById('xbSub');
  const roomCaption=document.createElement('span');
  roomCaption.className='room-caption';
  subtitle.after(roomCaption);
  const stage=document.createElement('div');
  stage.className='room-stage';
  stage.innerHTML=`
    <div class="room-room-status" role="status">正在打开小步的房间…</div>
    <aside class="room-bubble" aria-label="小步回复" hidden>
      <p class="room-spoken" aria-live="polite"></p>
      <div class="room-response-card" hidden></div>
      <div class="room-response-options" hidden></div>
    </aside>`;
  const loading=stage.querySelector('.room-room-status');
  const bubble=stage.querySelector('.room-bubble');
  const spoken=stage.querySelector('.room-spoken');
  const result=stage.querySelector('.room-response-card');
  const choices=stage.querySelector('.room-response-options');
  const switchButton=document.createElement('button');
  switchButton.type='button';
  switchButton.className='room-switch';
  switchButton.textContent='换个动作';
  switchButton.disabled=true;
  if(preview)header.insertBefore(switchButton,document.getElementById('xbSetBtn'));
  const history=document.createElement('button');
  history.type='button';
  history.className='room-switch';
  header.insertBefore(history,document.getElementById('xbSetBtn'));
  box.insertBefore(stage,original);
  stage.hidden=true;
  input.placeholder='跟小步说点什么';
  input.setAttribute('aria-label','跟小步说点什么');
  if(window.visualViewport) {
    const fitKeyboard=()=>{
      const viewport=window.visualViewport;
      const inset=Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop);
      box.style.setProperty('--room-keyboard-inset',Math.round(inset)+'px');
    };
    window.visualViewport.addEventListener('resize',fitKeyboard);
    window.visualViewport.addEventListener('scroll',fitKeyboard);
    fitKeyboard();
  }
  let motion;
  let loadingRoom;
  let currentRow;
  let bubbleUntil=0;
  let expiry;
  let opened=false;
  let roomMode=false;
  let notifiedActivity='';

  function reposition(){
    if(bubble.hidden||!motion)return;
    const point=motion.point();
    if(!point)return;
    const [x,y]=point;
    const maxTop=inputRow.offsetTop-bubble.offsetHeight-9;
    const candidate=y-bubble.offsetHeight-12;
    const above=candidate>=9;
    const top=Math.max(9,Math.min(maxTop,above?candidate:y+12));
    const left=Math.max(9,Math.min(stage.clientWidth-bubble.offsetWidth-9,x-bubble.offsetWidth*.59));
    bubble.style.left=left+'px';
    bubble.style.top=top+'px';
    bubble.style.setProperty('--room-tail-x',Math.max(15,Math.min(bubble.offsetWidth-15,x-left))+'px');
    bubble.dataset.above=String(above);
  }

  function hideBubble(){
    clearTimeout(expiry);
    bubble.hidden=true;
    bubbleUntil=0;
    window.xiaobuSpeech?.stop(spoken);
  }

  function showBubble(message,card){
    clearTimeout(expiry);
    const text=/^\s*咕/.test(message)?message:'咕咕嘎嘎，'+message;
    result.replaceChildren();
    if(card)result.append(card.cloneNode(true));
    result.hidden=!card;
    choices.replaceChildren(...Array.from(originalChips.querySelectorAll('button[data-q]'),button=>button.cloneNode(true)));
    choices.hidden=!choices.childElementCount;
    bubble.hidden=false;
    if(window.xiaobuSpeech)window.xiaobuSpeech.type(spoken,text,{delay:36});
    else spoken.textContent=text;
    spoken.scrollTop=0;
    const duration=card||!choices.hidden?Infinity:Math.max(8800,Math.min(21000,6000+text.length*114));
    bubbleUntil=performance.now()+duration;
    if(Number.isFinite(duration))expiry=setTimeout(hideBubble,duration);
    requestAnimationFrame(reposition);
  }

  result.addEventListener('click',event=>{
    const button=event.target.closest('[data-xb-act]');
    if(!button||!currentRow?.isConnected)return;
    const card=currentRow.querySelector('.xb-card');
    const sameAction=[...card?.querySelectorAll('[data-xb-act]')||[]].find(action=>
      action.dataset.xbAct===button.dataset.xbAct&&action.dataset.id===button.dataset.id);
    sameAction?.click();
  });
  choices.addEventListener('click',event=>{
    const button=event.target.closest('[data-q]');
    if(!button||!currentRow?.isConnected)return;
    const action=[...originalChips.querySelectorAll('[data-q]')].find(chip=>chip.dataset.q===button.dataset.q);
    action?.click();
  });

  const observeReply=new MutationObserver(()=>{
    const row=original.lastElementChild;
    if(!opened||!roomMode||!row||row===currentRow||row.id==='xbTyping')return;
    currentRow=row;
    if(row.classList.contains('me')) {
      hideBubble();
      return;
    }
    // The original renderer has already filtered private messages for the active account.
    const line=row.querySelector('.xb-spoken');
    if(line?.textContent)showBubble(line.textContent,row.querySelector('.xb-card'));
  });
  observeReply.observe(original,{childList:true});

  const bubbleResize=new ResizeObserver(reposition);
  bubbleResize.observe(bubble);
  switchButton.addEventListener('click',()=>{
    // This preview control immediately lets the viewer inspect the next loop.
    hideBubble();
    motion?.switch();
  });

  function updateSubtitle(){
    if(roomMode)roomCaption.textContent='小步的房间'+(notifiedActivity?' · '+notifiedActivity:'');
  }

  function setMode(next){
    roomMode=next;
    stage.hidden=!next;
    box.classList.toggle('room-preview',next);
    original.inert=next;
    originalChips.inert=next;
    history.textContent=next?'对话记录':'回到房间';
    if(next){
      stage.append(inputRow);
      currentRow=original.lastElementChild;
      updateSubtitle();
      if(opened){
        if(motion)motion.start();
        else loadRoom();
      }
    }else{
      hideBubble();
      motion?.stop();
      originalChips.after(inputRow);
      original.scrollTop=original.scrollHeight;
    }
  }
  history.addEventListener('click',()=>setMode(!roomMode));

  function onPanelChange(){
    const open=box.classList.contains('on');
    if(open===opened)return;
    opened=open;
    if(open){
      currentRow=original.lastElementChild;
      if(roomMode){
        updateSubtitle();
        if(motion)motion.start();
        else loadRoom();
      }
    } else {
      hideBubble();
      motion?.stop();
    }
  }
  new MutationObserver(onPanelChange).observe(box,{attributes:true,attributeFilter:['class']});
  setMode(true);
  onPanelChange();

  function loadRoom(){
    if(loadingRoom)return;
    loading.hidden=false;
    loading.textContent='正在打开小步的房间…';
    loadingRoom=createRoomMotion(stage,assetPath,{
      fixed,
      assetFormat:preview?'png':'webp',
      reposition,
      busy:()=>assistant._state.busy||performance.now()<bubbleUntil,
      onActivity(label){
        notifiedActivity=label;
        updateSubtitle();
      }
    }).then(room=>{
      motion=room;
      loading.hidden=true;
      switchButton.disabled=false;
      if(opened&&roomMode)motion.start();
    }).catch(error=>{
      stage.querySelector('.room-map')?.remove();
      loading.textContent='房间暂时打不开，点「对话记录」可继续聊天。';
      console.error('Could not load the Xiaobu room',error);
    }).finally(()=>{
      loadingRoom=undefined;
    });
  }
}
