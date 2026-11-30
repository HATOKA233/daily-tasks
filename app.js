(function () {
  'use strict';


  /* ================= 界面语言 =================
     两档：zh 简体中文（今日任务清单语感）/ ja 日本語（咖啡店原味）。
     只换界面文案，任务数据、打卡记录、图标、签名一律不动。 */
  var LANG_KEY = 'dailytasks_lang';
  /* BASE：全量文案模板，只作缺项兜底，不暴露给用户 */
  var BASE = {
      appTitle:'每日任务 · リコリス日課', brandName:'リコリス日課',
      brandKana:'Lycoris Diary ☕ 今日の任務', documentLang:'zh-CN',
      orbLabel:'今日进度', missionKana:'一歩ずつでいいよ ☕',
      sectionTitle:'今日任务', count:function(o){return o.n+' 项';}, missionNo:'No.',
      ptEmpty:'まだ任務がないね ✿', ptZero:'さあ、一件目から ✿',
      ptHalf:'水面が上がってきた ✿', ptMore:'いい調子、そのまま ✿', ptFull:'ALL CLEAR ✿',
      progressSub:function(o){return '本日の任務 '+o.done+' / '+o.all+' 件';},
      streak:function(o){return '✿ 連続 '+o.n+' 日';},
      repeatDaily:'毎日くり返す', repeatOnce:'一度きり', moreAria:'更多操作',
      emptyTitle:'おかえりなさい', emptySub:'今日の任務はまだ届いてないよ。＋ で追加してね',
      tankTitle:'积累值', tankTitleEm:'リコリス・ゲージ', tankNote:'晃一晃手机，水会跟着跑',
      statStreak:'連続出勤', statRate:'直近 7 日の達成率', statUnit:'天',
      tankHintEmpty:'項の累計 · ひとつ勾いて、水が湧くよ',
      tankHint:'項の累計 · 積み重ねるほど、静かに満ちていく',
      weekTitle:'近 7 天', weekTitleEm:'ウィークリー', weekNote:'每天勾掉的任务数',
      labelToday:'今日', weekShort:['周日','周一','周二','周三','周四','周五','周六'], dateSuffix:' · LycoReco',
      recentTitle:'最近完成', recentTitleEm:'足あと', recentNote:'ちゃんと残るよ',
      recentEmpty:'まだ足あとはないよ。ひとつ勾いてみて ☕',
      footnote:'☕ データはこの端末だけに残ります。',
      tabToday:'今日', tabTodayKana:'きょう', tabStats:'记录', tabStatsKana:'きろく',
      sheetTitleNew:'新建任务', sheetTitleEdit:'编辑任务',
      fieldLabel:'要做什么', inputPlaceholder:'例如：读 20 页书',
      switchTitle:'每天重复', switchSub:'每天自动出现在今日清单',
      btnCancel:'取消', btnAdd:'添加任务', btnSave:'保存修改',
      settingsTitle:'设置', settingsTitleEm:'せってい',
      modeTitle:'リコリス・モード',
      modeDesc:'珈琲と紅い花と、今日の任務。すべて端末の中だけ。',
      motionTitle:'重力センサー',
      motionHint:'端末を傾けると、水面がそっちへ流れるよ',
      motionOn:'已开启 · 晃手机或用手指划水面',
      motionOnFallback:'已开启 · 用加速度计感受倾斜，晃手机试试',
      motionDenied:'未授权；用手指划水面也能搅出水波',
      exportTitle:'导出数据', exportSub:'JSON でお持ち帰り',
      importTitle:'导入数据', importSub:'バックアップから復元',
      clearTitle:'清空全部数据', clearSub:'任务与打卡记录都会消失',
      settingsClose:'关闭', clearStampSub:'任務完了 ✿ おつかれさま',
      langTitle:'界面语言', langHint:'简体中文 / 日本語 · 切换后立刻生效，任务数据不变',
      langMix:'混排', langZh:'简体中文', langJa:'日本語',
      langChangedMix:'已切换为混排 ✓', langChangedZh:'已切换为中文 ✓', langChangedJa:'日本語に切り替えたよ ✓',
      greetDawn:['おはよう、珈琲淹れてこ ☕','朝だよ、まず一件だけ ✿'],
      greetDay:['今日も一日、よろしくね','ゆっくりでいい、でも一歩ずつ'],
      greetDusk:['夕暮れ、あと少しだけ ☕','おかえり、今日もよくやったよ'],
      greetNight:['夜だよ、無理しないで 🌙','もう十分。あとは明日の自分へ'],
      quotes:['小さな一歩も、ちゃんと記録に残るよ。','急がなくていい。でも、止まらないで。',
        '今日の自分に、あとでお礼を言おう。','珈琲が冷めないうちに、ひとつ片付けよう。',
        '紅い花は、静かに積み重ねるもの。','できた日も、できなかった日も、ここに残る。',
        '誰かの「おかえり」が、今日のごほうび。'],
      toastDone:function(o){return o.n+' 件目をクリア ✓';},
      toastDoneAll:'ALL CLEAR ✿ おつかれさま', toastUndo:'取り消したよ、またね',
      toastDel:'任務をひとつ削除したよ', toastAdd:'任務を追加したよ、さあ勾いて ✿',
      toastSave:'保存したよ ✓', toastExport:'バックアップを持ち出したよ ☕',
      toastImport:function(o){return o.n+' 件の任務、おかえりなさい ✿';},
      toastClear:'まっさらにしたよ', toastNoTitle:'先写点什么吧',
      toastStorage:'存储空间不足，数据可能未保存', toastFileBad:'文件格式不对，导入失败',
      confirmClear:'确定清空全部任务和打卡记录吗？此操作无法撤销。',
      backupName:'每日任务备份',
      itemMenuTitle:'任务操作', itemEdit:'编辑任务', itemEditSub:'改标题或重复方式',
      itemDel:'删除任务', itemDelSub:'打卡记录也会一起移除', itemCancel:'取消',
      sfxTitle:'タップ音', sfxHint:'チェックやボタンで鳴るよ。下の音をタップで試聴＆設定',
      sfxClearTitle:'全部クリアのとき',
      sfxNames:['水滴の音','紙を叩く','HUD ピッ','ガラスの風鈴','判子コッ'],
      sfxDurs:['220','110','140','500','200'],
      sfxClear_follow:'メインと同じ', sfxClear_off:'鳴らさない',
      sfxClear_04:'ガラスの風鈴', sfxClear_05:'判子コッ',
      seed:['珈琲を淹れる ☕','读 20 页书','列出今天最重要的 3 件事','誰かに「おかえり」を言う']
  };
  var LANGS = {
    zh: {
      appTitle:'每日任务', brandName:'每日任务', brandKana:'今日任务清单 · 逐项完成', documentLang:'zh-CN',
      orbLabel:'今日进度', missionKana:'勾选后自动计入进度',
      sectionTitle:'今日任务', count:function(o){return o.n+' 项待办';}, missionNo:'No.',
      ptEmpty:'暂无待办', ptZero:'待办 · 未开始', ptHalf:'进行中',
      ptMore:'已完成过半', ptFull:'今日清单已清空',
      progressSub:function(o){return '今日完成 '+o.done+' / '+o.all+' 项';},
      streak:function(o){return '连续完成 '+o.n+' 天';},
      repeatDaily:'每天重复', repeatOnce:'单次任务', moreAria:'更多操作',
      emptyTitle:'清单为空', emptySub:'点「＋」添加今日待办',
      tankTitle:'积累值', tankTitleEm:'累计完成', tankNote:'晃一晃手机，水会跟着跑',
      statStreak:'连续打卡', statRate:'近 7 天完成率', statUnit:'天',
      tankHintEmpty:'项累计完成 · 勾选后开始积累',
      tankHint:'项累计完成 · 勾选越多，液面越高',
      weekTitle:'近 7 天', weekTitleEm:'完成趋势', weekNote:'每天勾掉的任务数',
      labelToday:'今天', weekShort:['周日','周一','周二','周三','周四','周五','周六'], dateSuffix:'',
      recentTitle:'最近完成', recentTitleEm:'完成记录', recentNote:'按时间倒序',
      recentEmpty:'暂无完成记录',
      footnote:'数据只存在这台手机上，不会上传。',
      tabToday:'今日', tabTodayKana:'', tabStats:'记录', tabStatsKana:'',
      sheetTitleNew:'添加待办', sheetTitleEdit:'编辑待办',
      fieldLabel:'任务名称', inputPlaceholder:'例如：读 20 页书',
      switchTitle:'每天重复', switchSub:'每天自动出现在今日清单',
      btnCancel:'取消', btnAdd:'加入清单', btnSave:'保存修改',
      settingsTitle:'设置', settingsTitleEm:'偏好',
      modeTitle:'莉可莉丝模式', modeDesc:'今日任务清单 · 液态积累 · 数据仅存本机',
      motionTitle:'开启重力感应', motionHint:'晃手机，水会像真水一样荡',
      motionOn:'已开启 · 晃手机或用手指划水面',
      motionOnFallback:'已开启 · 用加速度计感受倾斜，晃手机试试',
      motionDenied:'未授权；用手指划水面也能搅出水波',
      exportTitle:'导出数据', exportSub:'下载 JSON 备份',
      importTitle:'导入数据', importSub:'从备份恢复',
      clearTitle:'清空全部数据', clearSub:'任务与打卡记录都会消失',
      settingsClose:'关闭', clearStampSub:'今日清单：全部完成',
      langTitle:'界面语言', langHint:'简体中文 / 日本語 · 切换后立刻生效，任务数据不变',
      langMix:'混排', langZh:'简体中文', langJa:'日本語',
      langChangedMix:'已切换为混排 ✓', langChangedZh:'已切换为简体中文 ✓', langChangedJa:'已切换为日语 ✓',
      greetDawn:['今日任务清单','今日任务清单 · 按序完成'],
      greetDay:['今日任务清单','今日任务清单 · 逐项勾选'],
      greetDusk:['今日任务清单','今日任务清单 · 收尾'],
      greetNight:['今日任务清单','今日任务清单 · 明日继续'],
      quotes:['勾一项，少一项。','清单不用长，做完就好。',
        '先做最上面那件。','完成的项目会留进记录。',
        '未完成的，明天接着来。','一次只处理一项。',
        '今日进度以勾选为准。'],
      toastDone:function(o){return '已完成 '+o.n+' 项';},
      toastDoneAll:'今日清单已全部完成 ✓', toastUndo:'已取消勾选',
      toastDel:'已从清单移除', toastAdd:'已添加到清单', toastSave:'已保存',
      toastExport:'备份已导出', toastImport:function(o){return '已恢复 '+o.n+' 条任务';},
      toastClear:'清单已清空', toastNoTitle:'请输入任务名称',
      toastStorage:'存储空间不足，数据可能未保存', toastFileBad:'文件格式不对，导入失败',
      confirmClear:'确定清空全部任务和打卡记录吗？此操作无法撤销。',
      backupName:'每日任务备份',
      itemMenuTitle:'任务操作', itemEdit:'编辑任务', itemEditSub:'改标题或重复方式',
      itemDel:'删除任务', itemDelSub:'打卡记录也会一起移除', itemCancel:'取消',
      sfxTitle:'点击音效', sfxHint:'勾选、按钮、完成全部时播放 · 点下面任一音效即可试听并设为当前',
      sfxClearTitle:'全部完成时',
      sfxNames:['水滴叮','纸质轻叩','HUD 电子嘀','玻璃风铃','印章咔'],
      sfxDurs:['220','110','140','500','200'],
      sfxClear_follow:'跟随主音', sfxClear_off:'静音',
      sfxClear_04:'玻璃风铃', sfxClear_05:'印章咔',
      seed:['早起喝一杯水','读 20 页书','列出今天最重要的 3 件事','给家人打个电话']
    },
    ja: {
      appTitle:'リコリス日課', brandName:'リコリス日課', documentLang:'ja',
      orbLabel:'今日の進捗', sectionTitle:'今日の任務',
      count:function(o){return o.n+' 件';}, moreAria:'その他の操作',
      tankTitle:'積み上げ値', tankNote:'端末を傾けると、水がついてくるよ',
      statUnit:'日', weekTitle:'直近 7 日', weekNote:'毎日片付けた任務の数',
      weekShort:['日','月','火','水','木','金','土'], dateSuffix:'',
      recentTitle:'最近の完了',
      tabToday:'今日', tabTodayKana:'きょう', tabStats:'記録', tabStatsKana:'きろく',
      sheetTitleNew:'新しい任務', sheetTitleEdit:'任務を編集',
      fieldLabel:'やること', inputPlaceholder:'例：本を 20 ページ読む',
      switchTitle:'毎日くり返す', switchSub:'毎日、今日のリストに出るよ',
      btnCancel:'キャンセル', btnAdd:'追加する', btnSave:'保存する',
      settingsTitle:'設定', settingsTitleEm:'せってい',
      motionTitle:'重力センサー', motionHint:'端末を傾けると、水面がそっちへ流れるよ',
      motionOn:'オン · 端末を傾けるか、指で水面をなぞってね',
      motionOnFallback:'オン · 加速度計で傾きを感じるよ',
      motionDenied:'未許可 · 指でなぞれば波は出るよ',
      exportTitle:'データを書き出す', exportSub:'JSON でお持ち帰り',
      importTitle:'データを読み込む', importSub:'バックアップから復元',
      clearTitle:'すべて消す', clearSub:'任務と記録が全部なくなるよ',
      settingsClose:'閉じる', clearStampSub:'任務完了 ✿ おつかれさま',
      langTitle:'表示言語', langHint:'簡体字 / 日本語 · すぐ切り替わるよ。任務データはそのまま',
      langMix:'混在', langZh:'简体中文', langJa:'日本語',
      langChangedMix:'混在に切り替えたよ ✓', langChangedZh:'簡体字に切り替えたよ ✓',
      langChangedJa:'日本語に切り替えたよ ✓',
      toastNoTitle:'まず何か書いてね', toastStorage:'容量が足りないよ、保存できないかも',
      toastFileBad:'ファイル形式が違うよ',
      confirmClear:'任務と記録を全部消しますか？元には戻せないよ。',
      backupName:'日課バックアップ',
      itemMenuTitle:'任務の操作', itemEdit:'任務を編集', itemEditSub:'タイトルや繰り返しを変える',
      itemDel:'任務を削除', itemDelSub:'打刻記録も一緒に消えるよ', itemCancel:'キャンセル',
      sfxTitle:'タップ音', sfxHint:'チェックやボタンで鳴るよ · タップで試聴＆設定',
      sfxClearTitle:'全部クリアのとき',
      sfxNames:['水滴の音','紙を叩く','HUD ピッ','ガラスの風鈴','判子コッ'],
      sfxDurs:['220','110','140','500','200'],
      sfxClear_follow:'メインと同じ', sfxClear_off:'鳴らさない',
      sfxClear_04:'ガラスの風鈴', sfxClear_05:'判子コッ',
      seed:['珈琲を淹れる ☕','本を 20 ページ読む','今日の大事な 3 つを書き出す','誰かに「おかえり」を言う']
    }
  };
  var lang = 'zh';
  try {
    var _savedLang = localStorage.getItem(LANG_KEY);
    if (_savedLang === 'mix') {                 /* 旧版混排档平滑落到简体 */
      _savedLang = 'zh';
      localStorage.setItem(LANG_KEY, 'zh');
    }
    if (_savedLang && LANGS[_savedLang]) lang = _savedLang;
  } catch (e) { /* 隐私模式下用默认 */ }

  function t(key, arg) {
    var v = LANGS[lang][key];
    if (v === undefined) v = BASE[key];
    if (v === undefined) return key;
    return typeof v === 'function' ? v(arg || {}) : v;
  }
  function tl(key, i) { var a = t(key); return a[((i || 0) % a.length + a.length) % a.length]; }

  /* 静态节点统一刷新；动态节点由各 render* 用 t() 自己管 */
  function applyI18n() {
    $$('[data-i18n]').forEach(function (el) {
      var v = String(t(el.getAttribute('data-i18n')));
      el.textContent = v;
      if (el.tagName === 'I') el.style.display = v ? '' : 'none';
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    var ti = $('#titleInput'); if (ti) ti.setAttribute('placeholder', t('inputPlaceholder'));
    var meta = $('meta[name="apple-mobile-web-app-title"]');
    if (meta) meta.setAttribute('content', t('brandName'));
    document.title = t('appTitle');
    document.documentElement.lang = t('documentLang');
    var mh = $('#motionHint');
    if (mh) mh.textContent = t(mh.getAttribute('data-ikey') || 'motionHint');
    var sheet = $('#sheet');
    if (sheet && !sheet.classList.contains('open')) {
      $('#sheetTitle').textContent = t('sheetTitleNew');
      $('#saveBtn').textContent = t('btnAdd');
    }
    var lt = $('#langTitleText'); if (lt) lt.textContent = t('langTitle');
    var lh = $('#langHint'); if (lh) lh.textContent = t('langHint');
    [['#langChipZh', 'langZh', 'zh'], ['#langChipJa', 'langJa', 'ja']].forEach(function (x) {
      var b = $(x[0]); if (!b) return;
      b.textContent = t(x[1]);
      var on = x[2] === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applySfxUI();
  }
  function setLang(v) {
    if (!LANGS[v] || v === lang) return;
    lang = v;
    try { localStorage.setItem(LANG_KEY, v); } catch (e) { /* 忽略 */ }
    renderAll();   // 末尾自带 applyI18n
    playSfx('main');
    toast(t('langChanged' + v.charAt(0).toUpperCase() + v.slice(1)));
  }


  /* ================= 点击音效 =================
     5 段原创合成 PCM 直接内嵌，Web Audio 解码播放；不联网、不读外部文件。
     设置里可开关、5 选 1；全部完成可单独指定长音（或静音）。 */
  var SFX_PCM = {"01": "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", "02": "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", "03": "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", "04": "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", "05": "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"};
  var SFX_IDS = ['01', '02', '03', '04', '05'];
  var SFX_KEY = 'dailytasks_sfx';
  var sfx = { on: true, main: '01', clear: '04' };
  try {
    var _s = JSON.parse(localStorage.getItem(SFX_KEY) || 'null');
    if (_s) {
      if (typeof _s.on === 'boolean') sfx.on = _s.on;
      if (SFX_IDS.indexOf(_s.main) >= 0) sfx.main = _s.main;
      if (_s.clear === 'off' || _s.clear === 'follow' || SFX_IDS.indexOf(_s.clear) >= 0) sfx.clear = _s.clear;
    }
  } catch (e) { /* 隐私模式用默认 */ }

  var sfxAc = null, sfxBuf = {}, sfxSrc = null, sfxCount = 0;
  try { if (!localStorage.getItem(SFX_KEY)) sfxSave(); } catch (e) { /* 忽略 */ }
  window.__sfxCount = function () { return sfxCount; };

  function sfxWav(id) {
    var bin = atob(SFX_PCM[id]), n = bin.length;
    var bytes = new Uint8Array(44 + n), dv = new DataView(bytes.buffer);
    function str(o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); dv.setUint32(4, 36 + n, true); str(8, 'WAVE'); str(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, 44100, true); dv.setUint32(28, 44100 * 2, true);
    dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
    str(36, 'data'); dv.setUint32(40, n, true);
    for (var i = 0; i < n; i++) bytes[44 + i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function sfxEnsure() {
    try {
      if (!sfxAc) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        sfxAc = new AC();
      }
      if (sfxAc.state === 'suspended') sfxAc.resume();
      return sfxAc;
    } catch (e) { return null; }
  }
  function sfxStop() {
    if (sfxSrc) { try { sfxSrc.stop(); } catch (e) {} sfxSrc = null; }
  }
  function sfxDecode(id, cb) {
    if (sfxBuf[id]) { cb(sfxBuf[id]); return; }
    var ac = sfxEnsure(); if (!ac) return;
    try {
      ac.decodeAudioData(sfxWav(id), function (b) { sfxBuf[id] = b; cb(b); }, function () {});
    } catch (e) { /* 不支持就静默 */ }
  }
  /* kind: 'main' | 'clear'；force=true 时无视开关（设置里试听用） */
  function playSfx(kind, force, vol) {
    if (!force && !sfx.on) return;
    var id = kind === 'clear' ? sfx.clear : sfx.main;
    if (id === 'off') return;
    if (id === 'follow') id = sfx.main;
    var ac = sfxEnsure(); if (!ac) return;
    sfxDecode(id, function (buf) {
      try {
        sfxStop();
        var src = ac.createBufferSource(); src.buffer = buf;
        var g = ac.createGain(); g.gain.value = typeof vol === 'number' ? vol : 0.55;
        src.connect(g); g.connect(ac.destination);
        src.start(); sfxSrc = src; sfxCount++;
        src.onended = function () { if (sfxSrc === src) sfxSrc = null; };
      } catch (e) { /* 静音环境直接跳过 */ }
    });
  }
  function sfxSave() {
    try { localStorage.setItem(SFX_KEY, JSON.stringify(sfx)); } catch (e) { /* 忽略 */ }
  }
  function sfxFlash(id) {
    var b = $('.sfx-chip[data-sfx="' + id + '"]');
    if (!b) return;
    b.classList.remove('playing'); void b.offsetWidth; b.classList.add('playing');
    setTimeout(function () { b.classList.remove('playing'); }, 340);
  }
  function applySfxUI() {
    var row = $('.sfx-row'); if (!row) return;
    row.classList.toggle('off', !sfx.on);
    var sw = $('#sfxSwitch');
    if (sw) sw.setAttribute('aria-checked', sfx.on ? 'true' : 'false');
    var names = t('sfxNames');
    var box = $('#sfxChips');
    if (box) {
      box.innerHTML = SFX_IDS.map(function (id, i) {
        return '<button class="sfx-chip' + (id === sfx.main ? ' on' : '') +
          '" data-sfx="' + id + '" aria-pressed="' + (id === sfx.main) + '">' +
          esc(names[i]) + '<i>' + id + ' · ' + t('sfxDurs')[i] + 'ms</i></button>';
      }).join('');
      $$('.sfx-chip', box).forEach(function (b) {
        b.addEventListener('click', function () {
          sfx.main = b.getAttribute('data-sfx');
          sfxSave(); applySfxUI(); sfxFlash(sfx.main);
          playSfx('main', true);          /* 试听不受开关限制 */
        });
      });
    }
    $$('#sfxClearChips button').forEach(function (b) {
      var v = b.getAttribute('data-clear');
      b.textContent = t('sfxClear_' + v);
      var on = v === sfx.clear;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var el;
    el = $('#sfxTitle'); if (el) el.textContent = t('sfxTitle');
    el = $('#sfxHint'); if (el) el.textContent = t('sfxHint');
    el = $('#sfxClearTitle'); if (el) el.textContent = t('sfxClearTitle');
  }
  function bindSfx() {
    var sw = $('#sfxSwitch');
    if (sw) sw.addEventListener('click', function () {
      sfx.on = !sfx.on; sfxSave(); applySfxUI();
      if (sfx.on) playSfx('main', true);
    });
    $$('#sfxClearChips button').forEach(function (b) {
      b.addEventListener('click', function () {
        sfx.clear = b.getAttribute('data-clear');
        sfxSave(); applySfxUI();
        if (sfx.clear !== 'off') playSfx('clear', true);
      });
    });
  }

  var KEY = 'dailytasks_v1';
  var MOTION_KEY = 'dailytasks_motion';
  /* 文案全部收进 LANGS，按当前语言取 */
  function dailyIndex(len) {
    var d = new Date(); var n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return n % len;
  }
  function pick(arr, i) { return arr[((i || 0) % arr.length + arr.length) % arr.length]; }

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dayKey = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var todayKey = function () { return dayKey(new Date()); };
  var shiftKey = function (delta) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + delta); return dayKey(d);
  };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 打成 APK（Capacitor WebView）后：跳过 SW、默认开启重力、用加速度计兜底 */
  var isNative = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());

  /* ================= 颜色 ================= */
  function parseColor(s) {
    s = String(s || '').trim();
    if (s.charAt(0) === '#') {
      if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
    }
    var m = s.match(/[\d.]+/g);
    if (m && m.length >= 3) return [+m[0], +m[1], +m[2]];
    return [255, 217, 138];
  }
  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function rgba(c, a) {
    return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')';
  }
  function cssColor(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return parseColor(v || fallback);
  }

  /* ================= 物理水面 ================= */
  /* 一排弹簧质点 + 邻居耦合传播，形成会左右来回荡的真实驻波；
     倾斜(重力)改变目标水面斜率，甩动注入横向冲量，落水水花再次激起涟漪。 */
  function WaterSurface(canvas, shape) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.shape = shape;
    this.N = 64;
    this.y = new Float32Array(this.N);
    this.v = new Float32Array(this.N);
    this.level = 0;      // 目标水位 0..1
    this.shown = 0;      // 平滑后的水位
    this.tilt = 0;       // 目标倾斜 -1..1
    this.tiltNow = 0;
    this.bubbles = [];
    this.drops = [];
    this.rings = [];
    this.petals = [];
    this.t = 0;
    this.W = 1; this.H = 1; this.dpr = 1;
    this.colA = cssColor('--liquid-a', '#ffd98a');
    this.colB = cssColor('--liquid-b', '#ff9e63');
    this.resize();
  }

  WaterSurface.prototype.resize = function () {
    var r = this.canvas.getBoundingClientRect();
    var oldH = this.H;
    var nw = Math.max(1, r.width), nh = Math.max(1, r.height);
    if (this._sized && nw === this.W && nh === this.H) return;
    this._sized = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = nw; this.H = nh; this.dpr = dpr;
    this.canvas.width = Math.round(nw * dpr);
    this.canvas.height = Math.round(nh * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (oldH <= 2) {
      var b = nh * (1 - this.shown);
      for (var i = 0; i < this.N; i++) { this.y[i] = b; this.v[i] = 0; }
    } else {
      var k = nh / oldH;
      for (var j = 0; j < this.N; j++) { this.y[j] *= k; this.v[j] *= k; }
    }
  };

  WaterSurface.prototype.setLevel = function (p) {
    p = clamp(p, 0, 1);
    if (p > this.level + 0.004 && !reduced) this.jolt(rnd(-0.22, 0.22));
    this.level = p;
  };
  WaterSurface.prototype.setTilt = function (v) { this.tilt = clamp(v, -1, 1); };

  /* 横向甩动：左右两端获得相反冲量，波会在水面来回荡 */
  WaterSurface.prototype.jolt = function (amount) {
    var a = clamp(amount, -3, 3);
    if (reduced) a *= 0.3;
    for (var i = 0; i < this.N; i++) {
      var u = i / (this.N - 1);
      this.v[i] -= a * (u - 0.5) * 2.4;
    }
  };

  /* 在 ux 处落一颗水珠：压出凹坑 + 溅起粒子 + 涟漪环 */
  WaterSurface.prototype.splash = function (ux, power) {
    ux = clamp(ux, 0.04, 0.96);
    power = power || 1;
    if (reduced) power *= 0.45;
    var idx = Math.round(ux * (this.N - 1));
    for (var k = -4; k <= 4; k++) {
      var j = idx + k;
      if (j < 0 || j >= this.N) continue;
      this.v[j] += power * (1 - Math.abs(k) / 5) * 1.9;
    }
    var surf = Math.min(this.y[idx],
      this.H * (1 - Math.min(this.level, this.shown + 0.12)) + 5);
    var x = ux * this.W;
    var n = 8 + Math.round(power * 5);
    for (var q = 0; q < n; q++) {
      this.drops.push({
        x: x + rnd(-14, 14), y: surf - 1,
        vx: rnd(-2.5, 2.5) * power, vy: -rnd(1.5, 4.2) * power,
        r: rnd(1, 2.8), life: 1
      });
    }
    this.rings.push({ x: x, y: surf, r: 2, life: 1 });
  };

  WaterSurface.prototype.waterYAt = function (x) {
    var u = clamp(x / this.W, 0, 1) * (this.N - 1);
    var i = Math.floor(u), f = u - i;
    var a = this.y[i], b = this.y[Math.min(this.N - 1, i + 1)];
    return a + (b - a) * f;
  };

  WaterSurface.prototype.step = function (dt) {
    var f = dt / 16.67;
    this.t += dt;
    var W = this.W, H = this.H, N = this.N, y = this.y, v = this.v, i;

    this.shown += (this.level - this.shown) * Math.min(1, dt * 0.007);
    this.tiltNow += (this.tilt - this.tiltNow) * Math.min(1, dt * 0.007);
    var base = H * (1 - this.shown);
    var k = 0.021, damp = Math.pow(0.918, f), spread = 0.058;

    for (i = 0; i < N; i++) {
      var u = i / (N - 1);
      var wobble = reduced ? 0 :
      Math.sin(u * 9.4 + this.t * 0.0019) * H * 0.012 +
      Math.sin(u * 18.8 - this.t * 0.0031) * H * 0.006;
    var target = base - this.tiltNow * (u - 0.5) * H * 0.52 + wobble;
      v[i] += (target - y[i]) * k * f;
      v[i] *= damp;
    }
    for (var pass = 0; pass < 2; pass++) {
      for (i = 0; i < N; i++) {
        if (i > 0) v[i - 1] += (y[i] - y[i - 1]) * spread;
        if (i < N - 1) v[i + 1] += (y[i] - y[i + 1]) * spread;
      }
    }
    for (i = 0; i < N; i++) {
      y[i] += v[i] * f;
      y[i] = clamp(y[i], -H * 0.28, H * 1.12);
    }

    /* 漂浮花瓣：贴着水面随波浪起伏，缓缓横移 */
    if (!reduced && this.shown > 0.06 && this.petals.length < 7 && Math.random() < 0.014 * f) {
      this.petals.push({ x: rnd(6, W - 6), vx: rnd(-0.22, 0.22),
        rot: rnd(0, 6.28), vr: rnd(-0.012, 0.012), s: rnd(0.75, 1.3) });
    }
    for (i = this.petals.length - 1; i >= 0; i--) {
      var pt = this.petals[i];
      pt.x += pt.vx * f; pt.rot += pt.vr * f;
      if (pt.x < -12 || pt.x > W + 12) this.petals.splice(i, 1);
    }
    /* 气泡 */
    if (this.shown > 0.05 && Math.random() < 0.05 * f) {
      this.bubbles.push({ x: rnd(4, W - 4), y: H + 4, r: rnd(1, 3.2),
        vy: rnd(0.3, 1.0), w: rnd(0, 6.28) });
    }
    for (i = this.bubbles.length - 1; i >= 0; i--) {
      var b = this.bubbles[i];
      b.y -= b.vy * f;
      b.x += Math.sin(this.t * 0.0016 + b.w) * 0.35 * f;
      if (b.y < this.waterYAt(b.x) + b.r) {
        if (Math.random() < 0.5) this.rings.push({ x: b.x, y: b.y, r: 1, life: 0.7 });
        this.bubbles.splice(i, 1);
      }
    }
    /* 水花粒子：受重力，落回水面时再压出一个小涟漪 */
    for (i = this.drops.length - 1; i >= 0; i--) {
      var d = this.drops[i];
      d.vy += 0.16 * f;
      d.x += d.vx * f;
      d.y += d.vy * f;
      d.life -= dt / 1100;
      var wy = this.waterYAt(d.x);
      if (d.vy > 0 && d.y >= wy) {
        var di = Math.round(clamp(d.x / W, 0, 1) * (N - 1));
        v[di] += 0.55;
        this.drops.splice(i, 1);
      } else if (d.life <= 0 || d.x < -10 || d.x > W + 10) {
        this.drops.splice(i, 1);
      }
    }
    for (i = this.rings.length - 1; i >= 0; i--) {
      var ring = this.rings[i];
      ring.r += 1.1 * f;
      ring.life -= dt / 720;
      if (ring.life <= 0) this.rings.splice(i, 1);
    }
  };

  WaterSurface.prototype.surfacePath = function (c) {
    var W = this.W, N = this.N, y = this.y;
    c.beginPath();
    c.moveTo(0, y[0]);
    for (var i = 0; i < N - 1; i++) {
      var x1 = i / (N - 1) * W, x2 = (i + 1) / (N - 1) * W;
      var xm = (x1 + x2) / 2, ym = (y[i] + y[i + 1]) / 2;
      c.quadraticCurveTo(x1, y[i], xm, ym);
    }
    c.lineTo(W, y[N - 1]);
  };

  function roundRectPath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  WaterSurface.prototype.draw = function () {
    var c = this.ctx, W = this.W, H = this.H, y = this.y, i;
    if (W < 2 || H < 2) return;
    c.clearRect(0, 0, W, H);
    c.save();
    if (this.shape === 'circle') {
      c.beginPath(); c.arc(W / 2, H / 2, Math.min(W, H) / 2 - 1, 0, Math.PI * 2); c.clip();
    } else {
      roundRectPath(c, 0, 0, W, H, 19); c.clip();
    }

    var bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(255,255,255,0.42)');
    bg.addColorStop(1, 'rgba(255,240,220,0.18)');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);

    /* 水体：亮底上用淡金→蜜橙→珊瑚，深处只轻轻压暖棕，不发黑 */
    var top = H;
    for (i = 0; i < this.N; i++) if (y[i] < top) top = y[i];
    this.surfacePath(c);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath();
    var g = c.createLinearGradient(0, Math.max(0, top - 12), 0, H);
    g.addColorStop(0, rgba(this.colA, 0.96));
    g.addColorStop(0.22, rgba(mix(this.colA, this.colB, 0.42), 0.97));
    g.addColorStop(0.72, rgba(mix(this.colA, this.colB, 0.86), 0.99));
    g.addColorStop(1, rgba(mix(this.colB, [150, 40, 64], 0.30), 1));
    c.fillStyle = g; c.fill();

    /* 水体内部高光与深处柔影 */
    c.save(); c.clip();
    var hl = c.createLinearGradient(0, 0, W, H);
    hl.addColorStop(0, 'rgba(255,255,255,0.34)');
    hl.addColorStop(0.32, 'rgba(255,255,255,0.08)');
    hl.addColorStop(0.68, 'rgba(255,255,255,0)');
    c.fillStyle = hl; c.fillRect(0, 0, W, H);
    var sh = c.createLinearGradient(0, H * 0.5, 0, H);
    sh.addColorStop(0, 'rgba(160,78,52,0)');
    sh.addColorStop(1, 'rgba(160,40,70,0.16)');
    c.fillStyle = sh; c.fillRect(0, 0, W, H);
    c.restore();

    /* 水面亮线（空罐不画，避免罐底出现一条假水线） */
    if (this.shown > 0.012 || this.level > 0.012) {
      this.surfacePath(c);
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 7; c.stroke();
      this.surfacePath(c);
      c.strokeStyle = 'rgba(255,253,244,0.95)'; c.lineWidth = 1.5; c.stroke();
    }

    /* 气泡 */
    for (i = 0; i < this.bubbles.length; i++) {
      var b = this.bubbles[i];
      c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
    }
    /* 涟漪环 */
    for (i = 0; i < this.rings.length; i++) {
      var r = this.rings[i];
      c.beginPath(); c.ellipse(r.x, r.y, r.r, r.r * 0.3, 0, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,255,255,' + (r.life * 0.75) + ')';
      c.lineWidth = 1.4; c.stroke();
    }
    /* 水花 */
    for (i = 0; i < this.drops.length; i++) {
      var d = this.drops[i];
      c.beginPath(); c.ellipse(d.x, d.y, d.r, d.r * 1.35, 0, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,253,246,' + clamp(d.life, 0, 1) * 0.95 + ')'; c.fill();
    }
    /* 绯红花瓣浮在水面 */
    for (i = 0; i < this.petals.length; i++) {
      var pt = this.petals[i];
      var py = this.waterYAt(pt.x);
      c.save(); c.translate(pt.x, py - 1.5); c.rotate(pt.rot); c.scale(pt.s, pt.s);
      c.beginPath(); c.moveTo(0, 0);
      c.quadraticCurveTo(3.5, -4.6, 8, -1.2);
      c.quadraticCurveTo(4, 3.2, 0, 0);
      c.fillStyle = 'rgba(226,59,87,0.78)'; c.fill();
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(4, -1.5, 8, -1.2);
      c.strokeStyle = 'rgba(255,225,220,0.7)'; c.lineWidth = 0.8; c.stroke();
      c.restore();
    }
    c.restore();
  };

  /* ================= 水面实例 & 帧循环 ================= */
  var orbWater = new WaterSurface($('#orbCanvas'), 'circle');
  var tankWater = new WaterSurface($('#tankCanvas'), 'rounded');
  var surfaces = [orbWater, tankWater];

  function resizeAll() { surfaces.forEach(function (s) { s.resize(); }); }
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(resizeAll);
    surfaces.forEach(function (s) { ro.observe(s.canvas); });
  }
  window.addEventListener('resize', resizeAll);
  window.addEventListener('orientationchange', function () { setTimeout(resizeAll, 250); });

  var motion = { enabled: false, gamma: 0, lastGamma: 0, got: 0 };

  var lastFrame = performance.now();
  function loop(now) {
    var dt = Math.min(48, now - lastFrame); lastFrame = now;
    if (!document.hidden) {
      /* 没有重力数据时，水面自己极缓慢地左右晃，像静置的水 */
      if (now - motion.got > 1800 && !reduced) {
        var auto = Math.sin(now * 0.00058) * 0.13 + Math.sin(now * 0.00117) * 0.045;
        surfaces.forEach(function (s) { s.setTilt(auto); });
      }
      surfaces.forEach(function (s) { s.step(dt); s.draw(); });
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ================= 重力 / 晃动 ================= */
  function onOrientation(e) {
    if (e.gamma == null) return;
    motion.got = performance.now();
    var g = clamp(e.gamma, -45, 45) / 45;
    var dg = g - motion.lastGamma; motion.lastGamma = g;
    surfaces.forEach(function (s) {
      s.setTilt(g);
      if (Math.abs(dg) > 0.03) s.jolt(clamp(dg * 1.8, -0.9, 0.9));
    });
  }
  function onDeviceMotion(e) {
    /* 部分安卓 WebView 不给 deviceorientation，用「含重力加速度」的 x 分量算倾斜 */
    var gx = e.accelerationIncludingGravity && e.accelerationIncludingGravity.x;
    if (typeof gx === 'number' && performance.now() - motion.got > 300) {
      motion.got = performance.now();
      surfaces.forEach(function (s) { s.setTilt(clamp(gx / 9.8, -1, 1)); });
    }
    var a = e.acceleration && e.acceleration.x;
    if (typeof a === 'number' && Math.abs(a) > 2.4) {
      motion.got = performance.now();
      surfaces.forEach(function (s) { s.jolt(clamp(a / 8, -1.6, 1.6) * 1.5); });
    }
  }
  function attachMotion() {
    if (motion.enabled) return;
    motion.enabled = true;
    window.addEventListener('deviceorientation', onOrientation, true);
    window.addEventListener('devicemotion', onDeviceMotion, true);
  }
  function motionHint(text, key) {
    var el = $('#motionHint'); if (!el) return;
    el.textContent = text;
    if (key) el.setAttribute('data-ikey', key);
  }
  function enableMotion() {
    var DOE = window.DeviceOrientationEvent;
    if (typeof DOE === 'undefined') {
      attachMotion();
      motionHint(t('motionOnFallback'), 'motionOnFallback');
      try { localStorage.setItem(MOTION_KEY, '1'); } catch (err) { /* 忽略 */ }
      return;
    }
    if (typeof DOE.requestPermission === 'function') {
      DOE.requestPermission().then(function (res) {
        if (res === 'granted') { attachMotion(); motionHint(t('motionOn'), 'motionOn'); }
        else motionHint(t('motionDenied'), 'motionDenied');
      }).catch(function () { motionHint(t('motionDenied'), 'motionDenied'); });
    } else {
      attachMotion();
      motionHint(t('motionOn'), 'motionOn');
    }
    try { localStorage.setItem(MOTION_KEY, '1'); } catch (err) { /* 忽略 */ }
  }
  try {
    if (localStorage.getItem(MOTION_KEY) === '1' &&
        !(window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function')) {
      attachMotion(); motionHint(t('motionOn'), 'motionOn');
    }
  } catch (err) { /* 忽略 */ }

  /* APK 里原生容器天然可信，默认直接开启重力，省一次点击 */
  if (isNative) { attachMotion(); motionHint(t('motionOn'), 'motionOn'); }

  /* 手指划过水面：手动搅动（也是无重力权限时的兜底） */
  surfaces.forEach(function (s) {
    var lastX = null;
    s.canvas.addEventListener('pointerdown', function (e) {
      var r = s.canvas.getBoundingClientRect();
      var ux = (e.clientX - r.left) / r.width;
      lastX = e.clientX;
      s.splash(ux, 1.1);
      s.jolt(rnd(-0.5, 0.5));
    });
    s.canvas.addEventListener('pointermove', function (e) {
      if (lastX === null || e.pointerType === 'mouse' && e.buttons === 0) return;
      var r = s.canvas.getBoundingClientRect();
      var ux = (e.clientX - r.left) / r.width;
      var dx = e.clientX - lastX; lastX = e.clientX;
      s.splash(ux, 0.28);
      s.jolt(clamp(dx * 0.018, -1.2, 1.2));
    });
    var end = function () { lastX = null; };
    s.canvas.addEventListener('pointerup', end);
    s.canvas.addEventListener('pointercancel', end);
    s.canvas.addEventListener('pointerleave', end);
  });

  /* ================= 数据 ================= */
  var TODAY = todayKey();
  var state = { tasks: [], tab: 'today', editing: null, repeat: true };
  var toastTimer = null;

  function seed() {
    var names = t('seed');
    return names.map(function (title, i) {
      return { id: uid(), title: title, repeat: i === 3 ? 'once' : 'daily', createdAt: TODAY, done: {} };
    });
  }
  function normalize(t) {
    return {
      id: String(t.id || uid()),
      title: String(t.title || '未命名任务'),
      repeat: t.repeat === 'daily' ? 'daily' : 'once',
      createdAt: t.createdAt || TODAY,
      done: (t.done && typeof t.done === 'object') ? t.done : {}
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && Array.isArray(data.tasks)) return data.tasks.map(normalize);
      }
    } catch (e) { /* 数据损坏时回退到示例 */ }
    return seed();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ version: 2, tasks: state.tasks })); }
    catch (e) { toast(t('toastStorage')); }
  }

  function isDone(t, day) { return !!(t.done && t.done[day || TODAY]); }
  function everDone(t) { return Object.keys(t.done || {}).length > 0; }
  function isVisible(t) {
    if (t.createdAt > TODAY) return false;
    if (t.repeat === 'daily') return true;
    if (isDone(t)) return true;
    if (t.createdAt === TODAY) return true;
    return !everDone(t);
  }
  function tasksForDay(day) {
    return state.tasks.filter(function (t) {
      if (t.createdAt > day) return false;
      if (t.repeat === 'daily') return true;
      if (t.done && t.done[day]) return true;
      return !Object.keys(t.done || {}).some(function (d) { return d <= day; });
    });
  }
  function doneOn(day) { return state.tasks.filter(function (t) { return t.done && t.done[day]; }).length; }
  function totalDone() {
    return state.tasks.reduce(function (n, t) { return n + Object.keys(t.done || {}).length; }, 0);
  }
  function streakDays() {
    var n = 0, i = doneOn(TODAY) === 0 ? 1 : 0;
    for (; i < 400; i++) { if (doneOn(shiftKey(-i)) > 0) n++; else break; }
    return n;
  }
  function liquidLevel(total) {
    if (!total) return 0;
    return Math.max(18, Math.round((1 - 14 / (14 + total)) * 100));
  }
  function recentDone(limit) {
    var rows = [];
    state.tasks.forEach(function (t) {
      Object.keys(t.done || {}).forEach(function (d) { if (t.done[d]) rows.push({ title: t.title, day: d }); });
    });
    rows.sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : 0; });
    return rows.slice(0, limit || 6);
  }

  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function buzz(pattern) { if (navigator.vibrate) navigator.vibrate(pattern || 12); }

  /* 数字滚动 + 弹一下 */
  function setNum(el, value, suffix, animate) {
    var prev = Number(el.dataset.val || 0);
    el.dataset.val = value;
    if (!animate || reduced || prev === value) { el.textContent = value + (suffix || ''); return; }
    el.classList.remove('num-pop'); void el.offsetWidth; el.classList.add('num-pop');
    var start = performance.now(), dur = 520;
    function frame(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(prev + (value - prev) * e) + (suffix || '');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function bump(el) {
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  /* ================= 渲染 ================= */
  function renderTop() {
    var d = new Date(), h = d.getHours();
    $('#dateText').textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日 · ' +
      t('weekShort')[d.getDay()] + t('dateSuffix');
    var slot = h < 5 ? 'night' : h < 11 ? 'dawn' : h < 18 ? 'day' : 'dusk';
    var gk = 'greet' + slot.charAt(0).toUpperCase() + slot.slice(1);
    $('#greeting').textContent = tl(gk, dailyIndex(t(gk).length));
    $('#dailyQuote').textContent = tl('quotes', dailyIndex(t('quotes').length));
  }

  function renderProgress(animate) {
    var all = state.tasks.filter(isVisible);
    var done = all.filter(function (t) { return isDone(t); }).length;
    var pct = all.length ? Math.round(done / all.length * 100) : 0;
    orbWater.setLevel(pct / 100);
    $('#orb').classList.toggle('full', pct === 100 && all.length > 0);
    setNum($('#orbPct'), pct, '%', animate);
    $('#progressSub').textContent = t('progressSub', { done: done, all: all.length });
    $('#progressTitle').textContent = all.length === 0 ? t('ptEmpty')
      : pct === 0 ? t('ptZero') : pct < 50 ? t('ptHalf')
      : pct < 100 ? t('ptMore') : t('ptFull');
    $('#missionNo').textContent = String(Math.max(1, all.length)).padStart(2, '0');
    $('#streakPill').textContent = t('streak', { n: streakDays() });
  }

  function renderTasks() {
    var list = state.tasks.filter(isVisible);
    $('#taskCount').textContent = t('count', { n: list.length });
    $('#taskList').innerHTML = list.map(function (task, ti) {
      var done = isDone(task);
      return '<article class="task' + (done ? ' done' : '') + '" data-id="' + task.id + '">' +
        '<span class="check"><svg viewBox="0 0 24 24"><polyline points="5,13 10,18 19,7"/></svg></span>' +
        '<div class="task-body"><div class="task-title">' + esc(task.title) + '</div>' +
        '<div class="task-meta">' +
        '<span class="mission-no">' + esc(t('missionNo')) + String(ti + 1).padStart(2, '0') + '</span>' +
        '<span class="repeat-badge">' + esc(t(task.repeat === 'daily' ? 'repeatDaily' : 'repeatOnce')) + '</span>' +
        '</div></div>' +
        '<button class="more-btn" aria-label="' + esc(t('moreAria')) + '">···</button></article>';
    }).join('');
    var empty = $('#emptyState');
    empty.hidden = list.length > 0;
    if (list.length === 0) {
      $('.empty-title', empty).textContent = t('emptyTitle');
      $('.empty-sub', empty).textContent = t('emptySub');
    }
  }

  function renderStats(animate) {
    $('#statStreak').textContent = streakDays();
    var doneSum = 0, planSum = 0;
    for (var i = 6; i >= 0; i--) { var k = shiftKey(-i); doneSum += doneOn(k); planSum += tasksForDay(k).length; }
    $('#statRate').textContent = planSum ? Math.min(100, Math.round(doneSum / planSum * 100)) : 0;

    var total = totalDone();
    tankWater.setLevel(liquidLevel(total) / 100);
    setNum($('#tankNum'), total, '', animate);
    $('#tankHint').textContent = total === 0 ? t('tankHintEmpty') : t('tankHint');

    var counts = [], labels = [];
    for (var j = 6; j >= 0; j--) {
      var key = shiftKey(-j);
      counts.push(doneOn(key));
      labels.push(j === 0 ? t('labelToday') : t('weekShort')[new Date(key + 'T12:00:00').getDay()]);
    }
    var max = Math.max.apply(null, counts.concat([1]));
    $('#weekBars').innerHTML = counts.map(function (c, i) {
      var h = c ? Math.max(8, Math.round(c / max * 88)) : 4;
      return '<div class="bar-col"><span class="bar-num">' + (c || '') + '</span>' +
        '<div class="bar' + (c ? '' : ' blank') + (i === 6 ? ' today' : '') + '" style="height:' + h + 'px"></div>' +
        '<span class="bar-label' + (i === 6 ? ' today' : '') + '">' + labels[i] + '</span></div>';
    }).join('');

    var rows = recentDone(6);
    $('#recentList').innerHTML = rows.length ? rows.map(function (r) {
      var p = r.day.split('-');
      return '<div class="recent-row"><i></i><span class="r-title">' + esc(r.title) + '</span>' +
        '<span class="r-date">' + p[1] + '.' + p[2] + '</span></div>';
    }).join('') : '<p class="recent-empty">' + esc(t('recentEmpty')) + '</p>';
  }

  function renderAll(animate) {
    renderTop(); renderProgress(animate); renderTasks(); renderStats(animate);
    applyI18n();
  }

  /* ================= 交互 ================= */
  function celebrate() {
    showClear();
    $('#orb').classList.remove('celebrate'); void $('#orb').offsetWidth; $('#orb').classList.add('celebrate');
    for (var i = 0; i < 4; i++) {
      (function (n) {
        setTimeout(function () {
          orbWater.splash(rnd(0.2, 0.8), 1.1);
          tankWater.splash(rnd(0.2, 0.8), 0.9);
        }, n * 130);
      })(i);
    }
    orbWater.jolt(1.1); tankWater.jolt(0.9);
    buzz([14, 45, 22]);
    playSfx('clear');
  }

  /* ALL CLEAR 印章 + 飘落花瓣 */
  var clearTimer = null;
  function showClear() {
    var layer = $('#clearLayer'), fall = $('#petalFall');
    if (!layer || !fall) return;
    layer.hidden = false;
    layer.style.display = '';
    fall.innerHTML = '';
    if (!reduced) {
      for (var i = 0; i < 20; i++) {
        var p = document.createElement('i');
        p.className = 'petal';
        p.style.left = rnd(2, 96) + 'vw';
        p.style.setProperty('--dx', rnd(-90, 90) + 'px');
        p.style.setProperty('--rot', rnd(220, 700) + 'deg');
        p.style.animationDuration = rnd(1.5, 2.8).toFixed(2) + 's';
        p.style.animationDelay = rnd(0, 0.9).toFixed(2) + 's';
        fall.appendChild(p);
      }
    }
    clearTimeout(clearTimer);
    clearTimer = setTimeout(function () { layer.hidden = true; fall.innerHTML = ''; }, 1650);
  }

  function toggleTask(id) {
    var task = state.tasks.find(function (x) { return x.id === id; });
    if (!task) return;
    task.done = task.done || {};
    var wasDone = !!task.done[TODAY];
    if (wasDone) delete task.done[TODAY];
    else task.done[TODAY] = true;

    save();
    renderProgress(true); renderTasks(); renderStats(true);

    var row = $('.task[data-id="' + id + '"]');
    if (row) {
      row.classList.add('just-done');
      setTimeout(function () { row.classList.remove('just-done'); }, 620);
    }
    bump($('#streakPill'));

    var all = state.tasks.filter(isVisible);
    var done = all.filter(function (x) { return isDone(x); }).length;
    var ux = rnd(0.3, 0.7);
    if (!wasDone) {
      orbWater.splash(ux, 1.25);
      tankWater.splash(rnd(0.25, 0.75), 0.85);
      orbWater.jolt(rnd(-0.32, 0.32));
      toast(all.length && done === all.length ? t('toastDoneAll') : t('toastDone', { n: done }));
      if (!(all.length && done === all.length)) playSfx('main');
      buzz();
      if (all.length && done === all.length) { sfxEnsure(); setTimeout(celebrate, 220); }
    } else {
      orbWater.splash(ux, 0.5);
      playSfx('main', false, 0.32);
      toast(t('toastUndo'));
    }
  }

  function removeTask(id) {
    state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
    save(); renderAll(); playSfx('main'); toast(t('toastDel'));
  }

  function openItemMenu(id) {
    var mask = document.createElement('div'); mask.className = 'mask';
    var sh = document.createElement('section'); sh.className = 'sheet sheet-small open';
    sh.innerHTML = '<div class="sheet-handle"></div><h2 class="sheet-title">' + esc(t('itemMenuTitle')) + '</h2>' +
      '<button class="menu-row" data-act="edit"><span>✏️</span><div><p>' + esc(t('itemEdit')) +
      '</p><small>' + esc(t('itemEditSub')) + '</small></div></button>' +
      '<button class="menu-row danger" data-act="del"><span>🗑️</span><div><p>' + esc(t('itemDel')) +
      '</p><small>' + esc(t('itemDelSub')) + '</small></div></button>' +
      '<div class="sheet-actions"><button class="btn-ghost full" data-act="close">' +
      esc(t('itemCancel')) + '</button></div>';
    document.body.appendChild(mask); document.body.appendChild(sh);
    playSfx('main', false, 0.42);
    var close = function () {
      sh.classList.remove('open');
      setTimeout(function () { mask.remove(); sh.remove(); }, 300);
    };
    mask.addEventListener('click', close);
    sh.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'edit') { close(); setTimeout(function () { openSheet(id); }, 200); }
      else if (act === 'del') { close(); removeTask(id); }
      else close();
    });
  }

  function openSheet(id) {
    var task = id ? state.tasks.find(function (x) { return x.id === id; }) : null;
    state.editing = task ? task.id : null;
    state.repeat = task ? task.repeat === 'daily' : true;
    $('#sheetTitle').textContent = t('sheetTitle' + (id ? 'Edit' : 'New'));
    $('#saveBtn').textContent = t(id ? 'btnSave' : 'btnAdd');
    $('#titleInput').value = task ? task.title : '';
    $('#repeatSwitch').setAttribute('aria-checked', state.repeat ? 'true' : 'false');
    $('#mask').hidden = false; $('#sheet').classList.add('open');
    $('#sheet').setAttribute('aria-hidden', 'false');
    playSfx('main', false, 0.42);
    setTimeout(function () { $('#titleInput').focus(); }, 320);
  }
  function closeSheet() {
    $('#sheet').classList.remove('open');
    $('#sheet').setAttribute('aria-hidden', 'true');
    $('#mask').hidden = true;
    state.editing = null;
    if (document.activeElement) document.activeElement.blur();
  }
  function saveSheet() {
    var title = $('#titleInput').value.trim();
    if (!title) { toast(t('toastNoTitle')); $('#titleInput').focus(); return; }
    var isNew = !state.editing;
    if (state.editing) {
      var task = state.tasks.find(function (x) { return x.id === state.editing; });
      if (task) { task.title = title; task.repeat = state.repeat ? 'daily' : 'once'; }
      toast(t('toastSave'));
    } else {
      state.tasks.push({ id: uid(), title: title, repeat: state.repeat ? 'daily' : 'once',
        createdAt: TODAY, done: {} });
      toast(t('toastAdd'));
    }
    save(); closeSheet(); renderAll(); playSfx('main');
    if (isNew) {
      var last = $('#taskList .task:last-child');
      if (last) last.classList.add('enter');
    }
  }

  /* ================= 设置 ================= */
  function openSettings() {
    $('#settingsMask').hidden = false; $('#settingsSheet').classList.add('open');
    $('#settingsSheet').setAttribute('aria-hidden', 'false');
  }
  function closeSettings() {
    $('#settingsSheet').classList.remove('open');
    $('#settingsSheet').setAttribute('aria-hidden', 'true');
    $('#settingsMask').hidden = true;
  }
  function exportData() {
    var blob = new Blob([JSON.stringify({ version: 2, tasks: state.tasks }, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = t('backupName') + '_' + TODAY + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    playSfx('main'); toast(t('toastExport'));
  }
  function importData(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var d = JSON.parse(reader.result);
        if (!d || !Array.isArray(d.tasks)) throw new Error('bad');
        state.tasks = d.tasks.map(normalize);
        save(); renderAll(); closeSettings(); playSfx('main'); toast(t('toastImport', { n: d.tasks.length }));
      } catch (e) { toast(t('toastFileBad')); }
    };
    reader.readAsText(file);
  }

  /* ================= 绑定 ================= */
  function bind() {
    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-tab');
        $$('.tab').forEach(function (x) { x.classList.toggle('active', x === b); });
        $('#viewToday').classList.toggle('active', state.tab === 'today');
        $('#viewStats').classList.toggle('active', state.tab === 'stats');
        playSfx('main', false, 0.38);
        requestAnimationFrame(function () { resizeAll(); });
      });
    });
    $('#taskList').addEventListener('click', function (e) {
      var row = e.target.closest('.task'); if (!row) return;
      var id = row.getAttribute('data-id');
      if (e.target.closest('.more-btn')) { openItemMenu(id); return; }
      toggleTask(id);
    });
    $('#addBtn').addEventListener('click', function () { openSheet(); });
    $('#cancelBtn').addEventListener('click', closeSheet);
    $('#mask').addEventListener('click', closeSheet);
    $('#saveBtn').addEventListener('click', saveSheet);
    $('#titleInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') saveSheet(); });
    $('#repeatSwitch').addEventListener('click', function () {
      state.repeat = !state.repeat;
      this.setAttribute('aria-checked', state.repeat ? 'true' : 'false');
      playSfx('main', false, 0.34);
    });
    $('#settingsBtn').addEventListener('click', openSettings);
    $('#closeSettingsBtn').addEventListener('click', closeSettings);
    $('#settingsMask').addEventListener('click', closeSettings);
    $('#motionBtn').addEventListener('click', function () { playSfx('main'); enableMotion(); });
    $('#exportBtn').addEventListener('click', exportData);
    $('#importBtn').addEventListener('click', function () { $('#importFile').click(); });
    $('#importFile').addEventListener('change', function () {
      if (this.files && this.files[0]) importData(this.files[0]);
      this.value = '';
    });
    $('#clearBtn').addEventListener('click', function () {
      if (window.confirm(t('confirmClear'))) {
        state.tasks = []; save(); renderAll(); closeSettings(); playSfx('main'); toast(t('toastClear'));
      }
    });
    $$('.lang-chip').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
    bindSfx();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        var k = todayKey(); if (k !== TODAY) { TODAY = k; renderAll(); }
        lastFrame = performance.now();
      }
    });
  }

  state.tasks = load();
  save();
  renderAll();
  bind();
  applyI18n();
  /* 原生容器自带离线资源，注册 SW 反而会和缓存打架 */
  if (!isNative && 'serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
