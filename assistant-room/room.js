import {createRoomMotion} from './motion.js?v=xb114';

const assetPath=new URL('./assets/',import.meta.url).pathname;
const chineseGreetings={
  reading:[
    '人类你来啦，今天有什么事吗？',
    '这本书真好看',
    '这上面的鱼看上去好好吃',
    '为什么我身为一只企鹅却在看书？',
  ],
  coffee:[
    '这咖啡好苦……',
    '这样看上去会不会很成熟？',
    '还是牛奶好喝。',
    '真悠闲呐。',
  ],
  sleep:[
    '我是一只珍珠鸟……',
    '这里好多鱼啊。',
    '我睡觉不用盖被子，哈哈哈',
    '不想起床……',
  ],
};
const koreanGreetings={
  reading:[
    '인간, 왔구나! 오늘 무슨 일이야?',
    '이 책 정말 재밌다.',
    '여기 나오는 물고기, 정말 맛있어 보여.',
    '난 펭귄인데 왜 책을 읽고 있지?',
  ],
  coffee:[
    '이 커피 너무 쓰다……',
    '이러면 좀 어른스러워 보이려나?',
    '역시 우유가 더 맛있어.',
    '참 여유롭네.',
  ],
  sleep:[
    '난 금화조야……',
    '여기 물고기가 엄청 많아.',
    '난 잘 때 이불도 안 덮어. 하하하!',
    '일어나기 싫어……',
  ],
};
const greetings={
  'zh-CN':chineseGreetings,
  ko:koreanGreetings,
  en:{
    reading:[
      'Hey, human! What brings you here today?',
      'This book is so good.',
      'The fish in here look delicious.',
      'Wait, why am I reading a book? I’m a penguin!',
    ],
    coffee:[
      'This coffee is so bitter…',
      'Do I look more grown-up like this?',
      'Milk tastes better after all.',
      'What a lovely, lazy moment.',
    ],
    sleep:[
      'I’m a zebra finch…',
      'There are so many fish here.',
      'I don’t need a blanket to sleep. Ha ha ha!',
      'I don’t want to get up…',
    ],
  },
  ja:{
    reading:[
      '人間、来たんだね！ 今日はどうしたの？',
      'この本、すごく面白いな。',
      'ここに出てくるお魚、おいしそう。',
      'ぼく、ペンギンなのになんで本を読んでるんだろう？',
    ],
    coffee:[
      'このコーヒー、苦いなあ……',
      'こうしてたら大人っぽく見えるかな？',
      'やっぱり牛乳のほうがおいしいな。',
      'のんびりできていいなあ。',
    ],
    sleep:[
      'ぼくはキンカチョウ……',
      'ここ、お魚がいっぱいだ。',
      'ぼくは布団なしでも眠れるんだ。あはは！',
      '起きたくないなあ……',
    ],
  },
  ru:{
    reading:[
      'О, человек, ты пришёл! Что у тебя сегодня за дело?',
      'Какая интересная книжка.',
      'Рыбки здесь выглядят такими аппетитными.',
      'Я же пингвин. Почему я читаю книжку?',
    ],
    coffee:[
      'Какой горький кофе…',
      'Интересно, я так выгляжу взрослее?',
      'Молоко всё-таки вкуснее.',
      'Как же хорошо никуда не спешить.',
    ],
    sleep:[
      'Я зебровая амадина…',
      'Как много здесь рыбок.',
      'Я сплю без одеяла. Ха-ха-ха!',
      'Не хочу вставать…',
    ],
  },
};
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
    <aside class="room-bubble" aria-label="小步说话" hidden>
      <p class="room-spoken" aria-live="polite" data-locale-ignore></p>
      <div class="room-response-card" hidden></div>
      <div class="room-response-options" hidden></div>
    </aside>`;
  const loading=stage.querySelector('.room-room-status');
  const bubble=stage.querySelector('.room-bubble');
  const spoken=stage.querySelector('.room-spoken');
  const result=stage.querySelector('.room-response-card');
  const choices=stage.querySelector('.room-response-options');
  const hotspot=document.createElement('button');
  hotspot.type='button';
  hotspot.className='room-mascot';
  hotspot.setAttribute('aria-label','点一下小步');
  hotspot.hidden=true;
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
  const lastLineByActivity=new Map();

  function reposition(){
    if(bubble.hidden||!motion)return;
    const point=motion.point();
    if(!point)return;
    const [x,y]=point;
    const maxTop=inputRow.offsetTop-bubble.offsetHeight-9;
    const gap=bubble.dataset.kind==='thought'?22:12;
    const candidate=y-bubble.offsetHeight-gap;
    const above=candidate>=9;
    const top=Math.max(9,Math.min(maxTop,above?candidate:y+gap));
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

  function updateBubbleKind(){
    const thinking=stage.dataset.activity==='sleep';
    bubble.dataset.kind=thinking?'thought':'speech';
    bubble.setAttribute('aria-label',thinking?'小步的心理活动':'小步说话');
  }

  function showBubble(text,card,{greeting=false}={}){
    clearTimeout(expiry);
    result.replaceChildren();
    if(card)result.append(card.cloneNode(true));
    result.hidden=!card;
    const chips=greeting?[]:originalChips.querySelectorAll('button[data-q]');
    choices.replaceChildren(...Array.from(chips,button=>button.cloneNode(true)));
    choices.hidden=!choices.childElementCount;
    updateBubbleKind();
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

  function sayPreset(randomStart=false){
    const activity=stage.dataset.activity;
    const locale=document.documentElement.lang;
    const lines=(greetings[locale]??chineseGreetings)[activity];
    if(!lines)return;
    const index=randomStart?Math.floor(Math.random()*lines.length):((lastLineByActivity.get(activity)??-1)+1)%lines.length;
    lastLineByActivity.set(activity,index);
    const line=lines[index];
    showBubble(window.xiaobuSpeech?.format?.(line,locale,{shortLine:true})??line,null,{greeting:true});
  }

  hotspot.addEventListener('click',()=>sayPreset());

  function enterRoom(){
    if(!motion){
      loadRoom();
      return;
    }
    motion.start();
    if(!bubble.hidden||assistant._state.busy)return;
    sayPreset(true);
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
      if(opened)enterRoom();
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
      if(roomMode)enterRoom();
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
      hotspot,
      assetFormat:preview?'png':'webp',
      reposition,
      busy:()=>assistant._state.busy||performance.now()<bubbleUntil,
      onActivity(label){
        notifiedActivity=label;
        updateSubtitle();
        updateBubbleKind();
      }
    }).then(room=>{
      motion=room;
      loading.hidden=true;
      switchButton.disabled=false;
      if(opened&&roomMode)enterRoom();
    }).catch(error=>{
      stage.querySelector('.room-map')?.remove();
      loading.textContent='房间暂时打不开，点「对话记录」可继续聊天。';
      console.error('Could not load the Xiaobu room',error);
    }).finally(()=>{
      loadingRoom=undefined;
    });
  }
}
