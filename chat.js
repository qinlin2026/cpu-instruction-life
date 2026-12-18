// chat.js
// 问答部分

var curNode = 'Q1';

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

function addMsg(txt, me) {
  if (me === undefined) me = false;
  var ca = document.getElementById('chatArea');
  var row = document.createElement('div');
  row.className = 'message-row';
  var av = document.createElement('div');
  av.className = 'avatar';
  av.textContent = me ? 'U' : 'M';
  var bb = document.createElement('div');
  bb.className = 'bubble';
  bb.innerHTML = txt;
  row.appendChild(av);
  row.appendChild(bb);
  ca.appendChild(row);
  ca.scrollTop = ca.scrollHeight;
}

function resetChat() {
  document.getElementById('chatArea').innerHTML = '';
}

function goNode(id) {
  if (id === 'MATCH_START') {
    window.location.href = 'match.html';
    return;
  }
  var n = nodes[id];
  if (!n) { console.log('no node', id); return; }

  addMsg(n.text, false);

  var oa = document.getElementById('optionsArea');
  oa.innerHTML = '';

  var opts = mixArr(n.options);

  for (var i = 0; i < opts.length; i++) {
    var opt = opts[i];
    var btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = opt.text;
    btn.onclick = (function(o) {
      return function() {
        addMsg('👤 ' + o.text, true);
        addMsg(o.feedback, false);
        oa.innerHTML = '';

        if (o.next) {
          var cb = document.createElement('button');
          cb.className = 'continue-btn';
          if (currentLang === 'en') cb.textContent = '➡️ Continue';
          else cb.textContent = '➡️ 继续';
          cb.onclick = function() {
            cb.remove();
            if (o.next === 'MATCH_START') window.location.href = 'match.html';
            else goNode(o.next);
          };
          oa.appendChild(cb);
        } else {
          if (currentLang === 'en') addMsg('Done!', false);
          else addMsg('这段走完了！', false);
        }
      };
    })(opt);
    oa.appendChild(btn);
  }
}

function startChat() {
  resetChat();
  if (currentLang === 'en') {
    addMsg('Hey! I am your CPU guide. Let us chat about how instructions run.', false);
    addMsg('Ready to start?', false);
  } else {
    addMsg('嘿！我是你的CPU小导游，咱们随便聊聊指令怎么跑。', false);
    addMsg('准备好开始了吗？', false);
  }
  curNode = 'Q1';
  goNode('Q1');
}

window.onload = startChat;

var temp = 0; // 没用上，先留着
