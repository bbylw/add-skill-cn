# skills

开放智能体技能生态的 CLI。

Agent Skills（智能体技能）是可复用的指令集，教会编码智能体如何完成任务——从代码审查到使用某个库。可在 [skills.sh](https://skills.sh) 发现技能。

支持 **OpenCode**、**Claude Code**、**Codex**、**Cursor**，以及[另外 75 款](https://add-skill.ndjp.net/docs/agents)。

<p>
  <a href="https://vercel.com/labs#labs-products"><img alt="Vercel Labs Product" src="https://img.shields.io/badge/LABS-PRODUCT-0a0a0a.svg?style=for-the-badge&amp;logo=Vercel&amp;labelColor=000000" height="28"></a>
  <a href="https://www.npmjs.com/package/skills"><img alt="npm version: skills" src="https://img.shields.io/npm/v/skills.svg?style=for-the-badge&amp;labelColor=000000" height="28"></a>
  <a href="https://github.com/vercel-labs/skills/blob/main/LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/vercel-labs/skills.svg?style=for-the-badge&amp;labelColor=000000" height="28"></a>
  <a href="https://www.npmjs.com/package/skills"><img alt="npm downloads per month: skills" src="https://img.shields.io/npm/dm/skills.svg?style=for-the-badge&amp;labelColor=000000&amp;label=npm%20downloads" height="28"></a>
  <a href="https://skills.sh/vercel-labs/skills"><img alt="skills.sh" src="https://skills.sh/b/vercel-labs/skills?style=for-the-badge" height="28"></a>
</p>

## 安装技能

需要 Node.js 22.20 或更高版本。在项目中运行：

```bash
npx skills add vercel-labs/agent-skills
```

选择要安装的技能与编码智能体。技能默认安装到当前项目；加上 `-g` 可在所有项目中通用。

```bash
# 选择一个技能和一个智能体
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code

# 浏览可用技能
npx skills find
```

来源格式、私有仓库与全部选项见[安装参考](https://add-skill.ndjp.net/docs/commands/add)。

## 其他命令

| 命令 | 说明 |
| --- | --- |
| `npx skills find [query]` | 搜索技能 |
| `npx skills install` | 按锁文件恢复技能 |
| `npx skills sync` | 从 npm 包同步技能 |
| `npx skills list` | 列出已安装技能 |
| `npx skills use <source>@<skill>` | 不安装，直接使用某个技能 |
| `npx skills check` | 检查可用更新 |
| `npx skills update [skills...]` | 更新已安装技能 |
| `npx skills remove [skills...]` | 移除已安装技能 |
| `npx skills init [name]` | 生成技能模板 |

示例与选项见 [CLI 参考](https://add-skill.ndjp.net/docs/commands/add)，或运行 `npx skills --help`。

## 不安装直接使用技能

为某个技能生成提示词，或带着它启动受支持的编码智能体：

```bash
npx skills use vercel-labs/agent-skills@web-design-guidelines --agent claude-code
```

省略 `--agent` 时只打印提示词。详见 [`skills use`](https://add-skill.ndjp.net/docs/commands/manage#skills-use)。

## 从 npm 包同步技能

一些 npm 包会把给智能体的指令和代码一起发布。`sync` 把它们链接进项目，使其随依赖一起更新，同时也会安装 `package.json` 中声明的技能包：

```bash
npm install -D skills agent-browser
npx skills sync -y
```

选项、`skills` 字段以及背后的 [RFC](https://github.com/vercel-labs/skills/issues/2323) 见 [`skills sync` 参考](https://add-skill.ndjp.net/docs/commands/project#skills-sync)。

## 恢复项目技能

项目级安装记录在 `skills-lock.json` 中。把它提交到仓库，就可以在另一台机器或 CI 中恢复技能：

```bash
npx skills install
```

选项见 [`skills install` 参考](https://add-skill.ndjp.net/docs/commands/project#skills-install)。

## 锁文件内容哈希

`skills-lock.json`（版本 2）为每个项目技能记录一个 `computedHash`。该哈希覆盖 CLI 安装到 `.agents/skills/<name>` 的文件，因此 `list`、`check` 和 `install --frozen-lockfile` 可以拿它与磁盘上的内容比对。自行检查技能的工具可以计算同样的值：

1. 收集技能目录中的每个文件。忽略 `metadata.json` 文件以及 `.git`、`__pycache__`、`__pypackages__` 目录，因为安装器不会复制它们。符号链接按其指向的文件或目录计算。忽略损坏的、成环的、指向 `.git` 目录内部或指向限制范围之外的符号链接。对于来自 Git 来源（`github`、`gitlab` 或 `git`）的技能，限制范围是仓库根目录；对于本地路径来源，限制范围是技能目录。
2. 为每个文件取相对于技能目录的路径，使用 `/` 作为分隔符。
3. 对文本文件（不含 NUL 字节的文件），把每个 CRLF 替换为 LF。不要修改二进制文件。
4. 按路径的 UTF-8 字节排序，不要使用依赖区域设置的排序。
5. 按该顺序，对每个文件依次把 `path`、一个 NUL 字节、以十进制 ASCII 表示的内容字节长度、一个 NUL 字节以及内容送入同一个 SHA-256。内容长度在第 3 步之后计算。
6. 哈希为小写十六进制摘要。

测试向量：

| 文件 | `computedHash` |
| --- | --- |
| 无 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `SKILL.md` = `# hi\n` | `93c36952d8843b33e68ae970ebabcc03e1687c9bb0dd1ecaf357060318952f55` |
| `SKILL.md` = `a\n`，`docs/b.md` = `b\n` | `b22c4d22aa319d2924312fa18fcbfedc88fa89c74dbd8f298c683e1caf7b7f24` |

最后一个向量等价于 `printf 'SKILL.md\0002\000a\ndocs/b.md\0002\000b\n' | sha256sum` 的结果。

对于 Git 来源，条目还会记录技能来自的 `commit`。`skills install`（无论是否带 `--frozen-lockfile`）与 `skills sync --frozen-lockfile` 会拉取该 commit，而不是 `ref` 上的最新 commit，因此源仓库变化后恢复仍与 `computedHash` 一致。`skills update` 会把 `commit` 前移，并为缺少 `commit` 的旧条目补上。服务端必须允许按 SHA 拉取 commit，GitHub 与 GitLab 都支持。

用 `--rename` 安装的技能按其安装后的内容计算哈希：其 `SKILL.md` 的 frontmatter 使用新 `name`，因此哈希与上游目录的哈希不同。

版本 1 的锁在读取时会被升级，无需网络访问。文件仍匹配其版本 1 哈希的已安装技能，会根据这些文件计算新哈希；其他条目会得到空哈希，因为没有可信内容可比对。`skills install` 会重新拉取这些技能并记录新哈希，在那之前 `--frozen-lockfile` 会失败。

## 支持的智能体

CLI 会检测已安装的智能体，并让你选择技能的安装位置。
见[全部受支持的智能体、安装路径与兼容性](https://add-skill.ndjp.net/docs/agents)。

## 创建技能

```bash
npx skills init my-skill
```

编辑生成的 `SKILL.md`，写入给智能体的指令。
格式与发现规则见[创建与分享技能](https://add-skill.ndjp.net/docs/creating-skills)。

## 文档

- [CLI 参考](https://add-skill.ndjp.net/docs/commands/add)：安装、同步、恢复与命令示例
- [支持的智能体](https://add-skill.ndjp.net/docs/agents)：智能体名称、技能目录与兼容性
- [创建技能](https://add-skill.ndjp.net/docs/creating-skills)：frontmatter、仓库布局与插件
- [故障排查与配置](https://add-skill.ndjp.net/docs/troubleshooting)：常见问题、环境变量与遥测
- [编程接口](https://add-skill.ndjp.net/docs/api)：用 `import { installSkills } from 'skills'` 在自己的工具中安装和管理技能

## 遥测

CLI 会收集匿名使用数据。设置 `DISABLE_TELEMETRY=1` 或 `DO_NOT_TRACK=1`
可关闭遥测与安全审计请求。
收集内容见[说明](https://add-skill.ndjp.net/docs/troubleshooting)。

## 相关链接

- [技能目录](https://skills.sh)
- [Agent Skills 规范](https://agentskills.io)
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)

## 许可证

本项目采用 [MIT 许可证](LICENSE)。
