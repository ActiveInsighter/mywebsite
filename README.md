# MyWebsite

基于 **Next.js 16 + Fumadocs 17 + MUI v9 + Tailwind CSS v4** 构建的个人网站，包含首页、博客、文档中心、作品集与关于页面。

## 技术栈

- **框架**：Next.js 16（App Router）+ React 19 + TypeScript
- **文档引擎**：Fumadocs 17（`fumadocs-core` / `fumadocs-mdx` / `fumadocs-ui`），文档区保留官方界面
- **组件库**：MUI v9（`@mui/material`、`@mui/icons-material`、`@mui/material-nextjs`）
- **样式共存**：CSS Cascade Layers（`@layer theme, base, mui, components, utilities;`）+ `AppRouterCacheProvider enableCssLayer: true`
- **暗黑模式同步**：`next-themes`（`.dark` class）+ MUI `cssVariables: { colorSchemeSelector: 'class' }`
- **内容校验**：Zod 4

## 内容目录

- `content/docs`：技术文档与知识库（`/docs`）
- `content/blog`：个人博客文章（`/blog`）
- `content/projects`：作品集案例详情（`/projects`）

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建与检查

```bash
pnpm types:check
pnpm lint
pnpm build
```

## 部署到腾讯云 EdgeOne Pages

本机已安装最新版 `edgeone` CLI。先登录账号：

```bash
edgeone login
```

然后在项目根目录执行：

```bash
edgeone makers init
edgeone makers deploy -n mywebsite
```
