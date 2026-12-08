---
项目来源: https://github.com/vercel-labs/skills
作者: Vercel Labs
许可证: MIT
---

# Skills 中文站

[vercel-labs/skills](https://github.com/vercel-labs/skills) 的**非官方中文站点**：一个落地页 + 完整中文文档。

`skills` 是开放智能体技能生态的 CLI，一条命令即可为 Claude Code、Codex、Cursor、OpenCode 等 80 款编码智能体安装、更新和同步技能。

```bash
npx skills add vercel-labs/agent-skills
```

## 技术栈

| 项目 | 版本 |
| --- | --- |
| [Next.js](https://nextjs.org) | 16.5 |
| [Fumadocs](https://fumadocs.dev) | 16.20 |
| [Tailwind CSS](https://tailwindcss.com) | 4.3 |
| [pnpm](https://pnpm.io) | 12.27.0（已在 `packageManager` 中固定） |

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

其他脚本：

```bash
pnpm build         # 生产构建
pnpm start         # 运行生产构建
pnpm types:check   # 类型检查
```

## 目录结构

```text
app/
  (home)/          落地页
  docs/            文档页面
  api/search/      文档搜索接口
content/docs/      中文文档（MDX）
lib/               source、布局与站点配置
proxy.ts           Markdown 内容协商（/docs/x.md）
```

文档使用 Fumadocs MDX 编写，侧边栏顺序由各目录的 `meta.json` 控制。

## 内容同步

中文文档对应上游 `docs/` 目录，最近一次同步时间为 2026 年 12 月：

- `README.md` → 介绍、快速开始
- `docs/commands.md` → 安装技能、使用与管理、项目工作流
- `docs/agents.md` → 支持的智能体
- `docs/creating-skills.md` → 创建技能
- `docs/troubleshooting.md` → 故障排查与配置
- `docs/api.md` → 编程接口

上游更新后，按对应页面增量翻译即可；无需改动站点框架。

## 许可证

上游项目与本仓库均采用 MIT 许可证，见 [LICENSE](./LICENSE)。
