// data.js
// 题目和连线数据都在这

var currentLang = localStorage.getItem('cpuLang') || 'zh';

var nodesZh = {
  Q1: {
    text: "🚀 指令刚到CPU，第一步干嘛？",
    options: [
      { text: "Decode (解码)", feedback: "😯 还没取进来呢！必须先 Fetch (取指)。", next: "Q1b" },
      { text: "Fetch using PC", feedback: "✅ 对！PC 给地址，去内存取指令。", next: "Q2A" },
      { text: "Writeback", feedback: "🤔 结果还没算，写什么写？先取指！", next: "Q1c" }
    ]
  },
  Q1b: {
    text: "😅 那为什么 Fetch 要用 PC 呢？",
    options: [
      { text: "PC 存着当前指令地址", feedback: "👍 没错，PC 就是程序计数器。", next: "Q2A" },
      { text: "PC 用来存数据", feedback: "❌ 不对，PC 是指令地址。", next: "Q1b2" },
      { text: "因为PC是遥控器", feedback: "😂 遥控器？嗯… 其实它是指令指针啦。", next: "Q1b2" }
    ]
  },
  Q1b2: {
    text: "😉 再记一下：PC = Program Counter，放当前指令地址。",
    options: [{ text: "懂了，继续", feedback: "👌 走起。", next: "Q2A" }]
  },
  Q1c: {
    text: "🤨 Writeback 什么时候发生？",
    options: [
      { text: "在Execute之后", feedback: "✅ 对，算完才写回。", next: "Q2A" },
      { text: "在Fetch之前", feedback: "😵 那乱套了，先取指再算再写回。", next: "Q1c2" },
      { text: "随时都可以", feedback: "🙅 不行，顺序不能乱。", next: "Q1c2" }
    ]
  },
  Q1c2: {
    text: "😌 记住顺序：Fetch → Decode → Execute → Writeback",
    options: [{ text: "好", feedback: "👍 继续。", next: "Q2A" }]
  },
  Q2A: {
    text: "📌 PC=0x1000，取到 32 位指令，下一条在哪？",
    options: [
      { text: "0x1002", feedback: "❌ 32位=4字节，不是2字节。", next: "Q2A2" },
      { text: "0x1004", feedback: "✅ 对！PC+4。", next: "Q3A" },
      { text: "0x2000", feedback: "🤔 跳太远，顺序执行是+4。", next: "Q2A3" }
    ]
  },
  Q2A2: {
    text: "🧐 那 32 位指令占几个字节？",
    options: [
      { text: "4字节", feedback: "✅ 对，所以PC+4。", next: "Q3A" },
      { text: "2字节", feedback: "❌ 那是16位指令，这里是32位。", next: "Q2A2b" },
      { text: "8字节", feedback: "😅 那成64位了。", next: "Q2A2b" }
    ]
  },
  Q2A2b: {
    text: "😎 32位=4字节，PC每次+4。",
    options: [{ text: "好的", feedback: "✅ 继续。", next: "Q3A" }]
  },
  Q2A3: {
    text: "🤓 顺序执行时PC怎么变？",
    options: [
      { text: "+4", feedback: "✅ 对。", next: "Q3A" },
      { text: "+2", feedback: "❌ 错。", next: "Q2A3b" },
      { text: "不变", feedback: "😵 那死循环了。", next: "Q2A3b" }
    ]
  },
  Q2A3b: {
    text: "📖 记住：32位指令 PC+4。",
    options: [{ text: "OK", feedback: "👍", next: "Q3A" }]
  },
  Q3A: {
    text: "🔍 Decode 阶段拆什么？",
    options: [
      { text: "opcode/rd/rs1/rs2", feedback: "✅ 对，指令字段。", next: "Q4A" },
      { text: "只有 opcode", feedback: "🤔 寄存器也要知道啊。", next: "Q3A2" },
      { text: "PC 和内存", feedback: "❌ 那是取指的事。", next: "Q3A3" }
    ]
  },
  Q3A2: {
    text: "🧩 光有 opcode 够吗？",
    options: [
      { text: "不够，还要寄存器号", feedback: "✅ 对。", next: "Q4A" },
      { text: "够了", feedback: "😅 那不知道加哪个寄存器。", next: "Q3A2b" }
    ]
  },
  Q3A2b: {
    text: "😉 指令里包含 rd, rs1, rs2 等字段。",
    options: [{ text: "明白", feedback: "👌", next: "Q4A" }]
  },
  Q3A3: {
    text: "🤨 PC 和内存是 Decode 管的吗？",
    options: [
      { text: "不是，那是 Fetch", feedback: "✅ 对。", next: "Q4A" },
      { text: "是", feedback: "❌ 错。", next: "Q3A3b" }
    ]
  },
  Q3A3b: {
    text: "😌 Decode 只拆指令字段。",
    options: [{ text: "好", feedback: "👍", next: "Q4A" }]
  },
  Q4A: {
    text: "⚡ add x1, x2, x3，ALU 干什么？",
    options: [
      { text: "x1 = x2 + x3", feedback: "✅ 完全正确！", next: "Q5A" },
      { text: "x1 = x2 * x3", feedback: "❌ 是加法不是乘法。", next: "Q4A2" },
      { text: "x1 = x2 - x3", feedback: "❌ 不是减法。", next: "Q4A3" }
    ]
  },
  Q4A2: {
    text: "😯 那 add 是做什么运算？",
    options: [
      { text: "加法", feedback: "✅ 对。", next: "Q5A" },
      { text: "乘法", feedback: "❌ 错。", next: "Q4A2b" }
    ]
  },
  Q4A2b: {
    text: "😅 add 就是加法。",
    options: [{ text: "懂了", feedback: "👍", next: "Q5A" }]
  },
  Q4A3: {
    text: "🤔 那 sub 才是减法。add 呢？",
    options: [
      { text: "加法", feedback: "✅ 对。", next: "Q5A" },
      { text: "减法", feedback: "😵 不，add是加法。", next: "Q4A3b" }
    ]
  },
  Q4A3b: {
    text: "📌 add = 加法。",
    options: [{ text: "OK", feedback: "👌", next: "Q5A" }]
  },
  Q5A: {
    text: "💾 Writeback 阶段，结果写到哪里？",
    options: [
      { text: "寄存器堆 (Register File)", feedback: "✅ 对！x1 就在寄存器里。", next: "Q6A" },
      { text: "内存", feedback: "🤔 寄存器指令默认写寄存器。", next: "Q5A2" },
      { text: "PC", feedback: "😵 PC 是指令地址，不是数据。", next: "Q5A2" }
    ]
  },
  Q5A2: {
    text: "📦 那 register file 是干嘛的？",
    options: [
      { text: "存寄存器值", feedback: "✅ 对。", next: "Q6A" },
      { text: "存指令", feedback: "❌ 指令在内存里。", next: "Q5A3" }
    ]
  },
  Q5A3: {
    text: "😌 寄存器堆存 x0–x31 这些寄存器。",
    options: [{ text: "懂了", feedback: "👍", next: "Q6A" }]
  },
  Q6A: {
    text: "🤖 AI 的矩阵运算，CPU 怎么处理？",
    options: [
      { text: "一条条加减乘指令慢慢算", feedback: "✅ 对，CPU 是串行的。", next: "Q7A" },
      { text: "一条指令搞定全部", feedback: "😅 那得超级指令，现实是很多条。", next: "Q6A2" },
      { text: "用 GPU 更好", feedback: "👍 对！GPU 并行快。", next: "Q6A3" }
    ]
  },
  Q6A2: {
    text: "🧮 那 AI 运算本质是什么？",
    options: [
      { text: "海量重复的加减乘", feedback: "✅ 对。", next: "Q7A" },
      { text: "魔法", feedback: "😂 不是魔法，是算术。", next: "Q6A2b" }
    ]
  },
  Q6A2b: {
    text: "📌 AI 底层就是矩阵乘加，拆成很多小指令。",
    options: [{ text: "好", feedback: "👌", next: "Q7A" }]
  },
  Q6A3: {
    text: "⚡ GPU 为什么快？",
    options: [
      { text: "很多小核心并行", feedback: "✅ 对！", next: "Q7A" },
      { text: "单核频率高", feedback: "❌ 主要是并行。", next: "Q6A3b" }
    ]
  },
  Q6A3b: {
    text: "😎 GPU 靠并行，CPU 靠串行+缓存。",
    options: [{ text: "明白", feedback: "👍", next: "Q7A" }]
  },
  Q7A: {
    text: "🧩 编译器怎么帮助并行？",
    options: [
      { text: "把大矩阵拆成小块", feedback: "✅ 对，然后分给多个核心。", next: "MATCH_START" },
      { text: "什么都不做", feedback: "😅 那要编译器干嘛。", next: "Q7A2" },
      { text: "把代码变成一条指令", feedback: "❌ 不可能。", next: "Q7A2" }
    ]
  },
  Q7A2: {
    text: "📚 编译器会做循环展开、分块等优化。",
    options: [{ text: "了解", feedback: "👍 进入连线！", next: "MATCH_START" }]
  }
};

var nodesEn = {
  Q1: {
    text: "🚀 An instruction just arrived at the CPU. First step?",
    options: [
      { text: "Decode", feedback: "😯 Not fetched yet! Must Fetch first.", next: "Q1b" },
      { text: "Fetch using PC", feedback: "✅ Right! PC gives the address, go fetch from memory.", next: "Q2A" },
      { text: "Writeback", feedback: "🤔 Nothing to write yet. Fetch first!", next: "Q1c" }
    ]
  },
  Q1b: {
    text: "😅 So why does Fetch use PC?",
    options: [
      { text: "PC holds the current instruction address", feedback: "👍 Exactly. PC is the Program Counter.", next: "Q2A" },
      { text: "PC stores data", feedback: "❌ No, PC is an instruction address.", next: "Q1b2" },
      { text: "Because PC is a remote control", feedback: "😂 Remote control? Well… it's an instruction pointer.", next: "Q1b2" }
    ]
  },
  Q1b2: {
    text: "😉 Remember: PC = Program Counter, holds current instruction address.",
    options: [{ text: "Got it, continue", feedback: "👌 Let's go.", next: "Q2A" }]
  },
  Q1c: {
    text: "🤨 When does Writeback happen?",
    options: [
      { text: "After Execute", feedback: "✅ Right, write back after computing.", next: "Q2A" },
      { text: "Before Fetch", feedback: "😵 That's chaos. Fetch first, then compute, then write back.", next: "Q1c2" },
      { text: "Anytime", feedback: "🙅 No, order matters.", next: "Q1c2" }
    ]
  },
  Q1c2: {
    text: "😌 Remember the order: Fetch → Decode → Execute → Writeback",
    options: [{ text: "OK", feedback: "👍 Continue.", next: "Q2A" }]
  },
  Q2A: {
    text: "📌 PC=0x1000, fetched a 32-bit instruction. Where is the next one?",
    options: [
      { text: "0x1002", feedback: "❌ 32-bit = 4 bytes, not 2.", next: "Q2A2" },
      { text: "0x1004", feedback: "✅ Right! PC+4.", next: "Q3A" },
      { text: "0x2000", feedback: "🤔 Too far. Sequential execution is +4.", next: "Q2A3" }
    ]
  },
  Q2A2: {
    text: "🧐 So how many bytes is a 32-bit instruction?",
    options: [
      { text: "4 bytes", feedback: "✅ Right, so PC+4.", next: "Q3A" },
      { text: "2 bytes", feedback: "❌ That's 16-bit. This is 32-bit.", next: "Q2A2b" },
      { text: "8 bytes", feedback: "😅 That would be 64-bit.", next: "Q2A2b" }
    ]
  },
  Q2A2b: {
    text: "😎 32-bit = 4 bytes, PC increments by 4 each time.",
    options: [{ text: "OK", feedback: "✅ Continue.", next: "Q3A" }]
  },
  Q2A3: {
    text: "🤓 How does PC change in sequential execution?",
    options: [
      { text: "+4", feedback: "✅ Right.", next: "Q3A" },
      { text: "+2", feedback: "❌ Wrong.", next: "Q2A3b" },
      { text: "Unchanged", feedback: "😵 That would be an infinite loop.", next: "Q2A3b" }
    ]
  },
  Q2A3b: {
    text: "📖 Remember: 32-bit instruction, PC+4.",
    options: [{ text: "OK", feedback: "👍", next: "Q3A" }]
  },
  Q3A: {
    text: "🔍 What does Decode unpack?",
    options: [
      { text: "opcode/rd/rs1/rs2", feedback: "✅ Right, the instruction fields.", next: "Q4A" },
      { text: "Only opcode", feedback: "🤔 Register numbers matter too.", next: "Q3A2" },
      { text: "PC and memory", feedback: "❌ That's Fetch's job.", next: "Q3A3" }
    ]
  },
  Q3A2: {
    text: "🧩 Is opcode alone enough?",
    options: [
      { text: "No, need register numbers too", feedback: "✅ Right.", next: "Q4A" },
      { text: "Enough", feedback: "😅 Then you don't know which registers to add.", next: "Q3A2b" }
    ]
  },
  Q3A2b: {
    text: "😉 Instructions contain fields like rd, rs1, rs2.",
    options: [{ text: "Got it", feedback: "👌", next: "Q4A" }]
  },
  Q3A3: {
    text: "🤨 Does Decode handle PC and memory?",
    options: [
      { text: "No, that's Fetch", feedback: "✅ Right.", next: "Q4A" },
      { text: "Yes", feedback: "❌ Wrong.", next: "Q3A3b" }
    ]
  },
  Q3A3b: {
    text: "😌 Decode only unpacks instruction fields.",
    options: [{ text: "OK", feedback: "👍", next: "Q4A" }]
  },
  Q4A: {
    text: "⚡ add x1, x2, x3 — what does the ALU do?",
    options: [
      { text: "x1 = x2 + x3", feedback: "✅ Exactly!", next: "Q5A" },
      { text: "x1 = x2 * x3", feedback: "❌ It's addition, not multiplication.", next: "Q4A2" },
      { text: "x1 = x2 - x3", feedback: "❌ Not subtraction.", next: "Q4A3" }
    ]
  },
  Q4A2: {
    text: "😯 So what operation is add?",
    options: [
      { text: "Addition", feedback: "✅ Right.", next: "Q5A" },
      { text: "Multiplication", feedback: "❌ Wrong.", next: "Q4A2b" }
    ]
  },
  Q4A2b: {
    text: "😅 add means addition.",
    options: [{ text: "Got it", feedback: "👍", next: "Q5A" }]
  },
  Q4A3: {
    text: "🤔 sub is subtraction. What about add?",
    options: [
      { text: "Addition", feedback: "✅ Right.", next: "Q5A" },
      { text: "Subtraction", feedback: "😵 No, add is addition.", next: "Q4A3b" }
    ]
  },
  Q4A3b: {
    text: "📌 add = addition.",
    options: [{ text: "OK", feedback: "👌", next: "Q5A" }]
  },
  Q5A: {
    text: "💾 In Writeback, where does the result go?",
    options: [
      { text: "Register File", feedback: "✅ Right! x1 lives in registers.", next: "Q6A" },
      { text: "Memory", feedback: "🤔 Register instructions default to registers.", next: "Q5A2" },
      { text: "PC", feedback: "😵 PC holds instruction address, not data.", next: "Q5A2" }
    ]
  },
  Q5A2: {
    text: "📦 What is the register file for?",
    options: [
      { text: "Stores register values", feedback: "✅ Right.", next: "Q6A" },
      { text: "Stores instructions", feedback: "❌ Instructions are in memory.", next: "Q5A3" }
    ]
  },
  Q5A3: {
    text: "😌 The register file holds x0–x31.",
    options: [{ text: "Got it", feedback: "👍", next: "Q6A" }]
  },
  Q6A: {
    text: "🤖 How does the CPU handle AI matrix operations?",
    options: [
      { text: "One add/mul instruction at a time", feedback: "✅ Right, CPU is serial.", next: "Q7A" },
      { text: "One instruction does everything", feedback: "😅 That would need a super instruction. Reality is many.", next: "Q6A2" },
      { text: "GPU is better", feedback: "👍 Right! GPU is parallel and fast.", next: "Q6A3" }
    ]
  },
  Q6A2: {
    text: "🧮 What is AI computation essentially?",
    options: [
      { text: "Massive repeated add/mul", feedback: "✅ Right.", next: "Q7A" },
      { text: "Magic", feedback: "😂 Not magic, just arithmetic.", next: "Q6A2b" }
    ]
  },
  Q6A2b: {
    text: "📌 AI is matrix multiply-add, broken into many small instructions.",
    options: [{ text: "OK", feedback: "👌", next: "Q7A" }]
  },
  Q6A3: {
    text: "⚡ Why is GPU fast?",
    options: [
      { text: "Many small cores in parallel", feedback: "✅ Right!", next: "Q7A" },
      { text: "High single-core frequency", feedback: "❌ Mainly parallelism.", next: "Q6A3b" }
    ]
  },
  Q6A3b: {
    text: "😎 GPU relies on parallelism; CPU relies on serial + cache.",
    options: [{ text: "Got it", feedback: "👍", next: "Q7A" }]
  },
  Q7A: {
    text: "🧩 How does the compiler help parallelism?",
    options: [
      { text: "Split big matrices into small blocks", feedback: "✅ Right, then distribute to cores.", next: "MATCH_START" },
      { text: "Do nothing", feedback: "😅 Then why have a compiler.", next: "Q7A2" },
      { text: "Turn code into one instruction", feedback: "❌ Impossible.", next: "Q7A2" }
    ]
  },
  Q7A2: {
    text: "📚 Compilers do loop unrolling, blocking, etc.",
    options: [{ text: "Understood", feedback: "👍 Go to matching!", next: "MATCH_START" }]
  }
};

var nodes = currentLang === 'en' ? nodesEn : nodesZh;

var quizDataZh = [
  { q: "1. PC 在取指阶段的作用是什么？", options: ["存数据", "存当前指令地址", "存运算结果", "存寄存器号"], correct: 1, feedback: "PC = Program Counter，存当前指令地址。" },
  { q: "2. 32 位指令执行后，PC 通常怎么变？", options: ["+2", "+4", "+8", "不变"], correct: 1, feedback: "32位=4字节，所以 PC+4。" },
  { q: "3. Decode 阶段主要做什么？", options: ["取指令", "解析指令字段", "ALU运算", "写回结果"], correct: 1, feedback: "Decode 解析 opcode、寄存器号等字段。" },
  { q: "4. add x1, x2, x3 的 ALU 操作是？", options: ["x1 = x2 * x3", "x1 = x2 + x3", "x1 = x2 - x3", "x1 = x2 | x3"], correct: 1, feedback: "add 就是加法。" },
  { q: "5. Writeback 阶段的结果通常写到哪里？", options: ["内存", "PC", "寄存器堆", "硬盘"], correct: 2, feedback: "寄存器指令的结果写回寄存器堆。" },
  { q: "6. AI 矩阵运算在 CPU 上本质是什么？", options: ["一条超级指令", "海量重复的加减乘", "图形渲染", "网络传输"], correct: 1, feedback: "矩阵运算拆成很多加减乘指令。" }
];

var quizDataEn = [
  { q: "1. What does PC do during Fetch?", options: ["Store data", "Hold current instruction address", "Store results", "Store register numbers"], correct: 1, feedback: "PC = Program Counter, holds current instruction address." },
  { q: "2. After a 32-bit instruction, how does PC change?", options: ["+2", "+4", "+8", "Unchanged"], correct: 1, feedback: "32-bit = 4 bytes, so PC+4." },
  { q: "3. What does Decode mainly do?", options: ["Fetch instruction", "Unpack instruction fields", "ALU compute", "Write back result"], correct: 1, feedback: "Decode unpacks opcode, register numbers, etc." },
  { q: "4. ALU operation for add x1, x2, x3?", options: ["x1 = x2 * x3", "x1 = x2 + x3", "x1 = x2 - x3", "x1 = x2 | x3"], correct: 1, feedback: "add is addition." },
  { q: "5. Where does Writeback usually write to?", options: ["Memory", "PC", "Register File", "Hard disk"], correct: 2, feedback: "Register instructions write back to the register file." },
  { q: "6. AI matrix operations on CPU are essentially?", options: ["One super instruction", "Massive repeated add/mul", "Graphics rendering", "Network transfer"], correct: 1, feedback: "Matrix operations break into many add/mul instructions." }
];

var quizData = currentLang === 'en' ? quizDataEn : quizDataZh;

var leftItemsZh = [
  { id: 'fetch', label: 'Fetch', matchId: 'fetch_func', color: '#ff6b6b' },
  { id: 'decode', label: 'Decode', matchId: 'decode_func', color: '#feca57' },
  { id: 'execute', label: 'Execute', matchId: 'execute_func', color: '#48dbfb' },
  { id: 'writeback', label: 'Writeback', matchId: 'writeback_func', color: '#1dd1a1' }
];

var rightItemsZh = [
  { id: 'fetch_func', label: '取指令 (PC→内存)' },
  { id: 'decode_func', label: '解析指令字段' },
  { id: 'execute_func', label: 'ALU 运算' },
  { id: 'writeback_func', label: '结果写回寄存器' }
];

var leftItemsEn = [
  { id: 'fetch', label: 'Fetch', matchId: 'fetch_func', color: '#ff6b6b' },
  { id: 'decode', label: 'Decode', matchId: 'decode_func', color: '#feca57' },
  { id: 'execute', label: 'Execute', matchId: 'execute_func', color: '#48dbfb' },
  { id: 'writeback', label: 'Writeback', matchId: 'writeback_func', color: '#1dd1a1' }
];

var rightItemsEn = [
  { id: 'fetch_func', label: 'Fetch instruction (PC→memory)' },
  { id: 'decode_func', label: 'Unpack instruction fields' },
  { id: 'execute_func', label: 'ALU operation' },
  { id: 'writeback_func', label: 'Write result to register' }
];

var leftItems = currentLang === 'en' ? leftItemsEn : leftItemsZh;
var rightItems = currentLang === 'en' ? rightItemsEn : rightItemsZh;
