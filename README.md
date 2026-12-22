# Puff-Fish 个人网站

一个中文个人主页，包含个人简介、作品入口和 GitHub 链接。使用 TanStack Start、React、TypeScript 和 CSS，托管于 Netlify。

本地开发需要 Node.js 24 和 pnpm。

```sh
pnpm install
pnpm dev
```

打开 http://localhost:3000。编辑 `src/routes/index.tsx` 更新首页内容，编辑 `src/home.css` 调整配色、布局和头像样式。

## 从仓库添加作品

在 `src/lib/works.ts` 的 `works` 数组中添加条目。每个条目填写作品名称 `title`、一句简介 `description` 和完整链接 `url`。复制「心光 MHOP」的条目作为模板，替换为自己的信息。把改动提交到网站仓库并发布后，首页的「作品」区会按数组顺序展示。

## 交给 AI 的提交示例

下面是假设的任务示例，可以发给支持编辑仓库的 AI。把方括号里的文字换成你的资料。

- **补充作品**：「在 `src/lib/works.ts` 添加［作品名］，简介是［简介］，链接是［完整 URL］。检查首页是否显示新条目，并总结本次改动。」
- **更新文案**：「用［新的个人简介］替换首页『关于我』的正文，检查窄屏下的换行。」
- **检查无障碍**：「用键盘检查首页导航和作品链接。若焦点不清晰，请调整样式，并记录复查结果。」
