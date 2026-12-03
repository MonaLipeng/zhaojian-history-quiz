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
const bank = `
朋友临时取消周末活动，你会怎么安排？|顺手盘算下次怎么约更稳:0|约上另一个朋友照常出门:3|把空出的时间留给自己:6
刚搬进新房，你先做什么？|画好布局再买东西:0|先把灯和喜欢的摆件安顿好:2|当天收拾出一个能正常生活的房间:5
朋友群在讨论一件有争议的事，你会？|看谁受了委屈，先问问对方:3|用一句玩笑把气氛拉回来:4|默默看完，把自己的看法写清楚再发:2
第一次去陌生城市，你想怎么逛？|起早去没有游客的街区慢慢走:6|跟着当地人推荐的路线走:3|随便上辆车，在喜欢的站下:4
团队项目陷入停滞，你先做什么？|确定谁来拍板，给出新目标:1|拆出今天可以完成的一件事:5|找出真正卡住大家的条件:0
朋友说自己最近很失败，你会？|陪他聊聊，说说你看到的变化:2|问他现在最想解决哪一件事:5|过去陪他吃一顿饭:3
突然多出一笔闲钱，你最可能？|攒起来换整段不用赶路的时间:6|买一张没去过的地方的车票:4|用来启动搁置很久的计划:1
你最想收到哪种生日礼物？|一封写着具体回忆的信:2|一件能一起用上的实用装备:5|一张约你去看日出的车票:4
临时接手陌生任务，你怎么开始？|问清限制和可调用的资源:0|先做一个能跑起来的版本:5|召集相关的人定下方向:1
周末终于闲下来，你更愿意？|去熟悉的菜场买菜，回家慢慢做:6|写点东西，把一周的杂念整理好:2|帮朋友做完他一直搞不定的事:3
旅行中遇到暴雨，同行的人都没主意，你会？|查备选地点、交通和雨停时间:0|把大家带到最近的有顶场所:5|提议当场找家店听雨聊天:4
邻居和外卖员起了争执，你会？|上前问问有没有自己能帮的地方:3|听清经过，再指出双方误会在哪:0|邀请两边先停下来，提一个处理方案:1
突然有机会做一个月的短项目，你会选？|组织一次需要多人协作的活动:1|帮社区里真正需要帮助的人:3|独自完成一套慢慢打磨的作品:6
什么样的夸奖最让你高兴？|你把复杂的事说得有意思:2|大家还在犹豫时，你已经开始做了:5|你总能在平淡的日子里找到新鲜事:4
好朋友误解了你，你会怎么处理？|先整理想说的话，再找他谈:2|问清他从哪里得出的结论:0|当面见一面，把话说开:3
亲友聚会散场后，你最想记住什么？|聊天时冒出来的奇妙比喻:4|家人说起旧事的语气和细节:2|回家路上安静的一段夜色:6
在家看到东西坏了，你通常？|先凑合使用，等有空自己慢慢修:6|马上找工具处理，修不好就换:5|问家里人还有哪些问题需要一起解决:1
临时被安排主持一次聚会，你会？|定下时间表和分工:1|准备几个可替换的环节:0|看现场气氛即兴发挥:4
别人做了你不认同的决定，你更倾向？|只要影响到无辜的人，就说出来:3|先了解他掌握了哪些信息:0|问自己要不要继续参与，把界限留清楚:6
你如何处理一件拖了很久的小事？|留十分钟直接做掉:5|写下自己一直在逃避什么:2|叫上朋友一起动手，顺便见个面:3
一家新店开张，你愿意做什么？|设计开店的第一周怎么经营:1|负责备货和现场布置:5|给菜单取几个让人想点的名字:4
出门忘带耳机，长路上你会？|听周围的声音，随思绪走:4|顺便想清手头一件难事:0|享受一段不用接收信息的时间:6
群聊里两个人吵起来，你习惯？|提议先分开聊，各自把事情说清:1|确认有没有人被围攻，先打断人身攻击:3|用文字把双方都在意的点归纳出来:2
新学了一项技能，你怎么练？|找个小目标，今天就试一次:5|找几种教程比较方法:0|只在真正想练的时候练，慢慢积累:6
出门吃饭时朋友都说随便，你会？|给出明确地点，让大家投票:1|选照顾到最多人忌口的那家:3|提议试一家大家从没去过的店:4
你更喜欢哪种旅行纪念？|一本写着当天见闻的小册:2|路上临时听到的一段故事:4|一颗拾来的石头，放回窗边:6
遇到一条不确定的消息，你会？|先区分事实和转述里的推测:0|查到能确认的部分就着手处理:5|看是否需要提醒可能受影响的人:3
在新团队中，你希望别人怎么看你？|愿意承担最后的决定:1|遇到急事可以来找我帮忙:3|会认真听完再表达自己的看法:2
放假前一天，你怎么计划？|列几个选项，按天气决定:0|没计划，醒了再看想去哪:4|先把闹钟关掉，留一天给自己:6
收拾旧物时，你最容易停在哪一件？|翻出一张写满改动的旧计划:0|看到一张能讲出完整故事的车票:2|找到一次说走就走时带回来的小东西:4
团体决定换方向，你最在乎？|新的方向是否值得协调所有资源:1|明天能不能安排出新的第一步:5|改变后自己还有多少自主空间:6
下班后碰见朋友正在搬家，你会？|直接加入，帮着搬几件:3|快速把东西按房间分堆再搬:5|问清有没有车辆和帮手，缺什么就补什么:0
做完一件很满意的事，你会？|记下过程里最值得保留的一刻:2|想想下一次能把这件事做到多大:1|给自己倒杯茶，安静坐一会儿:6
买到一张可转让的活动票，你会怎么用？|叫个朋友一起去，差一张再想办法:3|送给一直想看的朋友:2|自己去，也许会遇见新鲜的人和事:4
你接到一件没有明确要求的任务，先问？|交付后谁来用、做什么决定:0|最终我能决定哪些部分:1|什么时候能先交一个小样试试:5
难得放下一件困扰你的事，你更可能？|换条路回家，看看不常见的景色:4|把那段经历写下来:2|把手机放远，做一顿简单的饭:6
发现有人开始划水拖累大家，你会？|调整职责，让投入的人拿到对应权限:1|问他是不是遇到了难以开口的麻烦:3|把接下来必须做的工作立即排起来:5
你会因为哪句话答应一次邀约？|可以安静坐一下午，想走随时走:6|没试过，但会很有意思:4|有件事需要你帮忙解决:3
要给未来的自己留一句话，你更想写？|想清楚代价，再决定要不要下注:0|别忘了你当时究竟在意什么:2|确定值得做，就亲手把它推进一步:5
如果今天能由你安排一段空白时间？|拉上几个人把一个想法正式启动:1|去看看一个从没去过的地方:4|独处一会儿，把节奏放回自己手里:6
`.trim().split('\n').map(line => {
  const [question, ...options] = line.split('|');
  return {question, options: options.map(option => {
    const [label, trait] = option.split(':');
    return {label, trait: Number(trait)};
  })};
});
const profiles = [
 ['诸葛亮','谋士 · 未雨绸缪','审慎、擅长预判','你习惯先摸清限制和资源，再决定哪一步值得走。','能较早发现方案里最容易被忽略的条件。','群聊里最常问：还有备用方案吗？','你要的从来不是万无一失，而是出岔子也能走下去。'],
 ['武则天','帝王 · 执局开路','果断、善于协调','当事情缺少方向，你更愿意给出目标、组织人手并承担决定。','能让意见各异的人围绕一个明确目标展开行动。','众人说随便，你连集合时间都定了。','没人开口定方向时，你已经把地图摊开了。'],
 ['李清照','文人 · 入微见真','敏锐、善于表达','你会留心语气、场景和细节，再用自己的话说清它们。','能把别人隐约感到的事讲得具体。','旧票根舍不得扔，因为上面还写着那天的天气。','别人记得那天发生了什么，你记得那天是什么滋味。'],
 ['聂政','侠客 · 见事肯出手','重情、肯担当','看到身边的人处境为难，你往往先问自己能不能帮上一把。','关键时刻能给人具体支持。','朋友发一句「你有空吗」，你已经在看路线。','你答应的事，最后总会落在人能接住的地方。'],
 ['李白','诗人 · 随兴远行','好奇、富于想象','你容易被意料之外的细节吸引，也乐意临时改变路线。','能在计划变动时发现别人容易错过的机会。','目的地还没到，你已经想好了游记标题。','路走错了也好，正好看看那头有什么。'],
 ['韩信','将领 · 落地见效','务实、行动快','面对停滞，你倾向先拆出一件马上能做的事，用进展带动判断。','能把难以着手的大任务变成可执行的小步骤。','收藏夹里的教程，通常真的会被你用一次。','哪怕只能挪一步，你也要先让事情动起来。'],
 ['陶渊明','隐士 · 自守其节','自主、珍惜留白','你对什么值得占据时间有清晰判断，愿意按自己的节奏来。','能为长期投入保留精力与空间。','理想周末里，最要紧的安排是没安排。','把时间慢慢过，你才听得见自己喜欢什么。']
];
const reflections = ["你经常能在热情最盛的时候，看见一句“应该没问题”里藏着的漏洞。最值得肯定的是，你的准备能给身边的人留出回旋余地。熟悉你的人可能不知道你预演了多少遍，只知道遇到变故，跟着你还有路可走。","有些时候，大家其实都知道大致要往哪走，只缺一个人把目标、分工和责任讲明白。你愿意占那个位置。你身上让人服气的地方，是在别人各执一词时，还能把注意力收回到大家真能共同完成的事。","你可能先听见对方语气里没说完的那半句。等一件事过去很久，你又能找到恰好的词，把当时的复杂讲明白。对有些人而言，被你认真听过一次，就少了一次向别人解释自己的辛苦。","有些人要把道理全部说清楚才会出手，你更快注意到眼前的人此刻需要什么。那顿陪吃的饭、那条帮忙确认的路线，就是你表达分量的方式。你也值得有人在你需要时主动走这一段。","你能给已经有些无趣的事情找到另一个入口。这种能力在别人还惦记原计划时格外明显。你看到的不是随时都有更好的路，而是路既然变了，眼前的东西也值得认真看一眼。","你更愿意让事情先发生一点。做出一份有人能点评的小样，比在脑中赢过所有反对意见更有价值。别人有时只看见你开始得快，真正难得的是你能从第一步里收集信息，再决定下一步。","你很早就能察觉，忙完一件事和被一件事耗尽之间隔着什么。能找到自己愿意长期坚持的份量，是你容易被忽略的本领。并非所有人都敢把一个下午完整地留给自己，而你也许知道那有多值。"];
function score(answers) {
  const counts = profiles.map(() => 0);
  const chances = profiles.map(() => 0);
  bank.forEach(({options}, index) => {
    options.forEach(({trait}) => chances[trait]++);
    const selected = options[answers[index]];
    if (selected) counts[selected.trait]++;
  });
  // Compare rates by cross multiplication. For ties, prefer more selections.
  if (counts.every(count => count === 0)) return null;
  return counts.reduce((best, count, index) => {
    const difference = count * chances[best] - counts[best] * chances[index];
    return difference > 0 || (difference === 0 && count > counts[best]) ? index : best;
  }, 0);
}

if (typeof module !== 'undefined') module.exports = {bank, profiles, score};
if (typeof document !== 'undefined') {
  const view = document.getElementById('view');
  let position = 0;
  let answers = [];
  const storageKey = 'zhaojian-quiz-v1';
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.answers) && saved.answers.length <= bank.length &&
        saved.answers.every((choice, index) => Number.isInteger(choice) && (choice === openChoice || bank[index].options[choice])) &&
        Number.isInteger(saved.position) && saved.position >= 0 && saved.position <= saved.answers.length) {
      answers = saved.answers;
      position = saved.position;
    }
  } catch {
    // The quiz also runs when storage is unavailable.
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({position, answers}));
    } catch {
      // Private browsing and some local-file viewers restrict storage.
    }
  }
  function downloadCard() {
    const [name, role, traits, , strength, , quote] = profiles[score(answers)];
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#f7efdd';
    context.fillRect(0, 0, 1080, 1350);
    context.strokeStyle = '#bdae91';
    context.lineWidth = 3;
    context.strokeRect(54, 54, 972, 1242);
    function write(value, y, size, color, family = 'sans-serif') {
      context.fillStyle = color;
      context.font = size + 'px ' + family;
      let line = '';
      for (const character of value) {
        if (context.measureText(line + character).width > 830) {
          context.fillText(line, 125, y);
          y += Math.round(size * 1.5);
          line = '';
        }
        line += character;
      }
      context.fillText(line, 125, y);
    }
    write('照见 · 中国历史人物测试', 177, 38, '#655941');
    write(role, 344, 44, '#232f2b');
    write(name, 548, 150, '#973e30', 'serif');
    write(traits, 643, 42, '#232f2b');
    write(quote, 790, 52, '#973e30', 'serif');
    write('隐藏优势', 1005, 36, '#655941');
    write(strength, 1073, 40, '#232f2b');
    write('小红书 · @模拟良品 · 结果仅供娱乐', 1210, 32, '#655941');
    const link = document.createElement('a');
    link.download = '照见-' + name + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
  function show(content, focus = true) {
    view.innerHTML = '<div class="stage">' + content + '</div>';
    if (focus) view.querySelector('h1,h2').focus();
  }
  function home(focus) {
    show('<p class="meta">40 道生活选择题 · 7 种人物结果</p><h1 tabindex="-1">测测你的灵魂对应<br>哪位中国历史人物</h1><p>朋友临时改约，你会重做计划，还是收下这段空闲？从日常选择出发，看看你和哪位历史人物最相像。</p><button class="primary" data-action="start">开始测试</button>' + (answers.length ? '<button data-action="resume">' + (position === bank.length ? '查看上次结果' : '继续上次答题') + '</button>' : ''), focus);
  }
  function question() {
    const {question, options} = bank[position];
    const buttons = options.map(({label}, index) => optionButton(label, index, answers[position])).join('') + optionButton('要看具体情况／这些都不像我', openChoice, answers[position]);
    show('<p class="meta">第 ' + (position + 1) + ' / ' + bank.length + ' 题</p><progress aria-label="答题进度" value="' + (position + 1) + '" max="' + bank.length + '"></progress><h2 tabindex="-1">' + question + '</h2><div class="choices">' + buttons + '</div>' + (position ? '<button data-action="back">上一题</button>' : ''));
  }
  function result() {
    const count = answers.filter(choice => choice !== openChoice).length;
    const winner = score(answers);
    if (count < 4) {
      show(openResult(count, 4) + '<button class="primary" data-action="start">重新测试</button>');
      return;
    }
    const examples = bank.flatMap(({question, options}, index) => {
      const selected = options[answers[index]];
      return selected?.trait === winner ? [[question, selected.label]] : [];
    });
    const [name, role, traits, reason, strength, bonus, quote] = profiles[winner];
    show('<article class="result"><p class="meta">你的历史人物 · ' + role + '</p><h1 tabindex="-1">' + name + '</h1><blockquote>' + quote + '</blockquote><dl><dt>性格特点</dt><dd>' + traits + '</dd><dt>匹配理由</dt><dd>' + reason + '</dd><dt>隐藏优势</dt><dd>' + strength + '</dd><dt>趣味彩蛋</dt><dd>' + bonus + '</dd></dl><section class="reading"><h2>你容易低估的本事</h2><p>' + reflections[winner] + '</p></section>' + answerEvidence(examples) + '<p class="brand-credit">小红书 · @模拟良品</p></article><div class="actions"><button class="primary" data-action="download">保存结果图片</button><button data-action="start">重新测试</button></div>');
  }
  view.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.action === 'download') {
      downloadCard();
      return;
    }
    if (button.dataset.action === 'resume') {
      if (position === bank.length) result();
      else question();
      return;
    }
    if (button.dataset.action === 'start') {
      position = 0;
      answers = [];
    } else if (button.dataset.action === 'back') {
      position--;
    } else {
      answers[position] = Number(button.dataset.choice);
      position++;
    }
    save();
    if (position === bank.length) result();
    else question();
  });
  home(false);
}
