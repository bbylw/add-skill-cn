import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LogoMark } from '@/components/logo';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold">
          <LogoMark className="size-6 shrink-0" />
          {appName}
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { text: '功能', url: '/#features', active: 'none' },
      { text: '命令', url: '/#commands', active: 'none' },
      { text: '智能体', url: '/#agents', active: 'none' },
      { text: '文档', url: '/docs', active: 'nested-url' },
    ],
  };
}
