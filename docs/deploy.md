# 部署指南

## 构建产物

```powershell
cd D:\小工具\数学世界
npm install
npm run build
```

输出目录：`web/dist/`（静态 SPA）

## Vercel（推荐）

仓库根目录已包含 `vercel.json`：

- 构建命令：`npm run build`
- 输出目录：`web/dist`
- SPA 回退：所有路径重写到 `index.html`

连接 GitHub 仓库后，推送 `main` 分支即可自动部署。

## Netlify

```toml
# netlify.toml（可选，自行创建）
[build]
  command = "npm run build"
  publish = "web/dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## GitHub Pages

1. 在 `web/vite.config.ts` 中设置 `base: '/仓库名/'`
2. 构建后上传 `web/dist` 到 `gh-pages` 分支
3. 或使用 GitHub Actions 自动发布

## 静态服务器

任意静态文件服务器托管 `web/dist` 即可，需配置 SPA fallback：

- Nginx：`try_files $uri $uri/ /index.html;`
- Caddy：`try_files {path} /index.html`

## PWA 与离线

- 首次访问需联网加载字体（Google Fonts / 霞鹜文楷 CDN），之后由 Service Worker 缓存
- KaTeX 样式已打包进应用，公式渲染可离线
- 599 节内容按需加载，访问过的节会缓存在浏览器

## Capacitor 原生包

```powershell
cd web
npm run build
npx cap add android   # 首次
npm run cap:sync
npm run cap:android
```

## CI

`.github/workflows/ci.yml` 在 push/PR 时执行：

1. `npm run validate` — 599 节内容完整性
2. `npm run typecheck` — TypeScript 检查
3. `npm run test` — 单元测试
4. `npm run build` — 生产构建
