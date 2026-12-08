import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig, upstream } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold">
          <span className="grid size-6 place-items-center rounded-md bg-brand-cyan/15 text-[11px] font-bold text-brand-cyan ring-1 ring-brand-cyan/30">
            S
          </span>
          {appName}
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { text: '文档', url: '/docs', active: 'nested-url' },
      { text: '上游仓库', url: upstream.url, external: true },
    ],
  };
}
