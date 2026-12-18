// quiz.js
// 检测题部分

var qIdx = 0;
var answered = false;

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

function drawQ(idx) {
  var q = quizData[idx];
  if (!q) { endQuiz(); return; }

  document.getElementById('quizQuestion').textContent = q.q;
  var box = document.getElementById('quizOptions');
  box.innerHTML = '';
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('nextQuizBtn').style.display = 'none';
  answered = false;

  var idxList = [];
  for (var m = 0; m < q.options.length; m++) idxList.push(m);
  idxList = mixArr(idxList);

  for (var i = 0; i < idxList.length; i++) {
    var orig = idxList[i];
    var btn = document.createElement('div');
    btn.className = 'quiz-opt';
    btn.textContent = q.options[orig];
    btn.onclick = (function(oi, el) {
      return function() {
        if (answered) return;
        answered = true;
        var all = document.querySelectorAll('#quizOptions .quiz-opt');
        for (var j = 0; j < all.length; j++) {
          if (idxList[j] === q.correct) all[j].classList.add('correct');
          else if (j === oi) all[j].classList.add('wrong');
        }
        document.getElementById('quizFeedback').textContent = q.feedback;
        document.getElementById('nextQuizBtn').style.display = 'block';
        document.getElementById('nextQuizBtn').onclick = function() {
          qIdx++;
          if (qIdx < quizData.length) drawQ(qIdx);
          else endQuiz();
        };
      };
    })(i, btn);
    box.appendChild(btn);
  }
}

function endQuiz() {
  document.getElementById('quizSection').classList.add('hidden');
  var r = document.getElementById('rewardSection');
  if (currentLang === 'en') {
    r.innerHTML = '<div class="pizza-reward">Awesome! Here is your pizza!<br><span style="font-size:0.9rem;">The road ahead is wide open. Keep chasing, young one!</span></div>';
  } else {
    r.innerHTML = '<div class="pizza-reward">太棒了！奖励你一块披萨！<br><span style="font-size:0.9rem;">前路坦荡荡，少年勇敢追逐！</span></div>';
  }
}

window.onload = function() {
  drawQ(0);
};
