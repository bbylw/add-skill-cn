import Link from 'next/link';
import {
  ArrowRight,
  Download,
  GitBranch,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

const stats = [
  { value: '80+', label: '支持的编码智能体' },
  { value: '1 条命令', label: '安装任意仓库的技能' },
  { value: '2 种范围', label: '项目级 / 全局' },
  { value: 'MIT', label: '开源许可证' },
];

const features = [
  {
    icon: Download,
    title: '从任何 Git 仓库安装',
    body: 'GitHub、GitLab、Azure Repos、任意 git URL、本地目录，甚至是发布了 well-known 清单的网站。',
  },
  {
    icon: RefreshCw,
    title: '可复现的更新',
    body: 'skills-lock.json 记录来源、commit 与内容哈希。skills check 查看更新，skills update 一键升级。',
  },
  {
    icon: Lock,
    title: '锁文件与 CI',
    body: '提交锁文件后，skills install 可在新机器或流水线上原样恢复，--frozen-lockfile 保证零漂移。',
  },
  {
    icon: ShieldCheck,
    title: '安装前安全审计',
    body: '来自公开 GitHub 仓库的技能会经过 skills.sh 安全审计，风险较高时先提示再安装。',
  },
  {
    icon: GitBranch,
    title: '随 npm 依赖同步',
    body: '在 package.json 中声明 skills，或在包内附带 SKILL.md，skills sync 会把它们链接进项目。',
  },
  {
    icon: Search,
    title: '发现与试用',
    body: 'skills find 搜索 skills.sh 上的技能；skills use 无需安装即可把技能直接交给智能体使用。',
  },
];

const commands = [
  { cmd: 'npx skills add <source>', desc: '安装技能，可选择技能与目标智能体' },
  { cmd: 'npx skills find [query]', desc: '在 skills.sh 上搜索技能' },
  { cmd: 'npx skills use <source>@<skill>', desc: '不安装，直接使用或生成提示词' },
  { cmd: 'npx skills list', desc: '列出已安装技能及其同步状态' },
  { cmd: 'npx skills check', desc: '检查可用更新与本地改动' },
  { cmd: 'npx skills update', desc: '更新已安装技能' },
  { cmd: 'npx skills sync', desc: '同步 npm 包与 package.json 中的技能' },
  { cmd: 'npx skills install', desc: '按锁文件恢复技能' },
];

const agents = [
  'Claude Code',
  'Codex',
  'Cursor',
  'OpenCode',
  'Antigravity',
  'GitHub Copilot',
  'Gemini CLI',
  'Cline',
  'Windsurf',
  'Amp',
  'Zed',
  'Qwen Code',
  'Kiro CLI',
  'Goose',
  'Crush',
  'Trae',
  'Roo Code',
  'OpenHands',
  'Devin',
  'Droid',
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-fd-border/60">
        <div className="bg-grid" />
        <div className="hero-glow" />
        <div className="mx-auto w-full max-w-5xl px-6 pt-20 pb-24 text-center sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/60 px-3 py-1 text-xs text-fd-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-brand-cyan" />
            Vercel Labs 出品 · 开放智能体技能生态
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            给你的编码智能体
            <span className="block bg-gradient-to-r from-brand-cyan via-sky-300 to-brand-amber bg-clip-text text-transparent">
              装上可复用的技能
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base text-fd-muted-foreground sm:text-lg">
            Skills 是开放智能体技能生态的 CLI。用一条命令从任意 Git 仓库安装技能，
            在 Claude Code、Codex、Cursor、OpenCode 等 80 款智能体之间共享同一份来源。
          </p>

          <div className="mx-auto mt-9 flex w-full max-w-md flex-col gap-2 rounded-xl border border-fd-border bg-fd-card/80 p-2 text-left shadow-lg backdrop-blur">
            <div className="flex items-center gap-2 px-2 pt-1 text-xs text-fd-muted-foreground">
              <Terminal className="size-3.5" />
              在项目根目录运行
            </div>
            <code className="block overflow-x-auto rounded-lg bg-fd-background/70 px-3 py-2.5 font-mono text-sm">
              <span className="select-none text-fd-muted-foreground">$ </span>
              npx skills add vercel-labs/agent-skills
            </code>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs/getting-started"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-cyan px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300"
            >
              开始使用
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs/commands/add"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card/60 px-5 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
            >
              查看命令参考
            </Link>
          </div>

          <p className="mt-4 text-xs text-fd-muted-foreground">
            需要 Node.js 22.20 或更高版本
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-fd-border/60 bg-fd-card/30">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-6 px-6 py-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold tracking-tight sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs text-fd-muted-foreground sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          一个生态，一条命令
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-fd-muted-foreground">
          技能是可复用的指令集，写在带 YAML frontmatter 的 SKILL.md 中。
          Skills 负责把它们从来源搬到你的智能体里。
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-fd-border bg-fd-card/50 p-5 transition hover:border-brand-cyan/40 hover:bg-fd-card"
            >
              <div className="grid size-9 place-items-center rounded-lg border border-fd-border bg-fd-background/60 text-brand-cyan">
                <feature.icon className="size-4.5" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Commands */}
      <section
        id="commands"
        className="scroll-mt-24 border-y border-fd-border/60 bg-fd-card/30"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">日常只用这几条</h2>
            <p className="mt-3 text-fd-muted-foreground">
              安装、查看、更新、恢复。完整参数与示例见命令参考。
            </p>
            <Link
              href="/docs/commands/add"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-cyan hover:underline"
            >
              阅读 CLI 参考
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-background/60">
            <div className="flex items-center gap-2 border-b border-fd-border px-4 py-2.5 text-xs text-fd-muted-foreground">
              <span className="size-2.5 rounded-full bg-red-400/70" />
              <span className="size-2.5 rounded-full bg-amber-400/70" />
              <span className="size-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono">skills</span>
            </div>
            <ul className="divide-y divide-fd-border/70 font-mono text-[13px]">
              {commands.map((item) => (
                <li
                  key={item.cmd}
                  className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="whitespace-nowrap text-fd-foreground">{item.cmd}</span>
                  <span className="font-sans text-xs text-fd-muted-foreground sm:text-right">
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">不止这 20 款</h2>
        <p className="mx-auto mt-3 max-w-2xl text-fd-muted-foreground">
          技能遵循共享的 Agent Skills 规范，同一份技能可以在不同智能体之间复用。
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {agents.map((agent) => (
            <span
              key={agent}
              className="rounded-full border border-fd-border bg-fd-card/60 px-3.5 py-1.5 text-sm text-fd-muted-foreground"
            >
              {agent}
            </span>
          ))}
          <Link
            href="/docs/agents"
            className="rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-3.5 py-1.5 text-sm font-medium text-brand-cyan transition hover:bg-brand-cyan/20"
          >
            查看全部 80 款 →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-fd-border/60 bg-fd-card/30">
        <div className="mx-auto w-full max-w-3xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            先安装一个技能试试
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            把下面这行命令粘贴到你的项目里，CLI 会自动检测本机已安装的智能体。
          </p>
          <code className="mx-auto mt-6 block w-fit max-w-full overflow-x-auto rounded-lg border border-fd-border bg-fd-background/70 px-5 py-3 font-mono text-sm">
            npx skills add vercel-labs/agent-skills
          </code>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-cyan px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300"
            >
              进入文档
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="https://skills.sh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card/60 px-5 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
            >
              浏览 skills.sh
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-fd-border/60">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-fd-muted-foreground sm:flex-row">
          <p>
            文档内容基于{' '}
            <a
              className="text-fd-foreground hover:underline"
              href="https://github.com/vercel-labs/skills"
              target="_blank"
              rel="noreferrer"
            >
              vercel-labs/skills
            </a>{' '}
            翻译整理，MIT 许可。
          </p>
        </div>
      </footer>
    </main>
  );
}
