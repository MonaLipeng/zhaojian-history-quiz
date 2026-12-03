const openChoice = -1;
function optionButton(label, index, current) {
  const style = index === openChoice ? ' class="open-choice"' : '';
  return '<button' + style + ' data-choice="' + index + '" aria-pressed="' + (current === index) + '">' + label + '</button>';
}
function answerEvidence(examples) {
  return '<section class="reading"><h2>从你的答案里看到的</h2><ul>' + examples.slice(0, 3).map(([prompt, answer]) =>
    '<li>' + prompt + '<br><strong>你选了「' + answer + '」</strong></li>').join('') + '</ul></section>';
}
function openResult(count, minimum) {
  const message = count === 0
    ? '这些场景都需要看具体情况，或者题里真的没有你的做法。这个结果把判断留给你。'
    : '有几题已经露出一点倾向，但还不够写成一份贴合你的报告。';
  return '<h1 tabindex="-1">先保留一点未知</h1><p>' + message + '</p><p>至少选出 ' + minimum + ' 个贴近你的具体回答，就能生成解读。可重测，也可以留着这份开放结果。</p>';
}
const {title, profiles, rows} = JSON.parse(document.querySelector('#data').textContent);
const view = document.querySelector('#view');
const key = 'zhaojian-series-' + location.pathname;
let answers = [];
let position = 0;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved) && saved.length <= rows.length && saved.every(n => Number.isInteger(n) && n >= openChoice && n < profiles.length)) answers = saved;
} catch {}
function render(html) {
  view.innerHTML = '<div class="stage">' + html + '</div>';
  view.querySelector('h1,h2').focus();
}
function question() {
  const [prompt, ...options] = rows[position];
  const order = options.map((_, i) => (i + position) % options.length);
  render('<p class="meta">第 ' + (position + 1) + ' / ' + rows.length + ' 题</p><progress aria-label="答题进度" value="' + (position + 1) + '" max="' + rows.length + '"></progress><h2 tabindex="-1">' + prompt + '</h2><div class="choices">' + order.map(i => optionButton(options[i], i, answers[position])).join('') + optionButton('要看具体情况／这些都不像我', openChoice, answers[position]) + '</div>' + (position ? '<button data-action="back">上一题</button>' : ''));
}
function result() {
  const scores = profiles.map((_, i) => answers.filter(n => n === i).length);
  const count = answers.filter(n => n !== openChoice).length;
  const actions = '<div class="actions"><button class="primary" data-action="start">重新测试</button></div>';
  if (count < 2) {
    render(openResult(count, 2) + actions);
    return;
  }
  const ranked = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a] || answers.lastIndexOf(b) - answers.lastIndexOf(a));
  const [winner, runner] = ranked;
  const [name, label, detail, praise] = profiles[winner];
  const examples = rows.flatMap(([prompt, ...choices], index) =>
    answers[index] === winner ? [[prompt, choices[winner]]] : []);
  const close = scores[runner] > 0 && scores[winner] - scores[runner] <= 1
    ? '<section class="reading"><h2>你还有另一面</h2><p>你的部分选择也接近「' + profiles[runner][0] + '」。' + profiles[runner][2] + '</p></section>'
    : '';
  render('<article class="result"><p class="meta">' + title + '</p><h1 tabindex="-1">' + name + '</h1><blockquote>' + label + '</blockquote><p class="brand-credit">小红书 · @模拟良品</p><section class="reading"><h2>你的做事方式</h2><p>' + detail + '</p><h2>值得被看见的地方</h2><p>' + praise + '</p></section>' + answerEvidence(examples) + close + '</article>' + actions);
}
view.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.action === 'start') {
    answers = [];
    position = 0;
  } else if (button.dataset.action === 'resume') {
    position = answers.length;
  } else if (button.dataset.action === 'back') {
    position--;
  } else {
    answers[position++] = Number(button.dataset.choice);
  }
  try { localStorage.setItem(key, JSON.stringify(answers)); } catch {}
  if (position === rows.length) result();
  else question();
});
render('<p class="meta">' + rows.length + ' 道生活情境题 · ' + profiles.length + ' 种结果</p><h1 tabindex="-1">' + title + '</h1><button class="primary" data-action="start">开始测试</button> ' + (answers.length ? '<button data-action="resume">' + (answers.length === rows.length ? '查看上次结果' : '继续答题') + '</button>' : ''));
