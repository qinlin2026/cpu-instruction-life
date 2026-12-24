// bittool.js 位拆解 + 周期计数器

var pcVal = 0x1000;
var cycleVal = 0;
var stageTimer = null;

function splitHex() {
  var raw = document.getElementById('hexIn').value.trim().replace(/^0x/i, '');
  var out = document.getElementById('splitOut');
  if (!/^[0-9a-fA-F]{8}$/.test(raw)) {
    out.textContent = currentLang === 'en' ? 'Need exactly 8 hex digits, e.g. 002081B3' : '需要正好 8 位十六进制，比如 002081B3';
    return;
  }
  var val = parseInt(raw, 16) >>> 0;
  var opcode = val & 0x7f;
  var rd = (val >>> 7) & 0x1f;
  var funct3 = (val >>> 12) & 0x7;
  var rs1 = (val >>> 15) & 0x1f;
  var rs2 = (val >>> 20) & 0x1f;
  var funct7 = (val >>> 25) & 0x7f;

  var bin = val.toString(2).padStart(32, '0');
  var lines = [];
  if (currentLang === 'en') {
    lines.push('binary: ' + bin);
    lines.push('opcode (7b) = 0b' + opcode.toString(2).padStart(7,'0') + '  (0x' + opcode.toString(16) + ')');
    lines.push('rd (5b)     = x' + rd);
    lines.push('funct3 (3b) = 0b' + funct3.toString(2).padStart(3,'0'));
    lines.push('rs1 (5b)    = x' + rs1);
    lines.push('rs2 (5b)    = x' + rs2);
    lines.push('funct7 (7b) = 0b' + funct7.toString(2).padStart(7,'0'));
    if (opcode === 0x33 && funct3 === 0 && funct7 === 0) {
      lines.push('=> looks like: add x' + rd + ', x' + rs1 + ', x' + rs2);
    }
  } else {
    lines.push('二进制: ' + bin);
    lines.push('opcode (7位) = 0b' + opcode.toString(2).padStart(7,'0') + '  (0x' + opcode.toString(16) + ')');
    lines.push('rd (5位)     = x' + rd);
    lines.push('funct3 (3位) = 0b' + funct3.toString(2).padStart(3,'0'));
    lines.push('rs1 (5位)    = x' + rs1);
    lines.push('rs2 (5位)    = x' + rs2);
    lines.push('funct7 (7位) = 0b' + funct7.toString(2).padStart(7,'0'));
    if (opcode === 0x33 && funct3 === 0 && funct7 === 0) {
      lines.push('=> 看起来是: add x' + rd + ', x' + rs1 + ', x' + rs2);
    }
  }
  out.textContent = lines.join('\n');
}

function runOneCycle() {
  if (stageTimer) clearTimeout(stageTimer);
  var stages = ['stFetch', 'stDecode', 'stExecute', 'stWriteback'];
  stages.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) { el.style.background = ''; el.style.color = ''; }
  });

  pcVal += 4;
  cycleVal += 4; // 简化：4阶段各算1，合起来4个时间单位

  var i = 0;
  function light() {
    if (i > 0) {
      var prev = document.getElementById(stages[i-1]);
      if (prev) { prev.style.background = '#1e3749'; }
    }
    if (i < stages.length) {
      var cur = document.getElementById(stages[i]);
      if (cur) {
        cur.style.background = '#e6a85c';
        cur.style.color = '#1b2b36';
      }
      i++;
      stageTimer = setTimeout(light, 320);
    } else {
      var out = document.getElementById('cycleOut');
      if (out) {
        out.textContent = currentLang === 'en'
          ? 'Done. PC = 0x' + pcVal.toString(16).toUpperCase() + ' · cycle ' + cycleVal
          : '完成。PC = 0x' + pcVal.toString(16).toUpperCase() + ' · 周期 ' + cycleVal;
      }
    }
  }
  light();
}

window.onload = function() {
  splitHex();
  if (currentLang === 'en') {
    document.getElementById('splitTitle').textContent = '🔍 32-bit hex splitter (RISC-V R-type)';
    document.getElementById('cycleTitle').textContent = '⏱️ Cycle counter · click to run one add';
    document.getElementById('splitBtn').textContent = 'Split';
    document.getElementById('cycleBtn').textContent = 'Run add x1,x2,x3';
  }
};
