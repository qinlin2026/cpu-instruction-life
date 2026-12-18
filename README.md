# The Life of a CPU Instruction / CPU 指令的一生

一个朋友聊天式的 CPU 指令互动小页面。中英双语，手机和电脑都能跑。
A friend-chat style interactive page about how a CPU instruction runs. Bilingual (Chinese / English), works on both phone and desktop.

---

## 为什么做这个项目 / Why this project

**中文**

学 CPU 指令的时候，课本上写的是 Fetch → Decode → Execute → Writeback，但看完还是不知道它到底在干嘛。这个项目想做的事很简单：不讲课，就像朋友聊天一样，一问一答，答错了也没关系，会告诉你为什么错，然后接着往下聊。聊完四步，再玩一个连线，再进一个假终端敲几条命令，最后做几道小题，全对就给一块披萨（文字版的）。

整条流程大概 5 分钟，不需要先修什么课，也不需要装任何东西，打开网页就能玩。

**English**

When you learn CPU instructions, textbooks say Fetch → Decode → Execute → Writeback, but after reading it you still don't really know what it's doing. This project does something simple: no lectures. Just a friend-chat style Q&A. Wrong answers are fine — you get told why it's wrong, then the chat keeps going. After the four steps, there's a matching game, then a fake terminal where you type a few commands, then a short quiz. Get everything right and you get a pizza (text version).

The whole thing takes about 5 minutes. No prerequisites, nothing to install. Open the page and play.

---

## 教学理念 / Teaching philosophy

**中文**

1. **错了也有解释，不是直接回退。** 每个错误选项都有自己的反馈，告诉你为什么不对，然后把你带到同一个知识点的另一个问法上，而不是让你从头再来。
2. **聊天，不是讲课。** 语气是朋友之间的，不是老师对学生的。可以开玩笑，可以说“哈哈这个不对”，但知识点是准的。
3. **顺序打乱。** 每次打开页面，选项顺序和连线左右顺序都会打乱，避免靠位置记答案。
4. **做一遍比看一遍强。** 连线、终端、检测题都是动手环节，不是选择题看完了就完事。
5. **中英双语对齐。** 中文版和英文版内容一一对应，不是机翻凑数。切语言时整页刷新，数据按语言重新加载。
6. **不追求完美。** 代码里有冗余变量、重复函数、命名不统一的地方，这是故意的，因为这是一个学生项目，不是工业级代码。能跑、能读、能改，就够了。

**English**

1. **Wrong answers still get explained.** Every wrong option has its own feedback telling you why it's wrong, then takes you to another question on the same concept — not back to the start.
2. **Chat, not lecture.** The tone is between friends, not teacher-to-student. Jokes are fine, “haha that's wrong” is fine, but the knowledge is accurate.
3. **Shuffled every time.** Option order and matching left/right order are shuffled on every page load, so you can't memorize by position.
4. **Doing beats reading.** Matching, terminal, and quiz are hands-on. It's not just reading multiple-choice questions.
5. **Chinese and English are aligned.** The two versions correspond one-to-one, not machine-translated filler. Switching language reloads the page and reloads data by language.
6. **Not chasing perfection.** There are redundant variables, duplicated functions, inconsistent naming. That's intentional — this is a student project, not production code. If it runs, reads, and can be modified, that's enough.

---

## 流程 / Flow

**中文**

主页 → 朋友问答 → 四色连线 → 伪终端 → 最终检测 → 披萨

- **主页**：点“开始学习”进入问答。
- **朋友问答**：约 1–2 分钟，每个问题 2–3 个选项，答错有解析。
- **四色连线**：把 Fetch / Decode / Execute / Writeback 和对应功能连起来。连对一组，反馈里会显示一段二进制片段。
- **伪终端**：输入 `help` 看命令，可以模拟 fetch、decode、execute、writeback，也可以 `life` 看完整生命周期。
- **最终检测**：6 道选择题，选项顺序打乱。全做完给披萨。

**English**

Home → Friendly Q&A → Four-color Matching → Pseudo Terminal → Final Quiz → Pizza

- **Home**: click “Start Learning” to enter Q&A.
- **Friendly Q&A**: about 1–2 minutes. Each question has 2–3 options. Wrong answers get explained.
- **Four-color Matching**: match Fetch / Decode / Execute / Writeback with their functions. Each correct match shows a binary snippet in the feedback.
- **Pseudo Terminal**: type `help` to see commands. You can simulate fetch, decode, execute, writeback, or `life` for the full lifecycle.
- **Final Quiz**: 6 multiple-choice questions, options shuffled. Finish all and get a pizza.

---

## 文件说明 / Files

**中文**

| 文件 | 干嘛的 |
|------|--------|
| `index.html` | 主页 |
| `chat.html` | 朋友问答 |
| `match.html` | 四色连线 |
| `terminal.html` | 伪终端 |
| `quiz.html` | 最终检测 |
| `style.css` | 公共样式，手机和电脑都适配 |
| `data.js` | 所有题目、连线、检测题数据，中英双语 |
| `i18n.js` | 语言切换，切完刷新页面 |
| `chat.js` | 问答逻辑 |
| `match.js` | 连线逻辑 |
| `terminal.js` | 终端逻辑 |
| `quiz.js` | 检测逻辑 |

**English**

| File | What it does |
|------|--------------|
| `index.html` | Home page |
| `chat.html` | Friendly Q&A |
| `match.html` | Four-color matching |
| `terminal.html` | Pseudo terminal |
| `quiz.html` | Final quiz |
| `style.css` | Shared styles, responsive for phone and desktop |
| `data.js` | All Q&A, matching, quiz data, bilingual |
| `i18n.js` | Language switch, reloads page after switching |
| `chat.js` | Q&A logic |
| `match.js` | Matching logic |
| `terminal.js` | Terminal logic |
| `quiz.js` | Quiz logic |

---

## 怎么加题目 / How to add questions

**中文**

改 `data.js` 里的 `nodesZh` 和 `nodesEn`，两个版本都要加，保持对齐。加完刷新页面就能看到。

连线题改 `leftItemsZh/En` 和 `rightItemsZh/En`。检测题改 `quizDataZh/En`。

**English**

Edit `nodesZh` and `nodesEn` in `data.js`. Add to both versions and keep them aligned. Refresh the page after editing.

For matching, edit `leftItemsZh/En` and `rightItemsZh/En`. For quiz, edit `quizDataZh/En`.

---

## 怎么跑 / How to run

**中文**

直接双击 `index.html`，或者用本地服务器：

```bash
python3 -m http.server 8000
# 然后打开 http://localhost:8000
English

Double-click index.html, or use a local server:

python3 -m http.server 8000
# then open http://localhost:8000
语言切换 / Language switch
中文

右上角按钮切中英文。切换后整页刷新，数据按语言重新加载。选择会存在 localStorage 里，下次打开还是上次的语言。

English

Use the button at the top right to switch between Chinese and English. The page reloads and data reloads by language. The choice is stored in localStorage, so next time it opens in the same language.

说明 / Notes
中文

这是一个 guided interactive simulation，所有输出都是预设好的，不是真实的 CPU 模拟器。终端里的命令只返回预设文本，不执行真实运算。披萨是文字版的，没有图片。

English

This is a guided interactive simulation. All outputs are preset. It is not a real CPU simulator. Commands in the terminal only return preset text and do not execute real computation. The pizza is text-only, no image.

合规声明 / Compliance
guided interactive simulation · preset outcomes · not a real CPU simulator
guided interactive simulation · preset outcomes · 不是真实 CPU 模拟器
