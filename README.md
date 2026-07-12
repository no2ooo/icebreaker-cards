# 破冰话题卡 · Icebreaker Cards

单张卡翻转的破冰 / 聊天话题工具。点 9 宫格里的分类，卡片翻转出该分类下随机一道题——适合聚会、社群、团队破冰，一群人轮流抽卡轮流答。

## 特性

- **9 大分类 / 279 道中文话题**：认识你、轻松有趣、发人深思、信仰、搞笑、轻松抉择、自我成长、职业发展、恋爱婚姻
- **单卡 3D 翻转**：正面选分类，背面出随机题（抽过的题自动去重，抽完该类重置）
- **明暗双主题**：
  - 亮色 = 原版蓝（致敬 [douglaswzs/ice-breaker-card](https://github.com/douglaswzs/ice-breaker-card)）
  - 暗色 = 黑底彩虹透光玻璃
- 🎲 **Random Mode**：跨类随机抽题
- ☰ **设置**：TTS 中文朗读 / 翻转音效（Web Audio 生成）/ 重置已抽记录 / 分类筛选
- 🌐 **语言切换**（中文 / English）
- 🌙/☀️ **明暗切换**，全部偏好存 `localStorage`
- 纯原生、零依赖、数据内联，双击即开、可离线转发

## 用法

直接用浏览器打开 `frisbee-topic-cards.html` 即可，无需任何服务器或构建步骤。

## 文件说明

| 文件 | 说明 |
|------|------|
| `frisbee-topic-cards.html` | 成品（题库已内联，单文件可直接分享） |
| `topics-data.js` | 题库数据（`window.TOPICS` 格式，便于二次开发） |
| `template.html` | 页面模板（含 `__TOPICS__` 占位符，改样式后重生成用） |
| `build_data.js` | 从 `src/douglas.js` 重新生成题库的脚本 |

## 数据来源

- [douglaswzs/ice-breaker-card](https://github.com/douglaswzs/ice-breaker-card) — 9 类中文题库（主体）
- [Colinv/icebreaker-app](https://github.com/Colinv/icebreaker-app) — 部分英文题翻译补充
- 用户自定义 30 题 — 并入对应分类

## License

MIT
