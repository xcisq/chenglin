# 徐程林 · 个人主页

基于 React + Vite 的中英文单页个人网站，展示个人简介、近期动态、研究与项目、实习经历、教育背景和荣誉奖项。

线上地址：[https://xcisq.github.io/chenglin/](https://xcisq.github.io/chenglin/)

## 本地运行

```bash
npm install
npm run dev
```

## 构建检查

```bash
npm run lint
npm run build
npm run preview
```

## 部署到 GitHub Pages

```bash
npm run build
npm run deploy
```

项目使用 `/chenglin/` 作为构建子路径，部署到 `gh-pages` 分支。

## 内容维护

- 语言状态与本地记忆：`src/context/LanguageContext.jsx`
- 中英文案：各内容组件内的 `zh` / `en` 文案
- 个人资料与联系方式：`src/components/Hero.jsx`
- 个人简介：`src/components/About.jsx`
- 近期动态：`src/components/News.jsx`
- 研究与项目：`src/data/publications.js`
- 实习经历：`src/components/Internship.jsx`
- 教育背景：`src/components/Education.jsx`
- 英语能力：`src/components/EnglishProficiency.jsx`
- 荣誉奖项：`src/components/SelectedAwards.jsx`
- 简历文件：`public/chenglin-xu-cv.pdf`

全局色彩、字体和响应式规则位于 `src/index.css`、`src/App.css`，组件样式位于 `src/css/`。

模板来源：[LucyLing24/longling](https://github.com/LucyLing24/longling)。
