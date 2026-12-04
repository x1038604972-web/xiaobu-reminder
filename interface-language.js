(() => {
  'use strict';
  const key = 'xiaobu_interface_language_v1';
  const languages = ['zh-CN', 'en', 'ja', 'ru', 'ko'];
  const rows = [
    ['语言','Language','言語','Язык','언어'],
    ['正在准备','Getting ready','準備中','Подготовка','준비 중'],
    ['正在进入小步','Opening Xiaobu','小歩を起動中','Запуск Xiaobu','샤오부를 여는 중'],
    ['说出来，就有人替你记住','Say it. Xiaobu will remember.','話せば、小歩が覚えておくよ。','Скажи, и Xiaobu запомнит.','말해 봐, 샤오부가 기억해 줄게.'],
    ['改时间','Reschedule','時間を変更','Перенести','시간 변경'],
    ['撤销','Undo','元に戻す','Отменить','실행 취소'],
    ['确认执行','Confirm','実行する','Подтвердить','실행 확인'],
    ['系统设置','Settings','設定','Настройки','시스템 설정'],
    ['返回我的','Back to Profile','プロフィールに戻る','Назад в профиль','내 정보로 돌아가기'],
    ['打开小步','Open Xiaobu','小歩を開く','Открыть Xiaobu','샤오부 열기'],
    ['主导航','Main navigation','メインナビゲーション','Главная навигация','기본 탐색'],
    ['首页','Home','ホーム','Главная','홈'],
    ['主页','Home','ホーム','Главная','홈'],
    ['我的','Profile','プロフィール','Профиль','내 정보'],
    ['个人页','Profile','プロフィール','Профиль','내 정보'],
    ['任务','Tasks','タスク','Задачи','할 일'],
    ['进度','Progress','進捗','Прогресс','진행 상황'],
    ['数据','Data','データ','Данные','데이터'],
    ['新增任务','New task','タスクを追加','Новая задача','할 일 추가'],
    ['说出要做的那件事','New reminder','予定を追加','Новое напоминание','새 알림'],
    ['修改这条','Edit reminder','予定を編集','Редактировать напоминание','알림 수정'],
    ['要做什么？','What do you need to do?','何をしますか？','Что нужно сделать?','무엇을 해야 하나요?'],
    ['要做什么','Task title','タスク名','Название задачи','할 일 제목'],
    ['说话','Speak','話す','Голос','말하기'],
    ['说话录入任务','Add a task by voice','音声でタスクを追加','Добавить задачу голосом','음성으로 할 일 추가'],
    ['小步','Xiaobu','小歩','Xiaobu','샤오부'],
    ['外观模式','Appearance','外観','Оформление','화면 모드'],
    ['浅色 / 深色','Light / Dark','ライト / ダーク','Светлая / тёмная','라이트 / 다크'],
    ['浅色','Light','ライト','Светлая','라이트'],
    ['深色','Dark','ダーク','Тёмная','다크'],
    ['主题色','Theme color','テーマカラー','Цвет темы','테마 색상'],
    ['松绿','Pine','松緑','Хвойный','솔잎색'],
    ['海蓝','Ocean','海の青','Океан','바다색'],
    ['紫藤','Wisteria','藤色','Глициния','등나무색'],
    ['陶土','Terracotta','テラコッタ','Терракота','테라코타'],
    ['石墨','Graphite','グラファイト','Графит','흑연색'],
    ['适老化模式','Easy-read mode','見やすさモード','Режим крупного текста','읽기 쉬운 모드'],
    ['字号更大、按钮更高、对比更强，方便长辈使用','Larger text and buttons with stronger contrast','文字とボタンを大きくし、コントラストを高めます','Крупнее текст и кнопки, выше контраст','글자와 버튼을 키우고 대비를 높여요.'],
    ['简化各页面，放大文字和常用按钮','Simpler screens with larger text and controls','画面を簡素化し、文字とよく使うボタンを拡大します','Упрощённые экраны с крупным текстом и кнопками','화면을 단순하게 하고 글자와 자주 쓰는 버튼을 키워요.'],
    ['性能优先','Performance','パフォーマンス優先','Производительность','성능 우선'],
    ['低配机型更流畅：关闭毛玻璃与粒子','Disable blur and particles on slower devices','ぼかしと粒子を無効にして動作を軽くします','Отключает размытие и частицы на слабых устройствах','흐림과 입자 효과를 꺼서 더 원활하게 실행해요.'],
    ['动态背景','Animated background','動く背景','Анимированный фон','움직이는 배경'],
    ['图标缓慢上移，性能优先时保持静止','Icons drift upward. Performance mode keeps them still.','アイコンがゆっくり上に動きます。パフォーマンス優先時は停止します。','Значки медленно движутся вверх. В режиме производительности фон статичен.','아이콘이 천천히 위로 움직여요. 성능 우선 모드에서는 멈춰요.'],
    ['完成粒子效果','Completion effects','完了エフェクト','Эффекты выполнения','완료 입자 효과'],
    ['完成任务时的动画','Animation when a task is completed','タスク完了時のアニメーション','Анимация при выполнении задачи','할 일을 완료할 때 나오는 애니메이션'],
    ['彩纸','Confetti','紙吹雪','Конфетти','색종이'],
    ['碎片','Shards','かけら','Осколки','조각'],
    ['星光','Sparkles','星','Искры','반짝임'],
    ['花瓣','Petals','花びら','Лепестки','꽃잎'],
    ['彩纸庆祝','Confetti celebration','紙吹雪でお祝い','Праздничное конфетти','색종이 축하 효과'],
    ['完成音效','Completion sound','完了音','Звук выполнения','완료 소리'],
    ['轻柔解压提示音','A gentle completion sound','やさしい完了音','Мягкий сигнал завершения','부드러운 완료 알림음'],
    ['完成震动','Completion vibration','完了時の振動','Вибрация при выполнении','완료 진동'],
    ['需要设备支持震动 · 强度通过时长模拟','Requires vibration support. Strength changes the duration.','振動対応端末が必要です。強さは振動時間で調整します。','Нужна поддержка вибрации. Сила задаётся длительностью.','기기가 진동을 지원해야 해요. 진동 시간으로 강도를 조절해요.'],
    ['轻触','Tap','軽く','Касание','가볍게'],
    ['双击','Double tap','ダブルタップ','Двойное касание','두 번'],
    ['心跳','Heartbeat','鼓動','Сердцебиение','심장 박동'],
    ['长震','Long','長め','Долгая','길게'],
    ['波纹','Wave','波','Волна','물결'],
    ['强度','Strength','強さ','Сила','강도'],
    ['震动强度','Vibration strength','振動の強さ','Сила вибрации','진동 강도'],
    ['测试','Test','テスト','Тест','테스트'],
    ['开启','On','オン','Вкл.','켜기'],
    ['关闭','Off','オフ','Выкл.','끄기'],
    ['开','On','オン','Вкл.','켜짐'],
    ['关','Off','オフ','Выкл.','꺼짐'],
    ['自动','Auto','自動','Авто','자동'],
    ['全部','All','すべて','Все','전체'],
    ['待办','To do','未完了','К выполнению','할 일'],
    ['进行中','In progress','進行中','В процессе','진행 중'],
    ['已完成','Done','完了','Готово','완료됨'],
    ['未完成任务','Open tasks','未完了のタスク','Незавершённые задачи','미완료 할 일'],
    ['今天完成','Done today','今日の完了','Выполнено сегодня','오늘 완료'],
    ['本周完成','Done this week','今週の完了','Выполнено за неделю','이번 주 완료'],
    ['本月完成','Done this month','今月の完了','Выполнено за месяц','이번 달 완료'],
    ['分类','Categories','カテゴリ','Категории','분류'],
    ['下一条','Up next','次の予定','Следующая','다음 알림'],
    ['已过时间','Overdue','期限超過','Просрочено','기한 지남'],
    ['过时间了','Overdue','期限超過','Просрочено','기한 지남'],
    ['普通提醒','Reminder','通常のリマインダー','Напоминание','일반 알림'],
    ['重要 · 请优先处理','Important · Please prioritize','重要・優先してください','Важно · В первую очередь','중요 · 먼저 처리해 주세요'],
    ['家人给你添加了提醒','A family member added a reminder','家族からリマインダーが届きました','Новое напоминание от семьи','가족이 알림을 추가했어요'],
    ['已过','Overdue','期限超過','Просрочено','기한 지남'],
    ['未处理','Pending','未処理','Ожидает','미처리'],
    ['批量','Select','一括選択','Выбрать','여러 개 선택'],
    ['完成','Done','完了','Готово','완료'],
    ['推迟','Snooze','延期','Отложить','미루기'],
    ['删除','Delete','削除','Удалить','삭제'],
    ['编辑','Edit','編集','Изменить','수정'],
    ['改','Edit','編集','Изм.','수정'],
    ['保存','Save','保存','Сохранить','저장'],
    ['保存修改','Save changes','変更を保存','Сохранить изменения','변경사항 저장'],
    ['记下来','Save','保存','Сохранить','기록하기'],
    ['记下','Save','保存','Сохранить','기록'],
    ['删除这条','Delete task','タスクを削除','Удалить задачу','이 항목 삭제'],
    ['确定','OK','確認','ОК','확인'],
    ['确认','Confirm','確認','Подтвердить','확인'],
    ['取消','Cancel','キャンセル','Отмена','취소'],
    ['返回','Back','戻る','Назад','뒤로'],
    ['备注','Note','メモ','Заметка','메모'],
    ['＋ 备注','＋ Note','＋ メモ','＋ Заметка','＋ 메모'],
    ['＋ 添加备注（选填，之后也能在卡片上补）','＋ Add a note (optional)','＋ メモを追加（任意）','＋ Добавить заметку','＋ 메모 추가(선택)'],
    ['－ 收起备注','− Hide note','− メモを閉じる','− Скрыть заметку','− 메모 접기'],
    ['补充细节（选填）','Details (optional)','詳細（任意）','Подробности (необязательно)','세부사항(선택)'],
    ['补充细节','Details','詳細','Подробности','세부사항'],
    ['子任务','Subtasks','サブタスク','Подзадачи','하위 할 일'],
    ['子任务内容','Subtask title','サブタスク名','Название подзадачи','하위 할 일 내용'],
    ['加一条子任务，比如 吃阿莫西林','Add a subtask','サブタスクを追加','Добавить подзадачу','하위 할 일 추가'],
    ['还没有子任务，可以在下面加一条','Add your first subtask below.','下からサブタスクを追加できます。','Добавьте первую подзадачу ниже.','아래에서 첫 하위 할 일을 추가할 수 있어요.'],
    ['加','Add','追加','Добавить','추가'],
    ['展开','Expand','展開','Развернуть','펼치기'],
    ['收起','Collapse','折りたたむ','Свернуть','접기'],
    ['轻提醒','Gentle','軽い通知','Мягкое','가벼운 알림'],
    ['普通','Normal','通常','Обычное','일반'],
    ['重要','Important','重要','Важное','중요'],
    ['终焉时刻','Far Future','遥かな未来','Далёкое будущее','먼 미래'],
    ['✦ 终焉','✦ Far Future','✦ 遥かな未来','✦ Далёкое будущее','✦ 먼 미래'],
    ['提醒强度','Reminder level','通知レベル','Уровень напоминания','알림 단계'],
    ['预览三级提醒','Preview reminder levels','通知レベルをプレビュー','Просмотр уровней напоминаний','알림 3단계 미리보기'],
    ['顶部提示 1 次','One banner','バナーを1回表示','Один баннер','상단 배너 1회'],
    ['10 分钟后补 1 次','Repeat once after 10 min','10分後に1回再通知','Повтор через 10 мин','10분 뒤 한 번 더'],
    ['每隔 5 分钟，最多 4 次','Every 5 min, up to 4 times','5分ごと、最大4回','Каждые 5 мин, до 4 раз','5분마다 최대 4회'],
    ['什么时候提醒','When to remind','通知する時刻','Когда напомнить','언제 알려드릴까요?'],
    ['重复','Repeat','繰り返し','Повтор','반복'],
    ['不重复','No repeat','繰り返さない','Без повтора','반복 안 함'],
    ['每天','Daily','毎日','Ежедневно','매일'],
    ['每周','Weekly','毎週','Еженедельно','매주'],
    ['自定义星期','Choose days','曜日を選択','Выбрать дни','요일 선택'],
    ['自定义','Custom','カスタム','Свой вариант','직접 설정'],
    ['工作日','Weekdays','平日','Будни','평일'],
    ['周末','Weekend','週末','Выходные','주말'],
    ['隔天（一三五）','Mon / Wed / Fri','月・水・金','Пн / Ср / Пт','월 · 수 · 금'],
    ['今天','Today','今日','Сегодня','오늘'],
    ['明天','Tomorrow','明日','Завтра','내일'],
    ['后天','In two days','明後日','Послезавтра','모레'],
    ['现在','Now','今','Сейчас','지금'],
    ['早上好','Good morning','おはようございます','Доброе утро','좋은 아침이에요'],
    ['中午好','Good afternoon','こんにちは','Добрый день','안녕하세요'],
    ['下午好','Good afternoon','こんにちは','Добрый день','안녕하세요'],
    ['晚上好','Good evening','こんばんは','Добрый вечер','좋은 저녁이에요'],
    ['夜深了','Good night','こんばんは','Доброй ночи','늦은 밤이에요'],
    ['回到今天','Back to today','今日に戻る','К сегодняшнему дню','오늘로 돌아가기'],
    ['连续天数','Day streak','連続日数','Дней подряд','연속 일수'],
    ['连续使用','Day streak','連続利用','Дней подряд','연속 사용'],
    ['习惯本周打卡','Habit check-ins this week','今週の習慣チェック','Отметок привычек за неделю','이번 주 습관 기록'],
    ['小步习惯','Habits','習慣','Привычки','습관'],
    ['＋ 加一个小习惯','＋ Add a habit','＋ 習慣を追加','＋ Добавить привычку','＋ 습관 추가'],
    ['今天要提醒的','Today’s reminders','今日の通知','Напоминания на сегодня','오늘의 알림'],
    ['这一天的安排','Schedule for this day','この日の予定','Планы на день','이날의 일정'],
    ['＋ 加一件','＋ Add a task','＋ タスクを追加','＋ Добавить задачу','＋ 할 일 추가'],
    ['上个月','Previous month','前月','Предыдущий месяц','지난달'],
    ['下个月','Next month','翌月','Следующий месяц','다음 달'],
    ['今','Today','今日','Сегодня','오늘'],
    ['使用小步','Activity','利用状況','Активность','샤오부 이용 기록'],
    ['常完成时段','Most active','よく完了する時間帯','Пик активности','가장 자주 완료한 시간대'],
    ['早上','Morning','朝','Утро','아침'],
    ['下午','Afternoon','午後','День','오후'],
    ['晚上','Evening','夜','Вечер','저녁'],
    ['家庭组','Family','家族グループ','Семья','가족 그룹'],
    ['家人待办','Family tasks','家族のタスク','Семейные задачи','가족 할 일'],
    ['我的任务','My tasks','マイタスク','Мои задачи','내 할 일'],
    ['查看待办','View to-do list','未完了のタスクを見る','Посмотреть список задач','할 일 보기'],
    ['日历与统计','Calendar & stats','カレンダーと統計','Календарь и статистика','달력 및 통계'],
    ['账号管理','Account','アカウント管理','Управление аккаунтом','계정 관리'],
    ['账号与云端备份','Account & cloud backup','アカウントとクラウドバックアップ','Аккаунт и облачная копия','계정 및 클라우드 백업'],
    ['编辑资料','Edit profile','プロフィールを編集','Изменить профиль','프로필 수정'],
    ['本地模式','Local mode','ローカルモード','Локальный режим','로컬 모드'],
    ['本地账号','Local account','ローカルアカウント','Локальный аккаунт','로컬 계정'],
    ['云端账号','Cloud account','クラウドアカウント','Облачный аккаунт','클라우드 계정'],
    ['数据只存在这台设备','Data stays on this device','データはこの端末にのみ保存されます','Данные только на этом устройстве','이 기기에만 저장돼요'],
    ['云端账号 · 邮箱登录','Cloud account · Email sign-in','クラウドアカウント · メールでログイン','Облако · Вход по почте','클라우드 계정 · 이메일 로그인'],
    ['本地账号 · 只在这台设备','Local account · This device only','ローカルアカウント · この端末のみ','Локальный аккаунт · Только это устройство','로컬 계정 · 이 기기에서만 사용'],
    ['登录','Sign in','ログイン','Войти','로그인'],
    ['邮箱登录','Email sign-in','メールでログイン','Вход по почте','이메일 로그인'],
    ['注册','Sign up','登録','Регистрация','가입'],
    ['退出登录','Sign out','ログアウト','Выйти','로그아웃'],
    ['邮箱','Email','メールアドレス','Эл. почта','이메일'],
    ['密码','Password','パスワード','Пароль','비밀번호'],
    ['昵称','Nickname','ニックネーム','Имя','닉네임'],
    ['系统通知','System notifications','システム通知','Системные уведомления','시스템 알림'],
    ['尚未允许系统通知','Notifications are not allowed yet.','通知はまだ許可されていません。','Уведомления ещё не разрешены.','아직 알림을 허용하지 않았어요.'],
    ['预览系统通知','Preview notifications','通知をプレビュー','Просмотр уведомлений','알림 미리보기'],
    ['开启通知','Enable notifications','通知を有効にする','Включить уведомления','알림 켜기'],
    ['勿扰时段','Do not disturb','おやすみ時間','Не беспокоить','방해 금지 시간'],
    ['开启后，时段内只静默记录，不弹窗','Silence alerts during this period.','設定時間中は通知を表示しません。','Не показывать уведомления в этот период.','설정한 시간에는 알림을 조용히 기록해요.'],
    ['新手导览','Getting started','はじめてガイド','Знакомство','처음 사용 가이드'],
    ['关于你的数据','About your data','データについて','О ваших данных','내 데이터 정보'],
    ['所有事项只保存在这台设备上，不会上传。','Tasks stay on this device and are not uploaded.','タスクは端末内に保存され、送信されません。','Задачи хранятся на устройстве и не отправляются.','모든 할 일은 이 기기에만 저장돼요.'],
    ['版本','Version','バージョン','Версия','버전'],
    ['缓存','Cache','キャッシュ','Кэш','캐시'],
    ['检查更新','Check for updates','更新を確認','Проверить обновления','업데이트 확인'],
    ['导出备份','Export backup','バックアップを出力','Экспорт копии','백업 내보내기'],
    ['导入备份','Import backup','バックアップを読み込む','Импорт копии','백업 가져오기'],
    ['清空全部数据','Erase all data','すべてのデータを消去','Удалить все данные','모든 데이터 삭제'],
    ['智能提醒伙伴','Reminder companion','リマインダーアシスタント','Помощник по напоминаниям','알림 친구'],
    ['跟小步说：明天 9 点提醒我交作业','Ask Xiaobu for a reminder','小歩にリマインダーを頼む','Попросите Xiaobu напомнить','샤오부에게 내일 9시에 숙제를 알려 달라고 해 보세요'],
    ['准备录音','Ready to record','録音の準備完了','Запись готова','녹음 준비'],
    ['点击麦克风开始说话','Tap the mic to speak','マイクを押して話す','Нажмите на микрофон и говорите','마이크를 눌러 말해 주세요'],
    ['识别不好用？改用打字','Trouble? Type instead','認識しづらいときは入力する','Не распознаётся? Введите текст','음성 인식이 어렵다면 직접 입력하세요'],
    ['重试连接','Retry connection','再接続','Повторить подключение','다시 연결'],
    ['切换家庭组','Switch family','家族グループを切り替える','Переключить семью','가족 그룹 전환'],
    ['历史','History','履歴','История','기록'],
    ['成员与设置','Members & settings','メンバーと設定','Участники и настройки','구성원 및 설정'],
    ['为家人添加待办','Add a family task','家族のタスクを追加','Добавить семейную задачу','가족에게 할 일 추가'],
    ['刷新状态','Refresh','更新','Обновить','새로고침'],
    ['创建家庭组','Create a family','家族グループを作成','Создать семью','가족 그룹 만들기'],
    ['邀请家人','Invite family','家族を招待','Пригласить семью','가족 초대'],
    ['加入家庭组','Join a family','家族グループに参加','Присоединиться к семье','가족 그룹에 가입'],
    ['加载中…','Loading…','読み込み中…','Загрузка…','불러오는 중…'],
    ['正在加载…','Loading…','読み込み中…','Загрузка…','불러오는 중…'],
    ['已到时间','Due now','通知時刻','Время пришло','알림 시간이 되었어요'],
    ['今天还有','Today:', '今日の残り', 'Сегодня:','오늘 남은 할 일'],
    ['这一天还有','Remaining:', 'この日の残り', 'Осталось:','이날 남은 할 일'],
    ['件事','tasks','件','задач','건'],
    ['件重要','important','件は重要','важных','건은 중요'],
    ['件已过时间','overdue','件は期限超過','просрочено','건은 기한 지남'],
    ['，其中',', including','、うち',', из них',', 그중'],
    ['这一件先放一放','Snooze this task','このタスクを延期','Отложить задачу','이 항목 미루기'],
    ['推迟到什么时候','Snooze until','延期する時刻','Отложить до','언제까지 미룰까요?'],
    ['更多提醒选项','More reminder options','その他の通知設定','Другие настройки напоминания','알림 옵션 더 보기'],
    ['下一步','Next','次へ','Далее','다음'],
    ['跳过','Skip','スキップ','Пропустить','건너뛰기'],
    ['重播演示','Replay','再生し直す','Повторить','가이드 다시 보기'],
    ['本周','This week','今週','На этой неделе','이번 주'],
    ['账号登录','Sign in','ログイン','Вход','로그인'],
    ['本地用户','Local user','ローカルユーザー','Локальный пользователь','로컬 사용자'],
    ['游客进入（本地使用）','Continue as guest (local)','ゲストとして続ける（端末内）','Продолжить как гость (локально)','게스트로 시작(이 기기에서 사용)'],
    ['邮箱注册 / 登录','Email sign-up / sign-in','メールで登録 / ログイン','Регистрация / вход по почте','이메일로 가입 / 로그인'],
    ['查看','View','見る','Посмотреть','보기'],
    ['关闭轻提醒','Dismiss reminder','通知を閉じる','Закрыть напоминание','가벼운 알림 닫기'],
    ['有任务要处理','Tasks to do','未処理のタスク','Есть задачи','처리할 일이 있어요'],
    ['今天还没有安排，想到什么就说出来','Nothing planned yet. Add a task when you are ready.','今日はまだ予定がありません。思いついたら追加しましょう。','Сегодня пока нет планов. Добавьте задачу, когда будете готовы.','오늘은 아직 일정이 없어요. 생각나는 일이 있으면 말해 주세요.'],
    ['一','Mon','月','Пн','월'],['二','Tue','火','Вт','화'],['三','Wed','水','Ср','수'],
    ['四','Thu','木','Чт','목'],['五','Fri','金','Пт','금'],['六','Sat','土','Сб','토'],['日','Sun','日','Вс','일'],
    ['点一下小步','Tap Xiaobu','小歩をタップ','Нажать на Xiaobu','샤오부 누르기'],
    ['小步的房间','Xiaobu’s room','小歩の部屋','Комната Xiaobu','샤오부의 방'],
    ['小步的房间 · 看书','Xiaobu’s room · Reading','小歩の部屋・読書中','Комната Xiaobu · Чтение','샤오부의 방 · 책 읽는 중'],
    ['小步的房间 · 喝咖啡','Xiaobu’s room · Coffee','小歩の部屋・コーヒータイム','Комната Xiaobu · Кофе','샤오부의 방 · 커피 마시는 중'],
    ['小步的房间 · 睡觉','Xiaobu’s room · Sleeping','小歩の部屋・お昼寝中','Комната Xiaobu · Сон','샤오부의 방 · 자는 중'],
    ['对话记录','Chat history','会話履歴','История чата','대화 기록'],
    ['回到房间','Back to room','部屋に戻る','Вернуться в комнату','방으로 돌아가기'],
    ['跟小步说点什么','Talk to Xiaobu','小歩に話しかける','Поговорить с Xiaobu','샤오부에게 말 걸기'],
    ['小步说话','Xiaobu says','小歩のひとこと','Xiaobu говорит','샤오부의 말'],
    ['小步的心理活动','Xiaobu’s thoughts','小歩の心の声','Мысли Xiaobu','샤오부의 속마음'],
    ['正在打开小步的房间…','Opening Xiaobu’s room…','小歩の部屋を開いています…','Открываем комнату Xiaobu…','샤오부의 방을 여는 중…'],
    ['房间暂时打不开，点「对话记录」可继续聊天。','The room couldn’t open. You can continue in Chat history.','部屋を開けませんでした。「会話履歴」から会話を続けられます。','Комната недоступна. Продолжите общение в истории чата.','방을 열 수 없어요. 「대화 기록」에서 계속 이야기할 수 있어요.'],
    ['第一步','First step','最初の一歩','Первый шаг','첫걸음'],
    ['走完 1 件','Complete 1 task','1件完了','Выполнить 1 задачу','할 일 1건 완료'],
    ['走十步','Ten steps','十歩','Десять шагов','열 걸음'],
    ['累计 10 件','Complete 10 tasks','合計10件完了','Выполнить 10 задач','누적 10건 완료'],
    ['连走 3 天','Three days in a row','3日連続','Три дня подряд','3일 연속'],
    ['早起的人','Early bird','早起きさん','Ранняя пташка','아침형 펭귄'],
    ['早上完成 5 件','Complete 5 tasks in the morning','朝に5件完了','Выполнить 5 задач утром','아침에 5건 완료'],
    ['错过','Missed','未達成','Пропущено','놓침'],
    ['当天全部完成','All tasks completed that day','その日の予定をすべて完了','Все задачи за день выполнены','이날 할 일 모두 완료'],
    ['这一天还没有安排','Nothing scheduled for this day','この日の予定はありません','На этот день ничего не запланировано','이날은 아직 일정이 없어요'],
    ['全部推迟到今天 20:00','Snooze all until 20:00 today','すべて今日の20:00まで延期','Отложить всё до 20:00 сегодня','모두 오늘 20:00까지 미루기'],
    ['今天没有要走的步了','No more tasks today','今日はもう予定がありません','На сегодня дел больше нет','오늘 남은 할 일이 없어요'],
    ['想到什么，就说出来','Say whatever comes to mind','思いついたことを話してみよう','Скажите, что приходит в голову','생각나는 일이 있으면 말해 주세요'],
    ['要不要加一件','Want to add a task?','予定を追加しますか？','Добавить задачу?','할 일을 하나 추가해 볼까요?'],
    ['↓ 点下方 ＋ 或输入栏记下第一件','↓ Tap ＋ or use the input to add your first task','↓ 下の＋か入力欄から最初の予定を追加','↓ Нажмите ＋ или воспользуйтесь полем ввода','↓ 아래의 ＋ 또는 입력란에서 첫 할 일을 추가하세요'],
    ['记下第一件','Add your first task','最初の予定を追加','Добавить первую задачу','첫 할 일 추가하기'],
    ['今天还没走','Not checked in today','今日は未記録','Сегодня ещё нет отметки','오늘은 아직 기록하지 않았어요'],
    ['取消打卡','Undo check-in','記録を取り消す','Отменить отметку','기록 취소'],
    ['打卡','Check in','記録する','Отметить','기록하기'],
    ['今天打卡','Check in for today','今日の分を記録','Отметить сегодня','오늘 기록하기'],
    ['点一下改名','Tap to rename','タップして名前を変更','Нажмите, чтобы переименовать','눌러서 이름 바꾸기'],
    ['删除习惯','Delete habit','習慣を削除','Удалить привычку','습관 삭제'],
    ['加上','Add','追加','Добавить','추가'],
    ['格子是本周一到周日。当天点一下就打卡；过了那天没打会变红并锁定，不能补。连续 3 / 7 / 21 / 30 天会有徽章。','The boxes run from Monday to Sunday. Tap today’s box to check in. Missed days turn red and can’t be changed. Earn badges for 3, 7, 21, or 30 days in a row.','マスは月曜から日曜までです。当日のマスをタップして記録します。未記録のまま過ぎた日は赤くなり、後から記録できません。3・7・21・30日続けるとバッジがもらえます。','Клетки идут с понедельника по воскресенье. Нажмите на клетку текущего дня, чтобы отметиться. Пропущенные дни краснеют и блокируются. За серии в 3, 7, 21 и 30 дней дают значки.','월요일부터 일요일까지 표시돼요. 오늘 칸을 누르면 기록돼요. 놓친 날은 빨간색으로 바뀌고 나중에 기록할 수 없어요. 3일, 7일, 21일, 30일 연속으로 기록하면 배지를 받아요.'],
    ['今天没有要提醒的','No reminders today','今日の通知はありません','На сегодня напоминаний нет','오늘은 알림이 없어요'],
    ['这天没有要提醒的','No reminders for this day','この日の通知はありません','На этот день напоминаний нет','이날은 알림이 없어요'],
    ['可以安心做点别的','You’re free to do something else','安心してほかのことに取りかかれます','Можно спокойно заняться другими делами','마음 놓고 다른 일을 해도 좋아요'],
    ['轻提醒显示在顶部，普通提醒居中弹出，重要提醒突出显示并更频繁地补提醒。','Gentle reminders appear at the top. Standard reminders pop up in the center. Important reminders stand out and repeat more often.','軽い通知は上部に、通常の通知は中央に表示されます。重要な通知は強調され、繰り返し通知の間隔も短くなります。','Мягкие напоминания появляются сверху, обычные — в центре. Важные напоминания выделяются и повторяются чаще.','가벼운 알림은 상단에, 일반 알림은 화면 가운데에 표시돼요. 중요한 알림은 눈에 띄게 표시되고 더 자주 반복돼요.'],
    ['每天一小步，才有资格谈远方','Small steps take you far','毎日の小さな一歩が大きな前進に','Маленькие шаги ведут далеко','매일의 작은 걸음이 쌓여 멀리 갈 수 있어요'],
    ['先挑一个开始，连续几天就能看见格子被填满','Choose a habit and watch the boxes fill up','まずは一つ選び、記録でマスを埋めてみよう','Выберите привычку и заполняйте клетки день за днём','하나를 골라 며칠 기록하면 칸이 채워져요'],
    ['件','tasks','件','задач','건'],
    ['天','days','日','дн.','일'],
    ['共','Total','合計','Всего','총'],
    ['别处','Other days','ほかの日','В другие дни','다른 날'],
    ['件重要已提前显示','important tasks shown early','件の重要な予定を先に表示','важных задач показано заранее','건의 중요한 할 일을 미리 표시'],
    ['小步设置','Xiaobu settings','小歩の設定','Настройки Xiaobu','샤오부 설정'],
    ['设置','Settings','設定','Настройки','설정'],
    ['关闭小步','Close Xiaobu','小歩を閉じる','Закрыть Xiaobu','샤오부 닫기'],
    ['小步助手','Xiaobu assistant','小歩アシスタント','Помощник Xiaobu','샤오부 도우미'],
    ['语音','Voice input','音声入力','Голосовой ввод','음성 입력'],
    ['发送','Send','送信','Отправить','보내기'],
    ['开启后，小步会把需要模型处理的对话和相关待办发送给 DeepSeek。关闭时仍可离线记事。','When enabled, Xiaobu sends chats that require AI and their related tasks to DeepSeek. You can still save reminders offline with AI off.','オンにすると、AIで処理する会話と関連するタスクをDeepSeekに送信します。オフでもオフラインで予定を記録できます。','При включении Xiaobu отправляет в DeepSeek сообщения, требующие обработки ИИ, и связанные с ними задачи. С выключенным ИИ напоминания можно записывать офлайн.','켜면 AI 처리가 필요한 대화와 관련 할 일을 DeepSeek로 보내요. 꺼도 오프라인으로 할 일을 기록할 수 있어요.'],
    ['默认用本地规则理解你的话，离线也能用。填了大模型 Key 后，先问模型、再执行同样的动作。','Xiaobu uses on-device rules by default and works offline. With an API key, it consults the model before carrying out the same actions.','通常は端末内のルールで処理するため、オフラインでも使えます。APIキーを入力すると、同じ操作を実行する前にモデルに問い合わせます。','По умолчанию Xiaobu использует локальные правила и работает офлайн. С ключом API он сначала обращается к модели, а затем выполняет действие.','기본적으로 기기 내 규칙으로 처리하므로 오프라인에서도 쓸 수 있어요. API 키를 입력하면 모델에 먼저 물어본 뒤 같은 작업을 실행해요.'],
    ['AI 增强','AI features','AI機能','Функции ИИ','AI 기능'],
    ['测试连接','Connection test','接続テスト','Проверка подключения','연결 테스트'],
    ['还没测过','Not tested yet','未テスト','Ещё не проверено','아직 테스트하지 않았어요'],
    ['测一下','Run test','テストする','Проверить','테스트하기'],
    ['小步记得的事','What Xiaobu remembers','小歩が覚えていること','Что помнит Xiaobu','샤오부가 기억하는 것'],
    ['还没记下什么。聊两句，我会记住你提过的事。','Nothing yet. Chat with me and I’ll remember what you tell me.','まだ何も覚えていないよ。話してくれたことを覚えておくね。','Пока ничего. Давай поговорим, и я запомню то, о чём ты расскажешь.','아직 기억해 둔 게 없어. 이야기해 주면 내가 기억해 둘게.'],
    ['称呼','Name','呼び名','Имя','호칭'],
    ['全忘掉','Forget all','すべて忘れる','Забыть всё','모두 잊기'],
    ['已经忘了。','I’ve forgotten it all.','すべて忘れたよ。','Я всё забыл.','다 잊었어.'],
    ['清空对话','Clear conversation','会話を消去','Очистить переписку','대화 지우기'],
    ['不影响你的待办','Your tasks stay as they are','タスクはそのまま残ります','Ваши задачи сохранятся','할 일은 그대로 남아요'],
    ['清空','Clear','消去','Очистить','지우기'],
    ['OpenAI 兼容接口','OpenAI-compatible API','OpenAI互換API','OpenAI-совместимый API','OpenAI 호환 API'],
    ['模型预设','Model presets','モデルのプリセット','Предустановки моделей','모델 프리셋'],
    ['通义','Qwen','Qwen','Qwen','Qwen'],
    ['接口地址','API URL','API URL','Адрес API','API 주소'],
    ['模型','Model','モデル','Модель','모델'],
    ['Key 只存在这台设备的 localStorage，不会上传到别处。DeepSeek / Kimi / 通义 都支持浏览器直连。','The key is stored in this device’s localStorage. DeepSeek, Kimi and Qwen support direct connections from the browser.','キーはこの端末のlocalStorageに保存されます。DeepSeek、Kimi、Qwenはブラウザーから直接接続できます。','Ключ хранится в localStorage на этом устройстве. Браузер может подключаться к DeepSeek, Kimi и Qwen напрямую.','키는 이 기기의 localStorage에 저장돼요. DeepSeek, Kimi, Qwen은 브라우저에서 직접 연결할 수 있어요.'],
    ['想换模型点上面的胶囊；同一家的其它模型名也可以直接手打。','Select a model above or type another model name from the same provider.','上のボタンでモデルを選択するか、同じ提供元の別のモデル名を入力できます。','Выберите модель кнопкой выше или введите имя другой модели от того же поставщика.','위의 버튼에서 모델을 선택하거나 같은 제공업체의 다른 모델 이름을 입력할 수 있어요.'],
    ['推理型（reasoner / r1）会慢 3~8 秒、也贵几倍，日常记事用 chat 就够。','Reasoning models such as reasoner and r1 can take 3–8 seconds longer and cost more. A chat model is enough for everyday reminders.','推論モデル（reasoner、r1）は3〜8秒ほど遅く、費用も高くなります。日常の予定の記録にはチャットモデルで十分です。','Модели с рассуждением, например reasoner и r1, могут отвечать на 3–8 секунд дольше и стоить дороже. Для обычных напоминаний достаточно чат-модели.','추론 모델(reasoner, r1)은 3~8초 더 걸리고 비용도 더 높아요. 일상적인 알림에는 채팅 모델이면 충분해요.'],
    ['连不上？看这里','Troubleshooting','接続できないとき','Устранение неполадок','연결 문제 해결'],
    ['Key 无效 / 401','Invalid key / 401','キーが無効 / 401','Недействительный ключ / 401','잘못된 키 / 401'],
    ['：复制时带了空格或换行，重新复制一遍',': Copy the key again without spaces or line breaks.','：余分な空白や改行を含めずにキーをコピーし直してください。',': Скопируйте ключ заново, без пробелов и переносов строки.','：공백이나 줄바꿈 없이 키를 다시 복사하세요.'],
    ['：模型名或接口地址不对，点上面的预设胶囊重选一次',': Check the model name or API URL. Try selecting a preset again.','：モデル名やAPI URLを確認し、上のプリセットを選び直してください。',': Проверьте имя модели и адрес API. Выберите предустановку ещё раз.','：모델 이름과 API 주소를 확인하고 위에서 프리셋을 다시 선택하세요.'],
    ['：额度用完或被限流，换个平台或明天再试',': You’ve hit a quota or rate limit. Try another provider or try again tomorrow.','：利用上限またはレート制限に達しました。別の提供元を使うか、明日もう一度試してください。',': Достигнут лимит. Попробуйте другого поставщика или повторите попытку завтра.','：사용 한도나 요청 제한에 도달했어요. 다른 제공업체를 선택하거나 내일 다시 시도하세요.'],
    ['连不上 / 跨域 / 超时','Connection / cross-origin / timeout','接続・クロスオリジン・タイムアウト','Подключение / CORS / тайм-аут','연결 / 교차 출처 / 시간 초과'],
    ['：换网络（校园网、公司网常拦），或开热点试试',': Try another network or a hotspot. School and work networks may block access.','：別のネットワークやテザリングを試してください。学校や職場の回線では制限されることがあります。',': Попробуйте другую сеть или точку доступа. Сети учебных заведений и компаний могут блокировать соединение.','：다른 네트워크나 핫스폿을 사용해 보세요. 학교나 회사 네트워크에서 차단할 수 있어요.'],
    ['返回为空','Empty response','空の応答','Пустой ответ','빈 응답'],
    ['：推理模型（reasoner）把 token 花在思考上，会自动重试一次',': The reasoning model may use its tokens on reasoning. Xiaobu retries once automatically.','：推論モデルが推論にトークンを使い切る場合があります。自動でもう一度試します。',': Модель могла потратить токены на рассуждение. Xiaobu автоматически повторит запрос один раз.','：추론에 토큰을 다 사용했을 수 있어요. 자동으로 한 번 다시 시도해요.'],
    ['一直转圈','Still loading','読み込みが終わらない','Долгая загрузка','계속 로딩 중'],
    ['：12 秒自动超时，会回落到本地规则，不影响记事',': After 12 seconds, Xiaobu switches to local handling so you can still save reminders.','：12秒でタイムアウトし、端末内の処理に切り替わります。予定は引き続き記録できます。',': Через 12 секунд Xiaobu переключится на локальную обработку. Напоминания можно будет записывать как обычно.','：12초가 지나면 기기 내 처리로 전환돼요. 알림은 계속 기록할 수 있어요.'],
    ['对话·便宜','Chat · Lower cost','チャット・低コスト','Чат · Экономичный','채팅 · 저렴함'],
    ['推理·更强','Reasoning · More capable','推論・高性能','Рассуждение · Мощнее','추론 · 고성능'],
    ['8k·够用','8k · Everyday','8k・普段使い','8k · Повседневный','8k · 일상용'],
    ['128k·长文','128k · Long text','128k・長文','128k · Длинные тексты','128k · 긴 글'],
    ['最快·最省','Fastest · Lowest cost','最速・最安','Самый быстрый · Самый экономичный','가장 빠르고 저렴함'],
    ['快','Fast','高速','Быстрый','빠름'],
    ['均衡','Balanced','バランス','Сбалансированный','균형'],
    ['最强','Most capable','高性能','Самый мощный','최고 성능'],
    ['测试中…','Testing…','テスト中…','Проверка…','테스트 중…'],
    ['连上了','Connected','接続できました','Подключено','연결됐어요'],
    ['推理模型首字较慢','Reasoning models take longer to start','推論モデルは応答の開始が遅めです','Модель с рассуждением дольше начинает ответ','추론 모델은 응답을 시작하기까지 시간이 더 걸려요'],
    ['只回了思考内容，也能用','Response contained reasoning only','推論内容のみ返されました','Получен только текст рассуждения','추론 내용만 응답했어요'],
    ['测试失败','Test failed','テストに失敗しました','Проверка не удалась','테스트 실패'],
    ['Key 无效或没权限','Invalid key or insufficient permissions','キーが無効か、権限がありません','Недействительный ключ или недостаточно прав','키가 잘못됐거나 권한이 없어요'],
    ['模型名或地址不对','Invalid model name or address','モデル名かアドレスが正しくありません','Неверное имя модели или адрес','모델 이름 또는 주소가 잘못됐어요'],
    ['额度用完或限流','Quota exceeded or rate limited','利用上限またはレート制限に達しました','Превышена квота или частота запросов','사용 한도 또는 요청 제한에 도달했어요'],
    ['返回里没有内容','Empty response','応答が空でした','Получен пустой ответ','응답 내용이 비어 있어요'],
    ['连接超时','Connection timed out','接続がタイムアウトしました','Время ожидания подключения истекло','연결 시간이 초과됐어요'],
    ['连不上（网络或接口不允许跨域）','Could not connect. Check the network or API cross-origin permissions.','接続できません。ネットワークかAPIのクロスオリジン設定を確認してください。','Не удалось подключиться. Проверьте сеть или настройки доступа между источниками.','연결할 수 없어요. 네트워크 또는 API의 교차 출처 설정을 확인해 주세요.'],
    ['先填 API Key','Enter your API key first','先にAPIキーを入力してください','Сначала введите ключ API','먼저 API 키를 입력하세요'],
    ['接口地址要以 https:// 开头','Start the API URL with https://','API URLはhttps://で始めてください','Адрес API должен начинаться с https://','API 주소는 https://로 시작해야 해요'],
    ['还差一个 Key，填完点「测一下」','Enter your API key, then run the test.','APIキーを入力してテストしてください。','Введите ключ API и запустите проверку.','API 키를 입력한 다음 테스트하세요.'],
    ['自己填地址和模型名','Enter the API URL and model name','API URLとモデル名を入力してください','Введите адрес API и имя модели','API 주소와 모델 이름을 입력하세요'],
    ['已选模型','Selected model','選択中のモデル','Выбранная модель','선택한 모델'],
    ['记得点「测一下」','Run the connection test','接続テストを実行してください','Запустите проверку подключения','연결 테스트를 실행하세요'],
  ];

  const koreanOnly = {
    '换个动作':'다른 동작 보기', '查看提醒':'알림 보기', '语音输入':'음성 입력',
    '常用入口':'바로 가기', '新习惯名称':'새 습관 이름', '想坚持什么？比如 喝水':'어떤 습관을 들이고 싶나요? 예: 물 마시기',
    '暂无任务':'아직 할 일이 없어요', '今天清空了':'오늘 할 일을 모두 마쳤어요',
    '今天清空了 · 别的日子还有':'오늘 할 일을 마쳤어요 · 다른 날에 남은 할 일',
    '数据保存在这台设备':'데이터는 이 기기에 저장돼요', '已登录':'로그인됨',
    '创建账号':'계정 만들기', '登录小步':'샤오부에 로그인', '用邮箱注册，完成邮箱验证后就能登录。':'이메일로 가입하고 인증을 완료하면 로그인할 수 있어요.',
    '使用已验证的邮箱和密码登录。':'인증한 이메일과 비밀번호로 로그인하세요.', '已有账号？':'이미 계정이 있나요?', '还没有账号？':'아직 계정이 없나요?',
    '忘记密码？':'비밀번호를 잊으셨나요?', '先体验小步':'샤오부 먼저 사용해 보기', '验证邮箱':'이메일 인증',
    '请查收验证邮件。点击邮件里的链接后，即可用这个邮箱登录小步。':'인증 메일을 확인하세요. 메일의 링크를 누르면 이 이메일로 샤오부에 로그인할 수 있어요.',
    '返回登录':'로그인으로 돌아가기', '修改邮箱':'이메일 변경', '例如 name@example.com':'예: name@example.com', '至少 6 位':'6자 이상',
    '显示':'보기', '隐藏':'숨기기', '显示密码':'비밀번호 보기', '隐藏密码':'비밀번호 숨기기',
    '正在连接账号服务…':'계정 서비스에 연결 중…', '正在注册…':'가입 중…', '正在登录…':'로그인 중…',
    '注册暂未完成，请稍后再试。':'가입을 완료하지 못했어요. 잠시 후 다시 시도해 주세요.',
    '登录失败，请检查邮箱和密码。':'로그인하지 못했어요. 이메일과 비밀번호를 확인해 주세요.',
    '邮箱尚未验证，请先点击邮件里的验证链接。':'아직 인증되지 않은 이메일이에요. 메일의 인증 링크를 먼저 눌러 주세요.',
    '正在发送重置邮件…':'재설정 메일을 보내는 중…', '请查收密码重置邮件，点击链接后设置新密码。':'비밀번호 재설정 메일을 확인하고 링크를 눌러 새 비밀번호를 설정해 주세요.',
    '咕咕嘎嘎，':'꾸꾸꽥꽥, ', '说出来，我替你记住。':'말해 봐, 내가 기억해 줄게.',
    '小步开场对话':'샤오부의 첫인사', '观看':'보기', '轻触屏幕继续':'화면을 눌러 계속하기',
  };

  const dictionary = new Map(rows.map(row => [row[0], row]));
  const stockHabitNames = {
    '喝水':['Drink water','水を飲む','Пить воду','물 마시기'],
    '走 2000 步':['Walk 2,000 steps','2,000歩歩く','Пройти 2 000 шагов','2,000걸음 걷기'],
    '读 10 分钟':['Read for 10 minutes','10分読書する','Читать 10 минут','10분 동안 책 읽기'],
    '拉伸一下':['Stretch','ストレッチする','Потянуться','스트레칭하기'],
  };
  const stockHabitSelector = '.habit-name,.habit-card .title,.habit-sug-btn';
  const countLabels = [
    [/^(\d+) 步动态演示，随时可以重看$/, '{1}-step walkthrough you can replay.', '{1}ステップのガイドをいつでも見直せます。', 'Можно повторить обучающий показ ({1} шагов).', '{1}단계 가이드를 언제든 다시 볼 수 있어요.'],
    [/^完成（本月 (\d+) 天）$/, 'Done ({1} d this month)', '完了（今月{1}日）', 'Выполнено ({1} дн. в этом месяце)', '완료 (이번 달 {1}일)'],
    [/^连续 (\d+) 天$/, '{1}-day streak', '{1}日連続', '{1} дн. подряд', '{1}일 연속'],
    [/^最长 (\d+) 天$/, 'Best: {1} d', '最長{1}日', 'Рекорд: {1} дн.', '최장 {1}일'],
    [/^本周 (\d+\/\d+)$/, 'This week {1}', '今週 {1}', 'На неделе {1}', '이번 주 {1}'],
    [/^(\d+\s*\/\s*\d+) 都走完了$/, '{1} · All done', '{1}・すべて完了', '{1} · Всё готово', '{1} 모두 완료'],
    [/^(\d+) 件未完成 · 共 (\d+) 件$/, 'Open: {1} · Total: {2}', '未完了{1}件・全{2}件', 'Открыто: {1} · Всего: {2}', '미완료 {1}건 · 총 {2}건'],
    [/^这天的 (\d+) 件事都完成了$/, 'All tasks completed ({1})', 'この日の{1}件をすべて完了', 'Все задачи за день выполнены ({1})', '이날 할 일 {1}건 모두 완료'],
    [/^(\d{1,2})月(\d{1,2})日要提醒的$/, 'Reminders for {1}/{2}', '{1}月{2}日の通知', 'Напоминания на {2}.{1}', '{1}월 {2}일 알림'],
    [/^(\d+) 个习惯待打卡$/, 'Habit check-ins due: {1}', '未記録の習慣{1}件', 'Привычек к отметке: {1}', '기록할 습관 {1}개'],
    [/^(\d+) (?:件|条)$/, '{1}', '{1}件', '{1}', '{1}건'],
  ];
  const picker = document.getElementById('interfaceLanguage');
  const saved = new WeakMap();
  const attrs = ['aria-label', 'placeholder', 'title'];
  const content = 'script,style,svg,[data-locale-ignore],[contenteditable],.title,.tt,.note-line,.sub-txt,.sub-edit-txt,.habit-name,.cal-task-name,.hub-name,.hub-task-title,.hub-task .hub-row strong,.hub-person strong,#hubGroupPicker option,#hubTaskRecipient option,#hubName,.xb-bb,#lightReminderTitle,#modalTitle,#voiceText';
  let language = 'zh-CN';
  try {
    const choice = localStorage.getItem(key);
    if (languages.includes(choice)) language = choice;
  } catch {}

  function countLabel(text, index) {
    for (const [pattern, ...translations] of countLabels) {
      const match = text.match(pattern);
      if (match) return translations[index - 1].replace(/\{(\d+)\}/g, (_, number) => match[number]);
    }
  }

  function translate(text, element, slot) {
    const index = languages.indexOf(language);
    if (!index) return text;
    if (slot === 'text' && element.matches(stockHabitSelector)) {
      const source = text.replace(/^走\s*2000\s*步$/, '走 2000 步');
      return Object.hasOwn(stockHabitNames, source) ? stockHabitNames[source][index - 1] : text;
    }
    const exact = dictionary.get(text);
    if (exact) return exact[index];
    if (language === 'ko' && Object.hasOwn(koreanOnly, text)) return koreanOnly[text];
    if (language === 'ko' && element.id === 'accAvatar' && text === '游') return '게';
    if (element.id === 'xbAiState') {
      const label = value => dictionary.get(value)?.[index] ?? value;
      const success = text.match(/^连上了 · (.*)（(\d+)ms(?: · (推理模型首字较慢))?）(?: · (只回了思考内容，也能用))?$/u);
      if (success) {
        const [, model, elapsed, reasoning, reasoningOnly] = success;
        return [label('连上了'), model, elapsed+' ms', reasoning && label(reasoning), reasoningOnly && label(reasoningOnly)].filter(Boolean).join(' · ');
      }
      if (text.startsWith('失败：')) {
        const detail = text.slice('失败：'.length);
        const code = detail.match(/^(.*)（(\d{3})）$/u);
        return label('测试失败') + ' · ' + (code ? `${label(code[1])} (${code[2]})` : label(detail));
      }
      const model = text.match(/^(已填入|已选) (.*)，(?:接着填 Key|记得点「测一下」)$/u);
      if (model) return `${label('已选模型')} ${model[2]} · ${label(model[1] === '已填入' ? '先填 API Key' : '记得点「测一下」')}`;
    }
    if (element.id === 'summaryTxt' && /[，·]/u.test(text)) {
      return text.split(/([，·])/u).map(part => {
        if (part === '，') return index === 2 ? '、' : ', ';
        const fragment = part.trim();
        const translated = dictionary.get(fragment)?.[index] ?? countLabel(fragment, index);
        return translated === undefined ? part : part.replace(fragment, () => translated);
      }).join('');
    }
    const count = countLabel(text, index);
    if (count !== undefined) return count;
    const relative = text.match(/^(今天|明天|后天)(\s+\d{1,2}:\d{2})$/);
    if (relative) return dictionary.get(relative[1])[index] + relative[2];
    if (element.closest('.task-meta-time')) {
      const timing = text.match(/^(已过 · )?(?:(今天|明天|后天)|(?:(\d{4})年)?(\d{1,2})月(\d{1,2})日) (\d{1,2}:\d{2})$/u);
      if (timing) {
        const [, overdue, relativeDay, year, month, date, time] = timing;
        const dateLabel = relativeDay ? dictionary.get(relativeDay)[index] : new Intl.DateTimeFormat(language, {
          year: year ? 'numeric' : undefined, month:'short', day:'numeric'
        }).format(new Date(Number(year || new Date().getFullYear()), Number(month)-1, Number(date)));
        return (overdue ? dictionary.get('已过')[index] + ' · ' : '') + dateLabel + ' ' + time;
      }
    }
    if (element.id === 'sumTitle') {
      const overdue = text.match(/^有 (\d+) 件已经过时间了$/);
      if (overdue) {
        const count = Number(overdue[1]);
        return [text, count + (count === 1 ? ' task is overdue' : ' tasks are overdue'),
          '期限を過ぎた予定が' + count + '件あります', 'Просрочено задач: ' + count, '기한이 지난 할 일 ' + count + '건'][index];
      }
    }
    if (element.id === 'modalLv') {
      const repeat = text.match(/^(普通提醒|重要 · 请优先处理) · 第 (\d+) 次$/);
      if (repeat) return dictionary.get(repeat[1])[index] + ' · ' +
        ['','Reminder ' + repeat[2],repeat[2] + '回目','Напоминание №' + repeat[2],repeat[2] + '번째 알림'][index];
    }
    const ongoing = text.match(/^(\d+) 件还在路上，先挑一件走一步$/);
    if (ongoing && element.id === 'v2Sub') {
      const n = ongoing[1];
      return [text, n+' open. Pick one to start.', '残り'+n+'件。まずは一つから。', 'Осталось '+n+'. Начните с одной.', n+'건이 남았어요. 하나부터 시작해 보세요.'][index];
    }
    if (element.classList.contains('family-source') && text.startsWith('家庭组 · ')) {
      return dictionary.get('家庭组')[index] + ' · ' + text.slice('家庭组 · '.length);
    }
    const duration = element.classList.contains('cd') && text.match(/^(· )?(\d+) (?:(分钟后)|(小时)(?: (\d+) 分|后)|(天后))$/);
    if (duration) {
      const units = duration[3] ? ['min','分','мин','분'] : duration[4] ? ['h','時間','ч','시간'] : ['d','日','дн.','일'];
      const mins = duration[5] ? ' '+duration[5]+' '+['min','分','мин','분'][index-1] : '';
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
    if (element.id === 'v2Date' || element.id === 'calDayTitle') {
      const day = text.match(/^(\d{1,2})月(\d{1,2})日\s*·\s*星期[日一二三四五六]$/);
      if (day) {
        const date = element.dataset.date ? new Date(element.dataset.date + 'T12:00:00') : new Date(new Date().getFullYear(), Number(day[1])-1, Number(day[2]));
        return new Intl.DateTimeFormat(language, {month:'short',day:'numeric',weekday:element.id === 'calDayTitle' ? 'long' : 'short'}).format(date);
      }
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
    const translated = translate(value, element, slot);
    const applied = translated === value ? source : source.replace(value, () => translated);
    slots[slot] = {source, applied};
    if (current !== applied) write(applied);
  }

  function localizeText(node) {
    const element = node.parentElement;
    if (!element || !node.data.trim()) return;
    if (element.closest(content) && !element.closest('.xb-card-b button') && !element.matches(stockHabitSelector)) return;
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
