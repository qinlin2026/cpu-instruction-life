// match.js
// 连线部分

var pickedLeft = null;
var doneMatch = {};

function mixArr(a) {
  var b = a.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var t = b[i];
    b[i] = b[r];
    b[r] = t;
  }
  return b;
}

function drawMatch() {
  var lc = document.getElementById('leftCol');
  var rc = document.getElementById('rightCol');
  lc.innerHTML = '';
  rc.innerHTML = '';

  var leftCopy = mixArr(leftItems);
  var rightCopy = mixArr(rightItems);

  for (var i = 0; i < leftCopy.length; i++) {
    var item = leftCopy[i];
    var d = document.createElement('div');
    d.className = 'match-item';
    d.textContent = item.label;
    d.dataset.id = item.id;
    d.style.borderLeft = '6px solid ' + item.color;
    d.onclick = (function(id, el) {
      return function() { clickLeft(id, el); };
    })(item.id, d);
    lc.appendChild(d);
  }

  for (var j = 0; j < rightCopy.length; j++) {
    var ritem = rightCopy[j];
    var rd = document.createElement('div');
    rd.className = 'match-item';
    rd.textContent = ritem.label;
    rd.dataset.id = ritem.id;
    rd.onclick = (function(id, el) {
      return function() { clickRight(id, el); };
    })(ritem.id, rd);
    rc.appendChild(rd);
  }
}

function clickLeft(id, el) {
  if (el.classList.contains('matched')) return;
  var all = document.querySelectorAll('#leftCol .match-item');
  for (var i = 0; i < all.length; i++) all[i].classList.remove('selected');
  el.classList.add('selected');
  pickedLeft = id;

  if (currentLang === 'en') {
    document.getElementById('matchFeedback').textContent = 'Selected ' + el.textContent + ', now pick the right one.';
  } else {
    document.getElementById('matchFeedback').textContent = '选中了 ' + el.textContent + '，再点右边匹配项。';
  }
}

function clickRight(rightId, rightDiv) {
  if (rightDiv.classList.contains('matched')) return;
  if (!pickedLeft) {
    if (currentLang === 'en') {
      document.getElementById('matchFeedback').textContent = 'Click a left item first.';
    } else {
      document.getElementById('matchFeedback').textContent = '先点左边一个阶段。';
    }
    return;
  }

  var curLeft = null;
  for (var i = 0; i < leftItems.length; i++) {
    if (leftItems[i].id === pickedLeft) { curLeft = leftItems[i]; break; }
  }
  if (!curLeft) return;

  if (curLeft.matchId === rightId) {
    var le = document.querySelector('#leftCol .match-item[data-id="' + pickedLeft + '"]');
    if (le) { le.classList.remove('selected'); le.classList.add('matched'); }
    rightDiv.classList.add('matched');
    doneMatch[pickedLeft] = rightId;

    if (currentLang === 'en') {
      document.getElementById('matchFeedback').textContent = 'Correct! ' + curLeft.label + ' matches ' + rightDiv.textContent;
    } else {
      document.getElementById('matchFeedback').textContent = '正确！' + curLeft.label + ' 对应 ' + rightDiv.textContent;
    }

    // 这里写死是为了 demo 简单点，之后可以改 data
    var bin = '';
    if (curLeft.id === 'fetch') bin = '0x1000: 00100011 00010000 00000000 00000000';
    else if (curLeft.id === 'decode') bin = 'opcode=0110011, rd=00001, rs1=00010, rs2=00011';
    else if (curLeft.id === 'execute') bin = 'ALU: add x1, x2, x3 → 0x1004';
    else bin = 'write x1 (result=0x... )';

    // 直接把二进制塞进反馈里，省得再搞 addMessage
    document.getElementById('matchFeedback').textContent += '  [' + bin + ']';

    pickedLeft = null;

    var cnt = 0;
    for (var k in doneMatch) if (doneMatch.hasOwnProperty(k)) cnt++;
    if (cnt === 4) {
      if (currentLang === 'en') {
        document.getElementById('matchFeedback').textContent = 'All matched! Going to final quiz~';
      } else {
        document.getElementById('matchFeedback').textContent = '全部连对！进入最终检测题～';
      }
      setTimeout(function() { window.location.href = 'terminal.html'; }, 1200);
    }
  } else {
    if (currentLang === 'en') {
      document.getElementById('matchFeedback').textContent = 'Wrong, ' + curLeft.label + ' does not match ' + rightDiv.textContent + ', try again.';
    } else {
      document.getElementById('matchFeedback').textContent = '不对哦，' + curLeft.label + ' 不匹配 ' + rightDiv.textContent + '，再试试。';
    }
    var all = document.querySelectorAll('#leftCol .match-item');
    for (var k = 0; k < all.length; k++) all[k].classList.remove('selected');
    pickedLeft = null;
  }
}

window.onload = function() {
  drawMatch();
};
