# 徐程林 · Chenglin Xu

React 和 Vite 构建的中英文学术主页，保留 GitHub Pages 子路径 `/chenglin/`。页面展示个人介绍、近期动态、论文与项目、实习、教育和荣誉。

## 本地检查

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

运行开发或预览服务后打开终端给出的本地链接。`?lang=en` 和 `?lang=zh` 可指定语言。主题与语言偏好保存在本机。直接链接可以用 `#mgal`、`#paperdraw`、`#aila` 和 `#free-ai-draw`。

## 发布

[GitHub Pages](https://xcisq.github.io/chenglin/) 使用 `gh-pages` 分支。需要上线时先执行 `npm run build`，再执行 `npm run deploy`。

## 维护

| 内容 | 源文件 |
| --- | --- |
| 首页姓名、照片、快捷栏、简介 | `src/components/Hero.jsx`、`About.jsx` |
| 32 秒图文介绍 | `src/components/Story.jsx` |
| 近期动态 | `src/components/News.jsx` |
| 论文与项目、作者、外链和详情 | `src/data/publications.js` |
| 实习、教育、英语成绩和荣誉 | `src/components/Internship.jsx`、`Education.jsx`、`EnglishProficiency.jsx`、`SelectedAwards.jsx` |
| 兴趣、钢琴、双语雪山页脚与飘雪彩蛋 | `src/components/More.jsx`、`Footer.jsx`、`src/css/Footer.css` |
| 导航、语言与主题 | `src/components/Header.jsx`、`src/context/LanguageContext.jsx`、`src/App.jsx` |
| 动态锦鲤、全局和组件样式 | `src/components/Pond.jsx`、`src/index.css`、`src/App.css`、`src/css/` |
| 中英文简历和下载选项 | `public/chenglin-xu-cv.pdf`（中文）、`public/chenglin-xu-resume-en.pdf`（英文）、`src/components/ResumeDownload.jsx` |
| 雪山、点阵插画与分享封面 | `public/violet-summit.webp`、`public/violet-waves.webp`、`public/og-cover.svg` 与同名 PNG |

更新主页内容时，同步修改 `Footer.jsx` 中的 `updated` 日期。修改分享封面时，在本地预览中打开 `/chenglin/og-cover.svg`，以 1200 × 630、1 倍像素密度导出 `og-cover.png`。校徽来源见 [SOURCES.md](src/assets/logo/SOURCES.md)，界面和插画说明见 [DESIGN.md](DESIGN.md)。

项目最初基于 [LucyLing24/longling](https://github.com/LucyLing24/longling)。新版设计参考[王荣胜的主页](https://w-r-s.github.io/)及其[旧版模板](https://github.com/w-r-s/academic-homepage-template)。
