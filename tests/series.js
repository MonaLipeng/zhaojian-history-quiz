const {title, profiles, rows} = JSON.parse(document.querySelector('#data').textContent);
const view = document.querySelector('#view');
const key = 'zhaojian-series-' + location.pathname;
let answers = [];
let position = 0;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved) && saved.length <= rows.length && saved.every(n => Number.isInteger(n) && n >= 0 && n < profiles.length)) answers = saved;
} catch {}
function render(html) {
  view.innerHTML = '<div class="stage">' + html + '</div>';
  view.querySelector('h1,h2').focus();
}
function question() {
  const [prompt, ...options] = rows[position];
  const order = options.map((_, i) => (i + position) % options.length);
  render('<p class="meta">第 ' + (position + 1) + ' / ' + rows.length + ' 题</p><progress aria-label="答题进度" value="' + (position + 1) + '" max="' + rows.length + '"></progress><h2 tabindex="-1">' + prompt + '</h2><div class="choices">' + order.map(i => '<button data-choice="' + i + '" aria-pressed="' + (answers[position] === i) + '">' + options[i] + '</button>').join('') + '</div>' + (position ? '<button data-action="back">上一题</button>' : ''));
}
function result() {
  const scores = profiles.map((_, i) => answers.filter(n => n === i).length);
  const winner = [...answers].reverse().find(i => scores[i] === Math.max(...scores));
  const [name, label, detail] = profiles[winner];
  render('<article class="result"><p class="meta">' + title + '</p><h1 tabindex="-1">' + name + '</h1><blockquote>' + label + '</blockquote><p>' + detail + '</p><p class="brand-credit">小红书 · @模拟良品</p></article><div class="actions"><button class="primary" data-action="start">重新测试</button><p class="meta">可截图分享结果卡</p></div>');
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
