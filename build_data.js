// 生成 9 类题库：基于 douglas.js 的 9 类中文题 + 用户原截图 24 题，去重
const fs = require('fs');

// 1. 解析 douglas.js
let code = fs.readFileSync('src/douglas.js', 'utf8');
eval(code + '\nglobalThis.__data = typeof data !== "undefined" ? data : (typeof window !== "undefined" ? window.data : null);');
const D = globalThis.__data;
if (!D || !D.categories) { console.error('解析 douglas.js 失败'); process.exit(1); }

// 2. 用户原截图 24 题（中文），映射到对应类
const extra = {
  'Get to Know You': [
    '你保留最久的童年物品是什么？',
    '最近一次开怀大笑是因为什么？',
    '你人生中的"转折点"时刻？',
    '哪本书或电影改变了你的看法？',
    '你学会的第一道菜是什么？',
    '你记忆中最深刻的生日是怎么过的？',
    '你最近循环播放的一首歌是什么？为什么？',
    '什么是你放松压力时的"独家秘方"？',
    '你最喜欢哪个季节的味道或声音？',
    '你手机相册里最近一张照片是什么？',
    '你有什么"奇怪"但舒服的生活小习惯？',
    '最近有什么新发现的好物或好视频推荐？'
  ],
  'Fun & Light': [
    '如果能听懂动物语言，你最想和哪种动物聊天？',
    '如果有一种超能力，但只能用于日常生活，你选什么？',
    '你最想拥有影视剧中哪个角色？',
    '如果明天突然交换身份，你最想体验谁的生活？',
    '你最想获得哪项"无用"却有趣的技能？',
    '如果为我们的聊天起个名字，你会叫它什么？'
  ],
  'Thought-Provoking': [
    '你认为一个人最重要的品质是什么？',
    '你如何看待"工作和生活的平衡"？',
    '什么情况下你会打破自己的原则？',
    '你心中"家"的感觉应该是什么样的？',
    '你相信"命中注定"还是"事在人为"？',
    '如何看待"边界感"在关系中的重要性？'
  ]
};

// 3. 构建 9 类（顺序固定）
const order = [
  'Get to Know You', 'Fun & Light', 'Thought-Provoking', 'Beliefs',
  'Funny', 'Would You Rather', 'Personal Growth', 'Career', 'Dating & Marriage'
];
const keyMap = {
  'Get to Know You': 'know',
  'Fun & Light': 'fun',
  'Thought-Provoking': 'deep',
  'Beliefs': 'belief',
  'Funny': 'funny',
  'Would You Rather': 'choice',
  'Personal Growth': 'growth',
  'Career': 'career',
  'Dating & Marriage': 'love'
};

const seenAll = new Set();
const out = [];
for (const en of order) {
  const cat = D.categories.find(c => c.name && c.name.en === en);
  if (!cat) { console.warn('缺少分类:', en); continue; }
  const zhName = cat.name.zh;
  const list = [];
  // douglas 原题
  for (const q of (cat.questions || [])) {
    const t = (q.zh || '').trim();
    if (t && !seenAll.has(t)) { seenAll.add(t); list.push(t); }
  }
  // 用户追加
  for (const t of (extra[en] || [])) {
    const s = t.trim();
    if (s && !seenAll.has(s)) { seenAll.add(s); list.push(s); }
  }
  out.push({ key: keyMap[en], name: zhName, en: en, questions: list });
}

// 4. 输出
const header = '// 9 类破冰题库（douglaswzs 9 类 + 用户原截图 24 题，已去重）\n';
const body = 'window.TOPICS = ' + JSON.stringify(out, null, 0) + ';';
fs.writeFileSync('topics-data.js', header + body, 'utf8');

const total = out.reduce((s, c) => s + c.questions.length, 0);
console.log('分类数:', out.length);
out.forEach(c => console.log(`  ${c.name}: ${c.questions.length}`));
console.log('总题数:', total);
