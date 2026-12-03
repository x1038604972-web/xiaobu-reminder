(() => {
  'use strict';
  const key = 'xiaobu_interface_language_v1';
  const languages = ['zh-CN', 'en', 'ja', 'ru'];
  const rows = [
    ['语言','Language','言語','Язык'],
    ['正在准备','Getting ready','準備中','Подготовка'],
    ['正在进入小步','Opening Xiaobu','小歩を起動中','Запуск Xiaobu'],
    ['说出来，就有人替你记住','Say it. Xiaobu will remember.','話せば、小歩が覚えておくよ。','Скажи, и Xiaobu запомнит.'],
    ['改时间','Reschedule','時間を変更','Перенести'],
    ['撤销','Undo','元に戻す','Отменить'],
    ['确认执行','Confirm','実行する','Подтвердить'],
    ['系统设置','Settings','設定','Настройки'],
    ['返回我的','Back to Profile','プロフィールに戻る','Назад в профиль'],
    ['打开小步','Open Xiaobu','小歩を開く','Открыть Xiaobu'],
    ['主导航','Main navigation','メインナビゲーション','Главная навигация'],
    ['首页','Home','ホーム','Главная'],
    ['主页','Home','ホーム','Главная'],
    ['我的','Profile','プロフィール','Профиль'],
    ['个人页','Profile','プロフィール','Профиль'],
    ['任务','Tasks','タスク','Задачи'],
    ['进度','Progress','進捗','Прогресс'],
    ['数据','Data','データ','Данные'],
    ['新增任务','New task','タスクを追加','Новая задача'],
    ['说出要做的那件事','New reminder','予定を追加','Новое напоминание'],
    ['修改这条','Edit reminder','予定を編集','Редактировать напоминание'],
    ['要做什么？','What do you need to do?','何をしますか？','Что нужно сделать?'],
    ['要做什么','Task title','タスク名','Название задачи'],
    ['说话','Speak','話す','Голос'],
    ['说话录入任务','Add a task by voice','音声でタスクを追加','Добавить задачу голосом'],
    ['小步','Xiaobu','小歩','Xiaobu'],
    ['外观模式','Appearance','外観','Оформление'],
    ['浅色 / 深色','Light / Dark','ライト / ダーク','Светлая / тёмная'],
    ['浅色','Light','ライト','Светлая'],
    ['深色','Dark','ダーク','Тёмная'],
    ['主题色','Theme color','テーマカラー','Цвет темы'],
    ['松绿','Pine','松緑','Хвойный'],
    ['海蓝','Ocean','海の青','Океан'],
    ['紫藤','Wisteria','藤色','Глициния'],
    ['陶土','Terracotta','テラコッタ','Терракота'],
    ['石墨','Graphite','グラファイト','Графит'],
    ['适老化模式','Easy-read mode','見やすさモード','Режим крупного текста'],
    ['字号更大、按钮更高、对比更强，方便长辈使用','Larger text and buttons with stronger contrast','文字とボタンを大きくし、コントラストを高めます','Крупнее текст и кнопки, выше контраст'],
    ['简化各页面，放大文字和常用按钮','Simpler screens with larger text and controls','画面を簡素化し、文字とよく使うボタンを拡大します','Упрощённые экраны с крупным текстом и кнопками'],
    ['性能优先','Performance','パフォーマンス優先','Производительность'],
    ['低配机型更流畅：关闭毛玻璃与粒子','Disable blur and particles on slower devices','ぼかしと粒子を無効にして動作を軽くします','Отключает размытие и частицы на слабых устройствах'],
    ['动态背景','Animated background','動く背景','Анимированный фон'],
    ['图标缓慢上移，性能优先时保持静止','Icons drift upward. Performance mode keeps them still.','アイコンがゆっくり上に動きます。パフォーマンス優先時は停止します。','Значки медленно движутся вверх. В режиме производительности фон статичен.'],
    ['完成粒子效果','Completion effects','完了エフェクト','Эффекты выполнения'],
    ['完成任务时的动画','Animation when a task is completed','タスク完了時のアニメーション','Анимация при выполнении задачи'],
    ['彩纸','Confetti','紙吹雪','Конфетти'],
    ['碎片','Shards','かけら','Осколки'],
    ['星光','Sparkles','星','Искры'],
    ['花瓣','Petals','花びら','Лепестки'],
    ['彩纸庆祝','Confetti celebration','紙吹雪でお祝い','Праздничное конфетти'],
    ['完成音效','Completion sound','完了音','Звук выполнения'],
    ['轻柔解压提示音','A gentle completion sound','やさしい完了音','Мягкий сигнал завершения'],
    ['完成震动','Completion vibration','完了時の振動','Вибрация при выполнении'],
    ['需要设备支持震动 · 强度通过时长模拟','Requires vibration support. Strength changes the duration.','振動対応端末が必要です。強さは振動時間で調整します。','Нужна поддержка вибрации. Сила задаётся длительностью.'],
    ['轻触','Tap','軽く','Касание'],
    ['双击','Double tap','ダブルタップ','Двойное касание'],
    ['心跳','Heartbeat','鼓動','Сердцебиение'],
    ['长震','Long','長め','Долгая'],
    ['波纹','Wave','波','Волна'],
    ['强度','Strength','強さ','Сила'],
    ['震动强度','Vibration strength','振動の強さ','Сила вибрации'],
    ['测试','Test','テスト','Тест'],
    ['开启','On','オン','Вкл.'],
    ['关闭','Off','オフ','Выкл.'],
    ['开','On','オン','Вкл.'],
    ['关','Off','オフ','Выкл.'],
    ['自动','Auto','自動','Авто'],
    ['全部','All','すべて','Все'],
    ['待办','To do','未完了','К выполнению'],
    ['进行中','In progress','進行中','В процессе'],
    ['已完成','Done','完了','Готово'],
    ['未完成任务','Open tasks','未完了のタスク','Незавершённые задачи'],
    ['今天完成','Done today','今日の完了','Выполнено сегодня'],
    ['本周完成','Done this week','今週の完了','Выполнено за неделю'],
    ['本月完成','Done this month','今月の完了','Выполнено за месяц'],
    ['分类','Categories','カテゴリ','Категории'],
    ['下一条','Up next','次の予定','Следующая'],
    ['已过时间','Overdue','期限超過','Просрочено'],
    ['过时间了','Overdue','期限超過','Просрочено'],
    ['普通提醒','Reminder','通常のリマインダー','Напоминание'],
    ['重要 · 请优先处理','Important · Please prioritize','重要・優先してください','Важно · В первую очередь'],
    ['家人给你添加了提醒','A family member added a reminder','家族からリマインダーが届きました','Новое напоминание от семьи'],
    ['已过','Overdue','期限超過','Просрочено'],
    ['未处理','Pending','未処理','Ожидает'],
    ['批量','Select','一括選択','Выбрать'],
    ['完成','Done','完了','Готово'],
    ['推迟','Snooze','延期','Отложить'],
    ['删除','Delete','削除','Удалить'],
    ['编辑','Edit','編集','Изменить'],
    ['改','Edit','編集','Изм.'],
    ['保存','Save','保存','Сохранить'],
    ['保存修改','Save changes','変更を保存','Сохранить изменения'],
    ['记下来','Save','保存','Сохранить'],
    ['记下','Save','保存','Сохранить'],
    ['删除这条','Delete task','タスクを削除','Удалить задачу'],
    ['确定','OK','確認','ОК'],
    ['确认','Confirm','確認','Подтвердить'],
    ['取消','Cancel','キャンセル','Отмена'],
    ['返回','Back','戻る','Назад'],
    ['备注','Note','メモ','Заметка'],
    ['＋ 备注','＋ Note','＋ メモ','＋ Заметка'],
    ['＋ 添加备注（选填，之后也能在卡片上补）','＋ Add a note (optional)','＋ メモを追加（任意）','＋ Добавить заметку'],
    ['－ 收起备注','− Hide note','− メモを閉じる','− Скрыть заметку'],
    ['补充细节（选填）','Details (optional)','詳細（任意）','Подробности (необязательно)'],
    ['补充细节','Details','詳細','Подробности'],
    ['子任务','Subtasks','サブタスク','Подзадачи'],
    ['子任务内容','Subtask title','サブタスク名','Название подзадачи'],
    ['加一条子任务，比如 吃阿莫西林','Add a subtask','サブタスクを追加','Добавить подзадачу'],
    ['还没有子任务，可以在下面加一条','Add your first subtask below.','下からサブタスクを追加できます。','Добавьте первую подзадачу ниже.'],
    ['加','Add','追加','Добавить'],
    ['展开','Expand','展開','Развернуть'],
    ['收起','Collapse','折りたたむ','Свернуть'],
    ['轻提醒','Gentle','軽い通知','Мягкое'],
    ['普通','Normal','通常','Обычное'],
    ['重要','Important','重要','Важное'],
    ['终焉时刻','Far Future','遥かな未来','Далёкое будущее'],
    ['✦ 终焉','✦ Far Future','✦ 遥かな未来','✦ Далёкое будущее'],
    ['提醒强度','Reminder level','通知レベル','Уровень напоминания'],
    ['预览三级提醒','Preview reminder levels','通知レベルをプレビュー','Просмотр уровней напоминаний'],
    ['顶部提示 1 次','One banner','バナーを1回表示','Один баннер'],
    ['10 分钟后补 1 次','Repeat once after 10 min','10分後に1回再通知','Повтор через 10 мин'],
    ['每隔 5 分钟，最多 4 次','Every 5 min, up to 4 times','5分ごと、最大4回','Каждые 5 мин, до 4 раз'],
    ['什么时候提醒','When to remind','通知する時刻','Когда напомнить'],
    ['重复','Repeat','繰り返し','Повтор'],
    ['不重复','No repeat','繰り返さない','Без повтора'],
    ['每天','Daily','毎日','Ежедневно'],
    ['每周','Weekly','毎週','Еженедельно'],
    ['自定义星期','Choose days','曜日を選択','Выбрать дни'],
    ['自定义','Custom','カスタム','Свой вариант'],
    ['工作日','Weekdays','平日','Будни'],
    ['周末','Weekend','週末','Выходные'],
    ['隔天（一三五）','Mon / Wed / Fri','月・水・金','Пн / Ср / Пт'],
    ['今天','Today','今日','Сегодня'],
    ['明天','Tomorrow','明日','Завтра'],
    ['后天','In two days','明後日','Послезавтра'],
    ['现在','Now','今','Сейчас'],
    ['早上好','Good morning','おはようございます','Доброе утро'],
    ['中午好','Good afternoon','こんにちは','Добрый день'],
    ['下午好','Good afternoon','こんにちは','Добрый день'],
    ['晚上好','Good evening','こんばんは','Добрый вечер'],
    ['夜深了','Good night','こんばんは','Доброй ночи'],
    ['回到今天','Back to today','今日に戻る','К сегодняшнему дню'],
    ['连续天数','Day streak','連続日数','Дней подряд'],
    ['连续使用','Day streak','連続利用','Дней подряд'],
    ['习惯本周打卡','Habit check-ins this week','今週の習慣チェック','Отметок привычек за неделю'],
    ['小步习惯','Habits','習慣','Привычки'],
    ['＋ 加一个小习惯','＋ Add a habit','＋ 習慣を追加','＋ Добавить привычку'],
    ['今天要提醒的','Today’s reminders','今日の通知','Напоминания на сегодня'],
    ['这一天的安排','Schedule for this day','この日の予定','Планы на день'],
    ['＋ 加一件','＋ Add a task','＋ タスクを追加','＋ Добавить задачу'],
    ['上个月','Previous month','前月','Предыдущий месяц'],
    ['下个月','Next month','翌月','Следующий месяц'],
    ['今','Today','今日','Сегодня'],
    ['使用小步','Activity','利用状況','Активность'],
    ['常完成时段','Most active','よく完了する時間帯','Пик активности'],
    ['早上','Morning','朝','Утро'],
    ['下午','Afternoon','午後','День'],
    ['晚上','Evening','夜','Вечер'],
    ['家庭组','Family','家族グループ','Семья'],
    ['家人待办','Family tasks','家族のタスク','Семейные задачи'],
    ['我的任务','My tasks','マイタスク','Мои задачи'],
    ['查看待办','View to-do list','未完了のタスクを見る','Посмотреть список задач'],
    ['日历与统计','Calendar & stats','カレンダーと統計','Календарь и статистика'],
    ['账号管理','Account','アカウント管理','Управление аккаунтом'],
    ['账号与云端备份','Account & cloud backup','アカウントとクラウドバックアップ','Аккаунт и облачная копия'],
    ['编辑资料','Edit profile','プロフィールを編集','Изменить профиль'],
    ['本地模式','Local mode','ローカルモード','Локальный режим'],
    ['本地账号','Local account','ローカルアカウント','Локальный аккаунт'],
    ['云端账号','Cloud account','クラウドアカウント','Облачный аккаунт'],
    ['数据只存在这台设备','Data stays on this device','データはこの端末にのみ保存されます','Данные только на этом устройстве'],
    ['云端账号 · 邮箱登录','Cloud account · Email sign-in','クラウドアカウント · メールでログイン','Облако · Вход по почте'],
    ['本地账号 · 只在这台设备','Local account · This device only','ローカルアカウント · この端末のみ','Локальный аккаунт · Только это устройство'],
    ['登录','Sign in','ログイン','Войти'],
    ['邮箱登录','Email sign-in','メールでログイン','Вход по почте'],
    ['注册','Sign up','登録','Регистрация'],
    ['退出登录','Sign out','ログアウト','Выйти'],
    ['邮箱','Email','メールアドレス','Эл. почта'],
    ['密码','Password','パスワード','Пароль'],
    ['昵称','Nickname','ニックネーム','Имя'],
    ['系统通知','System notifications','システム通知','Системные уведомления'],
    ['尚未允许系统通知','Notifications are not allowed yet.','通知はまだ許可されていません。','Уведомления ещё не разрешены.'],
    ['预览系统通知','Preview notifications','通知をプレビュー','Просмотр уведомлений'],
    ['开启通知','Enable notifications','通知を有効にする','Включить уведомления'],
    ['勿扰时段','Do not disturb','おやすみ時間','Не беспокоить'],
    ['开启后，时段内只静默记录，不弹窗','Silence alerts during this period.','設定時間中は通知を表示しません。','Не показывать уведомления в этот период.'],
    ['新手导览','Getting started','はじめてガイド','Знакомство'],
    ['4 步动态演示，随时可以重看','A four-step walkthrough you can replay.','4ステップのガイドをいつでも見直せます。','Обучение в четыре шага можно повторить.'],
    ['关于你的数据','About your data','データについて','О ваших данных'],
    ['所有事项只保存在这台设备上，不会上传。','Tasks stay on this device and are not uploaded.','タスクは端末内に保存され、送信されません。','Задачи хранятся на устройстве и не отправляются.'],
    ['版本','Version','バージョン','Версия'],
    ['缓存','Cache','キャッシュ','Кэш'],
    ['检查更新','Check for updates','更新を確認','Проверить обновления'],
    ['导出备份','Export backup','バックアップを出力','Экспорт копии'],
    ['导入备份','Import backup','バックアップを読み込む','Импорт копии'],
    ['清空全部数据','Erase all data','すべてのデータを消去','Удалить все данные'],
    ['智能提醒伙伴','Reminder companion','リマインダーアシスタント','Помощник по напоминаниям'],
    ['跟小步说：明天 9 点提醒我交作业','Ask Xiaobu for a reminder','小歩にリマインダーを頼む','Попросите Xiaobu напомнить'],
    ['准备录音','Ready to record','録音の準備完了','Запись готова'],
    ['点击麦克风开始说话','Tap the mic to speak','マイクを押して話す','Нажмите на микрофон и говорите'],
    ['识别不好用？改用打字','Trouble? Type instead','認識しづらいときは入力する','Не распознаётся? Введите текст'],
    ['重试连接','Retry connection','再接続','Повторить подключение'],
    ['切换家庭组','Switch family','家族グループを切り替える','Переключить семью'],
    ['历史','History','履歴','История'],
    ['成员与设置','Members & settings','メンバーと設定','Участники и настройки'],
    ['为家人添加待办','Add a family task','家族のタスクを追加','Добавить семейную задачу'],
    ['刷新状态','Refresh','更新','Обновить'],
    ['创建家庭组','Create a family','家族グループを作成','Создать семью'],
    ['邀请家人','Invite family','家族を招待','Пригласить семью'],
    ['加入家庭组','Join a family','家族グループに参加','Присоединиться к семье'],
    ['加载中…','Loading…','読み込み中…','Загрузка…'],
    ['正在加载…','Loading…','読み込み中…','Загрузка…'],
    ['已到时间','Due now','通知時刻','Время пришло'],
    ['今天还有','Today:', '今日の残り', 'Сегодня:'],
    ['这一天还有','Remaining:', 'この日の残り', 'Осталось:'],
    ['件事','tasks','件','задач'],
    ['件重要','important','件は重要','важных'],
    ['件已过时间','overdue','件は期限超過','просрочено'],
    ['，其中',', including','、うち',', из них'],
    ['这一件先放一放','Snooze this task','このタスクを延期','Отложить задачу'],
    ['推迟到什么时候','Snooze until','延期する時刻','Отложить до'],
    ['更多提醒选项','More reminder options','その他の通知設定','Другие настройки напоминания'],
    ['下一步','Next','次へ','Далее'],
    ['跳过','Skip','スキップ','Пропустить'],
    ['重播演示','Replay','再生し直す','Повторить'],
    ['本周','This week','今週','На этой неделе'],
    ['账号登录','Sign in','ログイン','Вход'],
    ['本地用户','Local user','ローカルユーザー','Локальный пользователь'],
    ['游客进入（本地使用）','Continue as guest (local)','ゲストとして続ける（端末内）','Продолжить как гость (локально)'],
    ['邮箱注册 / 登录','Email sign-up / sign-in','メールで登録 / ログイン','Регистрация / вход по почте'],
    ['查看','View','見る','Посмотреть'],
    ['关闭轻提醒','Dismiss reminder','通知を閉じる','Закрыть напоминание'],
    ['有任务要处理','Tasks to do','未処理のタスク','Есть задачи'],
    ['今天还没有安排，想到什么就说出来','Nothing planned yet. Add a task when you are ready.','今日はまだ予定がありません。思いついたら追加しましょう。','Сегодня пока нет планов. Добавьте задачу, когда будете готовы.'],
    ['一','Mon','月','Пн'],['二','Tue','火','Вт'],['三','Wed','水','Ср'],
    ['四','Thu','木','Чт'],['五','Fri','金','Пт'],['六','Sat','土','Сб'],['日','Sun','日','Вс'],
  ];

  const dictionary = new Map(rows.map(row => [row[0], row]));
  const picker = document.getElementById('interfaceLanguage');
  const saved = new WeakMap();
  const attrs = ['aria-label', 'placeholder', 'title'];
  const content = 'script,style,svg,[data-locale-ignore],[contenteditable],.title,.tt,.note-line,.sub-txt,.sub-edit-txt,.habit-name,.cal-task-name,.hub-name,.hub-task-title,.hub-task .hub-row strong,.hub-person strong,#hubGroupPicker option,#hubTaskRecipient option,#hubName,#accName,.xb-bb,#lightReminderTitle,#modalTitle,#voiceText';
  let language = 'zh-CN';
  try {
    const choice = localStorage.getItem(key);
    if (languages.includes(choice)) language = choice;
  } catch {}

  function translate(text, element) {
    const index = languages.indexOf(language);
    if (!index) return text;
    const exact = dictionary.get(text);
    if (exact) return exact[index];
    const relative = text.match(/^(今天|明天|后天)(\s+\d{1,2}:\d{2})$/);
    if (relative) return dictionary.get(relative[1])[index] + relative[2];
    if (element.id === 'sumTitle') {
      const overdue = text.match(/^有 (\d+) 件已经过时间了$/);
      if (overdue) {
        const count = Number(overdue[1]);
        return [text, count + (count === 1 ? ' task is overdue' : ' tasks are overdue'),
          '期限を過ぎた予定が' + count + '件あります', 'Просрочено задач: ' + count][index];
      }
    }
    if (element.id === 'modalLv') {
      const repeat = text.match(/^(普通提醒|重要 · 请优先处理) · 第 (\d+) 次$/);
      if (repeat) return dictionary.get(repeat[1])[index] + ' · ' +
        ['','Reminder ' + repeat[2],repeat[2] + '回目','Напоминание №' + repeat[2]][index];
    }
    const ongoing = text.match(/^(\d+) 件还在路上，先挑一件走一步$/);
    if (ongoing && element.id === 'v2Sub') {
      const n = ongoing[1];
      return [text, n+' open. Pick one to start.', '残り'+n+'件。まずは一つから。', 'Осталось '+n+'. Начните с одной.'][index];
    }
    if (element.classList.contains('family-source') && text.startsWith('家庭组 · ')) {
      return dictionary.get('家庭组')[index] + ' · ' + text.slice('家庭组 · '.length);
    }
    const duration = element.classList.contains('cd') && text.match(/^(· )?(\d+) (?:(分钟后)|(小时)(?: (\d+) 分|后)|(天后))$/);
    if (duration) {
      const units = duration[3] ? ['min','分','мин'] : duration[4] ? ['h','時間','ч'] : ['d','日','дн.'];
      const mins = duration[5] ? ' '+duration[5]+' '+['min','分','мин'][index-1] : '';
      return (duration[1]||'')+duration[2]+' '+units[index-1]+mins;
    }
    const subCount = text.match(/^子任务\s+(\d+\s*\/\s*\d+)$/);
    if (subCount) return dictionary.get('子任务')[index] + ' ' + subCount[1];
    const greeting = element.id === 'v2Hi' && text.match(/^(早上好|中午好|下午好|晚上好|夜深了)(?:，(.*))?$/);
    if (greeting) return dictionary.get(greeting[1])[index] + (greeting[2] ? (index === 2 ? '、' : ', ') + greeting[2] : '');
    if (element.id === 'calTitle') {
      const month = text.match(/^(\d{4})\s*年\s*(\d{1,2})\s*月$/);
      if (month) return new Intl.DateTimeFormat(language, {year:'numeric',month:'long'}).format(new Date(Number(month[1]), Number(month[2])-1, 1));
    }
    if (element.id === 'v2Date') {
      const day = text.match(/^(\d{1,2})月(\d{1,2})日\s*·\s*星期[日一二三四五六]$/);
      if (day) return new Intl.DateTimeFormat(language, {month:'short',day:'numeric',weekday:'short'}).format(new Date(new Date().getFullYear(), Number(day[1])-1, Number(day[2])));
    }
    return text;
  }

  function update(node, slot, current, write, element) {
    if (!current) return;
    let slots = saved.get(node);
    if (!slots) { slots = {}; saved.set(node, slots); }
    const previous = slots[slot];
    const source = previous && current === previous.applied ? previous.source : current;
    const value = source.trim();
    const translated = translate(value, element);
    const applied = translated === value ? source : source.replace(value, () => translated);
    slots[slot] = {source, applied};
    if (current !== applied) write(applied);
  }

  function localizeText(node) {
    const element = node.parentElement;
    if (!element || !node.data.trim()) return;
    if (element.closest(content) && !element.closest('.xb-card-b button')) return;
    update(node, 'text', node.data, value => { node.data = value; }, element);
  }
  function localizeAttributes(element) {
    if (element.closest('script,style,svg,[data-locale-ignore]')) return;
    for (const name of attrs) update(element, name, element.getAttribute(name), value => element.setAttribute(name, value), element);
  }
  function localizeTree(root) {
    if (root.nodeType === Node.TEXT_NODE) { localizeText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    localizeAttributes(root);
    for (const element of root.querySelectorAll('[aria-label],[placeholder],[title]')) localizeAttributes(element);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) localizeText(walker.currentNode);
  }
  function applyLocale() {
    document.documentElement.lang = language;
    picker.value = language;
    localizeTree(document.body);
  }
  picker.addEventListener('change', () => {
    if (!languages.includes(picker.value)) return;
    language = picker.value;
    try { localStorage.setItem(key, language); } catch {}
    applyLocale();
  });
  applyLocale();
  new MutationObserver(records => {
    if (language === 'zh-CN') return;
    for (const record of records) {
      if (record.type === 'attributes') localizeAttributes(record.target);
      else if (record.type === 'characterData') localizeText(record.target);
      else for (const node of record.addedNodes) localizeTree(node);
    }
  }).observe(document.body, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
})();
