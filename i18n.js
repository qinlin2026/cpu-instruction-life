/* i18n.js 中英切换 v1.2 补全 */

var currentLang = localStorage.getItem('cpuLang') || 'zh';

var i18nText = {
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
    pizzaReward: '🍕 太棒了！奖励你一块披萨！<br><span style="font-size:0.9rem;">前路坦荡荡，少年勇敢追逐！</span>',
    hazardTitle: '流水线冒险',
    hazardTag: '新增彩蛋章',
    hazardHint: '⚡ 两条指令靠太近：add x1,x2,x3 后立刻 sub x4,x1,x5。x1 还没写回，怎么办？',
    hazardOpt1: '停 1 个周期等 x1',
    hazardOpt2: '前递（forwarding）绕过',
    hazardOpt3: '随便跑，错了再说',
    bittoolTitle: '指令拆解器 & 周期计数器',
    bittoolTag: 'v1.2 工具',
    splitTitle: '🔍 32位十六进制拆解（RISC-V R型）',
    splitBtn: '拆解',
    cycleTitle: '⏱️ 周期计数器 · 点一次执行一条 add',
    cycleBtn: '执行 add x1,x2,x3',
    backTerminal2: '返回终端',
    bittoolLink: '🧰 v1.2 工具：指令拆解器 & 周期计数器',
    hazardLink: '🆕 彩蛋章：流水线冒险',
    disclaimer: 'guided interactive simulation · preset outcomes · 不是真实CPU模拟器'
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
    pizzaReward: '🍕 Awesome! Here is your pizza!<br><span style="font-size:0.9rem;">The road ahead is wide open. Keep chasing, young one!</span>',
    hazardTitle: 'Pipeline Hazard',
    hazardTag: 'Bonus chapter',
    hazardHint: '⚡ Two instructions too close: add x1,x2,x3 then sub x4,x1,x5. x1 not written back yet, what to do?',
    hazardOpt1: 'Stall 1 cycle for x1',
    hazardOpt2: 'Forwarding bypass',
    hazardOpt3: 'Just run it, hope for the best',
    bittoolTitle: 'Bit Splitter & Cycle Counter',
    bittoolTag: 'v1.2 tools',
    splitTitle: '🔍 32-bit hex splitter (RISC-V R-type)',
    splitBtn: 'Split',
    cycleTitle: '⏱️ Cycle counter · click to run one add',
    cycleBtn: 'Run add x1,x2,x3',
    backTerminal2: 'Back to terminal',
    bittoolLink: '🧰 v1.2 tools: Bit Splitter & Cycle Counter',
    hazardLink: '🆕 Bonus: Pipeline Hazard',
    disclaimer: 'guided interactive simulation · preset outcomes · not a real CPU simulator'
  }
};

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('cpuLang', lang);
  var t = i18nText[lang];
  var e;

  e = document.getElementById('homeTitle'); if (e) e.innerHTML = t.homeTitle;
  e = document.getElementById('homeDesc'); if (e) e.innerHTML = t.homeDesc;
  e = document.getElementById('startBtn'); if (e) e.textContent = t.startBtn;

  e = document.getElementById('pageTitle');
  if (e) {
    var k = e.dataset.page;
    if (k === 'chat') e.textContent = t.chatTitle;
    else if (k === 'match') e.textContent = t.matchTitle;
    else if (k === 'terminal') e.textContent = t.terminalTitle;
    else if (k === 'quiz') e.textContent = t.quizTitle;
    else if (k === 'hazard') e.textContent = t.hazardTitle;
    else if (k === 'bittool') e.textContent = t.bittoolTitle;
  }
  e = document.getElementById('pageTag');
  if (e) {
    var k2 = e.dataset.page;
    if (k2 === 'chat') e.textContent = t.chatTag;
    else if (k2 === 'match') e.textContent = t.matchTag;
    else if (k2 === 'terminal') e.textContent = t.terminalTag;
    else if (k2 === 'quiz') e.textContent = t.quizTag;
    else if (k2 === 'hazard') e.textContent = t.hazardTag;
    else if (k2 === 'bittool') e.textContent = t.bittoolTag;
  }

  e = document.getElementById('matchHint'); if (e) e.textContent = t.matchHint;
  e = document.getElementById('matchSub'); if (e) e.textContent = t.matchSub;
  e = document.getElementById('termHeader'); if (e) e.textContent = t.terminalHeader;
  e = document.getElementById('termHint'); if (e) e.textContent = t.terminalHint;
  e = document.getElementById('goQuizBtn'); if (e) e.textContent = t.goQuiz;

  e = document.getElementById('backHome'); if (e) e.textContent = t.backHome;
  e = document.getElementById('backChat'); if (e) e.textContent = t.backChat;
  e = document.getElementById('backMatch'); if (e) e.textContent = t.backMatch;
  e = document.getElementById('backTerminal'); if (e) e.textContent = t.backTerminal;
  e = document.getElementById('backTerminal2'); if (e) e.textContent = t.backTerminal2;

  e = document.getElementById('nextQuizBtn'); if (e) e.textContent = t.nextBtn;
  e = document.getElementById('disclaimer'); if (e) e.textContent = t.disclaimer;

  // hazard 页
  e = document.getElementById('hazardHint'); if (e) e.textContent = t.hazardHint;
  e = document.getElementById('hazardOpt1'); if (e) e.textContent = t.hazardOpt1;
  e = document.getElementById('hazardOpt2'); if (e) e.textContent = t.hazardOpt2;
  e = document.getElementById('hazardOpt3'); if (e) e.textContent = t.hazardOpt3;

  // bittool 页
  e = document.getElementById('splitTitle'); if (e) e.textContent = t.splitTitle;
  e = document.getElementById('splitBtn'); if (e) e.textContent = t.splitBtn;
  e = document.getElementById('cycleTitle'); if (e) e.textContent = t.cycleTitle;
  e = document.getElementById('cycleBtn'); if (e) e.textContent = t.cycleBtn;

  // 入口链接
  e = document.getElementById('bittoolLink'); if (e) e.textContent = t.bittoolLink;
  e = document.getElementById('hazardLink'); if (e) e.textContent = t.hazardLink;
}

function toggleLang() {
  var next = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('cpuLang', next);
  location.reload();
}

document.addEventListener('DOMContentLoaded', function() {
  var saved = localStorage.getItem('cpuLang') || 'zh';
  applyLang(saved);
  var btn = document.getElementById('langBtn');
  if (btn) btn.textContent = saved === 'zh' ? 'EN' : '中文';
});
