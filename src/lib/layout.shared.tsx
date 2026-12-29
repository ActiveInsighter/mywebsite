import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, blogRoute, docsRoute, gitConfig, projectsRoute } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    links: [
      { text: '博客', url: blogRoute, active: 'nested-url' },
      { text: '文档', url: docsRoute, active: 'nested-url' },
      { text: '作品集', url: projectsRoute, active: 'nested-url' },
      { text: '关于', url: '/about', active: 'url' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
