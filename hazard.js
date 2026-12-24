// hazard.js 新增流水线冒险小交互

function hazardPick(n) {
  var fb = document.getElementById('matchFeedback');
  var area = document.getElementById('optionsArea');
  if (n === 1) {
    fb.textContent = currentLang === 'en'
      ? 'Simple and safe: stall one cycle until writeback finishes.'
      : '简单安全：停 1 个周期等写回完成。';
    fb.style.color = '#6fbf8f';
  } else if (n === 2) {
    fb.textContent = currentLang === 'en'
      ? 'Better performance: forwarding sends ALU result directly to the next instruction.'
      : '性能更好：前递把 ALU 结果直接送给下一条指令。';
    fb.style.color = '#e6a85c';
  } else {
    fb.textContent = currentLang === 'en'
      ? 'Nope, that would read stale x1 and get the wrong answer.'
      : '不行，那会读到旧的 x1，算错。';
    fb.style.color = '#c44536';
  }
  area.innerHTML = '';
  var btn = document.createElement('button');
  btn.className = 'continue-btn';
  btn.textContent = currentLang === 'en' ? 'Back to terminal' : '回到终端';
  btn.onclick = function() { window.location.href = 'terminal.html'; };
  area.appendChild(btn);
}
