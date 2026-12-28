---
title: 你好，世界！这是我的第一篇免费静态博客
published: 2026-12-28
pinned: true
description: 基于开源项目 CuteLeaf/Firefly（Astro 7）搭建的个人博客正式启动，记录个性化配置、常见功能与免费上线方案（GitHub Pages / Cloudflare Pages / Vercel）。
tags: [博客, Astro, Firefly, GitHub Pages]
category: 博客指南
image: ./images/hello-world.jpg
slug: hello-world
---

欢迎来到 **STY's Blog**！

这是一座完全基于开源项目搭建、**零服务器成本**即可永久在线的静态个人博客。它采用 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly)（MIT 协议，基于 **Astro 7 + Svelte + Tailwind CSS**）构建，兼具现代设计感、极快的加载速度和丰富的写作能力。

## 为什么选择静态博客？

- **免费托管**：生成纯 HTML / CSS / JS 静态文件，可以直接免费部署到 **GitHub Pages**、**Cloudflare Pages** 或 **Vercel**。
- **数据完全掌握在自己手里**：每篇文章都是一份普通的 Markdown / MDX 文件，放在 Git 仓库里即可备份与版本管理。
- **开箱即用**：内置 Pagefind 中文全文搜索、代码高亮、KaTeX 数学公式、Mermaid 图表、RSS / Atom 订阅、暗色模式与响应式布局。

## 本站已完成的个性化配置

1. **站点与个人资料**：
   - `src/config/siteConfig.ts`：修改站点标题、副标题、URL、主题色相（当前 `hue: 165` 薄荷绿）与页面开关。
   - `src/config/profileConfig.ts`：配置昵称 `STY798`、简介与社交链接。
   - `src/config/announcementConfig.ts`：更新侧边栏欢迎公告并指向本文。
2. **修复桌面端导航栏排版**：
   - 在 `1280px` 视口下，为顶部导航链接添加 `whitespace-nowrap shrink-0`，精简重复图标间距并微调搜索框宽度，让中文双字菜单保持清晰的单行显示。
3. **新增专属封面与首篇文章**：
   - 即你正在阅读的这一篇！

## 如何写下一篇文章？

在项目根目录运行以下命令即可生成带 Frontmatter 的文章模板：

```bash
pnpm new-post my-first-note
```

或者直接在 `src/content/posts/` 目录下新建 `.md` / `.mdx` 文件，写入标题、日期、分类、标签与正文即可：

```yaml
---
title: 我的新文章
published: 2026-12-28
description: 一句话简介
tags: [随笔]
category: 日常记录
---
```

## 三种免费部署方式

| 平台 | 特点 | 仓库内置配置 |
| :--- | :--- | :--- |
| **GitHub Pages** | 绑定 GitHub 账号最省心，推送自动构建 | `.github/workflows/deploy.yml` |
| **Cloudflare Pages** | 全球边缘节点极快，自定义域名体验好 | `wrangler.jsonc` |
| **Vercel** | 导入仓库一键部署，PR 自动生成预览链接 | `vercel.json` |

### 以 GitHub Pages 为例

1. 在 GitHub 上创建一个新仓库（例如 `sty798.github.io`）。
2. 将当前代码推送到 `master` 分支。
3. 打开仓库 **Settings → Pages → Build and deployment**，将 **Source** 改为 **GitHub Actions**。
4. 等待内置工作流执行完毕，即可通过 `https://sty798.github.io` 访问！

---

> 接下来就可以自由替换头像、补充「关于我」、清理不需要的示例文章，开始记录属于你的内容了。
