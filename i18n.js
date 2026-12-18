// i18n.js
// 语言切换

var currentLang = localStorage.getItem('cpuLang') || 'zh';

var texts = {
  zh: {
    homeTitle: '欢迎来到 CPU 指令之旅',
    homeDesc: '这是一个朋友聊天式的互动小页面。<br>咱们不讲课，就随便聊聊指令怎么跑。<br>你会经历：问答 → 连线 → 伪终端 → 最终检测。<br>全程大概 5 分钟，答错也没关系，有解析。<br>最后有披萨奖励（文字版的，别嫌弃）。',
    startBtn: '🚀 开始学习',
    backHome: '← 返回主页',
    chatTitle: '🧩 朋友问答',
    chatTag: '💬 聊聊天',
    matchTitle: '🔗 连线闯关',
    matchTag: '🎨 红黄蓝绿',
    matchHint: '🔗 把左边的阶段和右边的功能连起来。点左再点右，红黄蓝绿对应不同阶段～',
    matchSub: '四色连线 · 阶段 ↔ 功能',
    terminalTitle: '💻 伪终端',
    terminalTag: '🖥️ preset shell',
    terminalHeader: '💻 CPU 模拟终端',
    terminalHint: '输入 help 查看命令',
    goQuiz: '📝 进入最终检测',
    quizTitle: '📝 最终检测',
    quizTag: '🍕 答完有披萨',
    backChat: '← 返回问答',
    backMatch: '← 返回连线',
    backTerminal: '← 返回终端',
    nextBtn: '下一题',
    disclaimer: 'guided interactive simulation · preset outcomes · 不是真实CPU模拟器',
    bottomQuote: '天行健，君子以自强不息。',
    termPlaceholder: '输入命令...'
  },
  en: {
    homeTitle: 'Welcome to the CPU Instruction Journey',
    homeDesc: 'This is a friend-chat style interactive page.<br>No lectures, just a casual chat about how instructions run.<br>You will go through: Q&A → Matching → Pseudo Terminal → Final Quiz.<br>About 5 minutes total. Wrong answers are fine, you get explanations.<br>There is a pizza reward at the end (text version, dont judge).',
    startBtn: '🚀 Start Learning',
    backHome: '← Back to Home',
    chatTitle: '🧩 Friendly Q&A',
    chatTag: '💬 Let us chat',
    matchTitle: '🔗 Matching Challenge',
    matchTag: '🎨 Red Yellow Blue Green',
    matchHint: '🔗 Match the stages on the left with the functions on the right. Click left then right. Colors mark different stages~',
    matchSub: 'Four-color Matching · Stage ↔ Function',
    terminalTitle: '💻 Pseudo Terminal',
    terminalTag: '🖥️ preset shell',
    terminalHeader: '💻 CPU Sim Terminal',
    terminalHint: 'Type help to see commands',
    goQuiz: '📝 Go to Final Quiz',
    quizTitle: '📝 Final Quiz',
    quizTag: '🍕 Pizza at the end',
    backChat: '← Back to Q&A',
    backMatch: '← Back to Matching',
    backTerminal: '← Back to Terminal',
    nextBtn: 'Next',
    disclaimer: 'guided interactive simulation · preset outcomes · not a real CPU simulator',
    bottomQuote: 'The heavens move with vigor; the gentleman strives without ceasing.',
    termPlaceholder: 'type a command...'
  }
};

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('cpuLang', lang);
  var t = texts[lang];

  var e;
  e = document.getElementById('homeTitle');
  if (e) e.innerHTML = t.homeTitle;
  e = document.getElementById('homeDesc');
  if (e) e.innerHTML = t.homeDesc;
  e = document.getElementById('startBtn');
  if (e) e.textContent = t.startBtn;

  e = document.getElementById('pageTitle');
  if (e) {
    var k = e.dataset.page;
    if (k === 'chat') e.textContent = t.chatTitle;
    else if (k === 'match') e.textContent = t.matchTitle;
    else if (k === 'terminal') e.textContent = t.terminalTitle;
    else if (k === 'quiz') e.textContent = t.quizTitle;
  }
  e = document.getElementById('pageTag');
  if (e) {
    var k2 = e.dataset.page;
    if (k2 === 'chat') e.textContent = t.chatTag;
    else if (k2 === 'match') e.textContent = t.matchTag;
    else if (k2 === 'terminal') e.textContent = t.terminalTag;
    else if (k2 === 'quiz') e.textContent = t.quizTag;
  }

  e = document.getElementById('matchHint');
  if (e) e.textContent = t.matchHint;
  e = document.getElementById('matchSub');
  if (e) e.textContent = t.matchSub;

  e = document.getElementById('termHeader');
  if (e) e.textContent = t.terminalHeader;
  e = document.getElementById('termHint');
  if (e) e.textContent = t.terminalHint;
  e = document.getElementById('goQuizBtn');
  if (e) e.textContent = t.goQuiz;

  e = document.getElementById('backHome');
  if (e) e.textContent = t.backHome;
  e = document.getElementById('backChat');
  if (e) e.textContent = t.backChat;
  e = document.getElementById('backMatch');
  if (e) e.textContent = t.backMatch;
  e = document.getElementById('backTerminal');
  if (e) e.textContent = t.backTerminal;

  e = document.getElementById('nextQuizBtn');
  if (e) e.textContent = t.nextBtn;

  e = document.getElementById('disclaimer');
  if (e) e.textContent = t.disclaimer;

  e = document.getElementById('bottomQuote');
  if (e) e.textContent = t.bottomQuote;

  e = document.getElementById('terminalInput');
  if (e) e.placeholder = t.termPlaceholder;
}

function toggleLang() {
  var n = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('cpuLang', n);
  location.reload();
}

document.addEventListener('DOMContentLoaded', function() {
  var s = localStorage.getItem('cpuLang') || 'zh';
  applyLang(s);
  var b = document.getElementById('langBtn');
  if (b) b.textContent = s === 'zh' ? 'EN' : '中文';
});
