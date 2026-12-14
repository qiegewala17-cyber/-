# 英语核心词库（小学 + 初中）

面向中国大陆小学、初中学生（人教版等主流教材覆盖的核心词范围）整理的词库，可直接被网站/App 调用。

## 文件
- `primary.json`：小学核心词 800 个
- `middle.json`：初中核心词 1600 个（含小学核心词）
- `all.csv`：初中全量词表 CSV 版（1600 行 + 表头）

## 字段
| 字段 | 说明 |
|---|---|
| word | 英文单词 |
| phonetic | 音标（/ / 包裹） |
| meaning_zh | 中文释义 |
| example_en | 英文例句（原创） |
| example_zh | 例句中文翻译 |
| level | primary=小学 / middle=初中 |
| category | 主题分类（日常、学校、家庭、食物、动物、自然、身体、交通、时间、人物、动作、描述、学习、社会、其他） |

JSON 结构：`{"meta": {...}, "words": [ {...}, ... ]}`

## 调用示例
```js
const data = await fetch('/english-words/primary.json').then(r => r.json());
const today = data.words.slice(0, 10);          // 取前10个词
const animals = data.words.filter(w => w.category === '动物');
```
```python
import json
words = json.load(open('english-words/middle.json'))['words']
print(words[0])
```

## 来源与许可说明
例句为原创编写。音标与中文释义参考开源英汉词典 ECDICT（MIT License）；词表按中国大陆中考核心词范围与常用词频整理筛选，未复制任何教材原文内容。
