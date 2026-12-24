// terminal.js
// 伪终端部分

var termIn = document.getElementById('terminalInput');
var termOut = document.getElementById('terminalOutput');

function runCmd(cmd) {
  var en = currentLang === 'en';
  var out = '';

  if (cmd === 'help') {
    if (en) out = 'Commands:\n  help\n  print add x1,x2,x3\n  show binary\n  decode 0x002081b3\n  fetch\n  decode\n  execute\n  writeback\n  life\n  clear';
    else out = '可用命令:\n  help\n  print add x1,x2,x3\n  show binary\n  decode 0x002081b3\n  fetch\n  decode\n  execute\n  writeback\n  life\n  clear';
  } else if (cmd === 'print add x1,x2,x3') {
    out = 'add x1,x2,x3 → binary: 0000000 00011 00010 000 00001 0110011\nopcode=0110011, rd=1, rs1=2, rs2=3';
  } else if (cmd === 'show binary') {
    out = 'PC: 0x1000  inst: 0x002081B3  bin: 00000000001000001000000110110011';
  } else if (cmd === 'decode 0x002081b3') {
    if (en) out = 'Decode: opcode=0x33 (R-type), rd=x1, rs1=x2, rs2=x3, funct3=0x0 (add)';
    else out = '解码: opcode=0x33 (R型), rd=x1, rs1=x2, rs2=x3, funct3=0x0 (add)';
  } else if (cmd === 'fetch') {
    if (en) out = 'Fetch: PC=0x1000 → mem[0x1000] = 0x002081B3 (add x1,x2,x3)\nPC -> 0x1004';
    else out = 'Fetch: PC=0x1000 → 内存[0x1000] = 0x002081B3 (add x1,x2,x3)\nPC更新为 0x1004';
  } else if (cmd === 'decode') {
    if (en) out = 'Decode: 0x002081B3 → opcode=0110011 (R-type), rd=1, rs1=2, rs2=3, funct3=000 (add)';
    else out = 'Decode: 指令 0x002081B3 → opcode=0110011 (R型), rd=1, rs1=2, rs2=3, funct3=000 (add)';
  } else if (cmd === 'execute') {
    if (en) out = 'Execute: ALU computes x2 + x3 = 0x10 + 0x20 = 0x30';
    else out = 'Execute: ALU 计算 x2 + x3 = 0x10 + 0x20 = 0x30';
  } else if (cmd === 'writeback') {
    if (en) out = 'Writeback: result 0x30 written to x1';
    else out = 'Writeback: 结果 0x30 写入寄存器 x1';
  } else if (cmd === 'life') {
    if (en) out = 'Lifecycle:\n1. Fetch\n2. Decode\n3. Execute\n4. Writeback\nPC+4 each step (32-bit)';
    else out = 'CPU指令生命周期:\n1. Fetch: 从PC地址取指令\n2. Decode: 解析指令字段\n3. Execute: ALU运算\n4. Writeback: 结果写回寄存器\nPC每步+4 (32位指令)';
  } else if (cmd === 'hazard') {
    if (currentLang === 'en') out = 'Pipeline hazard demo: add x1,x2,x3 followed by sub x4,x1,x5 -> x1 not ready, stall 1 cycle (or forwarding).';
    else out = '流水线冒险演示：add x1,x2,x3 后紧跟 sub x4,x1,x5 -> x1 还没好，停 1 周期（或前递）。';
  } else if (cmd === 'clear') {
    termOut.textContent = '';
    return;
  } else {
    if (en) out = 'Unknown: ' + cmd + '. Try help';
    else out = '未知命令: ' + cmd + '。试试 help';
  }

  termOut.textContent += '\n$ ' + cmd + '\n' + out;
  termOut.scrollTop = termOut.scrollHeight;
}

termIn.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    var c = termIn.value.trim().toLowerCase();
    termIn.value = '';
    if (c === '') return;
    runCmd(c);
  }
});

window.onload = function() {
  if (currentLang === 'en') termOut.textContent = 'Welcome! Type help for commands.\n';
  else termOut.textContent = '欢迎来到伪终端！输入 help 查看命令。\n';
};

function goToQuiz() {
  window.location.href = 'quiz.html';
}
