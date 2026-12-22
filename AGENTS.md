# 项目架构

- `src/routes/index.tsx` 是中文个人主页，包含站内导航和 GitHub 链接。
- `src/routes/__root.tsx` 提供 HTML 文档结构、分享元数据和无障碍跳转链接。
- `src/home.css` 提供首页布局和 CSS 河豚插画。保持移动端单栏和清晰的键盘焦点。
- `netlify.toml` 定义 Netlify 的构建和开发配置。
- 首页没有后端或数据库依赖。添加项目内容时，请使用已确认的资料。
