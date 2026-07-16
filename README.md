# 数学世界

从小学到大学高数的完整数学复习资料 · 响应式 Web + PWA + Android 原生 APK

## 应用截图

| | |
|:---:|:---:|
| **初中 · 有理数乘除** | **高中 · 导数应用** |
| ![初中：有理数的乘法与除法](image/1.png) | ![高中：导数在研究函数中的应用](image/2.png) |
| **大学 · 曲面积分** | **大学 · 概率论 p 值法** |
| ![大学：对面积的曲面积分](image/3.png) | ![大学：假设检验 p 值法](image/4.png) |

Web 端支持侧栏目录、KaTeX 公式排版、难度标签与知识关联；覆盖小学至大学概率统计全学段。

## 项目状态

| 阶段 | 状态 |
|------|------|
| Phase 0 目录 | ✅ 599 节目录对齐教材 |
| Phase 1 脚手架 | ✅ Web + PWA + 设计系统 |
| Phase 2 内容 | ✅ 599/599 节全文已生成 |
| Phase 3 体验 | ✅ 性能、书签、搜索、进度、404 |
| 工程化 | ✅ CI、typecheck、单元测试、部署配置 |

## 功能一览

- **599 节**完整内容，目录 100% 覆盖（小学 → 大学高数/线代/概率）
- 三主题（浅色 / 深色 / 护眼）、响应式布局、KaTeX 公式
- 搜索（`Ctrl+K`）、书签、学习进度、侧栏/册页完成标记
- 知识关联图、上下节导航、404 页
- PWA 可安装，内容按需加载 + 离线缓存
- Capacitor 6 配置，可打包 Android/iOS

## 本地运行

**一键启动（Windows）：** 双击根目录 `start.bat`

```powershell
cd D:\小工具\数学世界
npm install
npm run dev             # http://localhost:5173
npm run build
npm run validate
npm run typecheck
npm run test
```

## 打包 Android APK

**一键构建（Windows）：** 双击根目录 `build-apk.bat`（需 JDK 17+ 与 Android SDK）

或手动：

## 内容维护

新增或修改一节的完整流程：

1. 在 `content/toc.json`（或 `scripts/generate-toc.js`）中维护目录节
2. 编写/生成对应 JSON：`content/{segment}/.../c{n}-s{m}.json`
3. `npm run content:index` — 重建搜索索引
4. `npm run validate` — 校验字段、死链、覆盖率

```powershell
npm run toc                    # 重新生成目录树
npm run batch1                 # 小学批1（手工质量）
npm run content:remaining      # 其余节（智能生成器）
npm run content:all            # 全量重新生成 + 索引
```

路径约定：`primary-g1-up-c2-s4` → `content/primary/g1-up/c2-s4.json`

## 内容统计

| 学段 | 节数 |
|------|------|
| 小学 | 290 |
| 初中 | 89 |
| 高中 | 73 |
| 大学·高数 | 74 |
| 大学·线代 | 29 |
| 大学·概率 | 44 |
| **合计** | **599** |

## 部署

详见 [docs/deploy.md](docs/deploy.md)。Vercel 一键部署（根目录 `vercel.json` 已配置）。

## Capacitor 打包（可选）

```powershell
cd web
npm run build
npx cap add android    # 首次
npm run cap:sync
npm run cap:android
```

## 技术栈

Vite 6 · React 18 · TypeScript · Tailwind · KaTeX · Zustand · PWA · Vitest

## 教材版本

详见 [docs/目录对照表.md](docs/目录对照表.md)

## License

MIT — 见 [LICENSE](LICENSE)
