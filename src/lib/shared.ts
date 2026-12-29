import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'MyWebsite';
export const siteUrl = 'https://works.any1.tech';
export const siteDescription = '个人网站 · 技术博客、知识文档与作品集';
export const authorName = 'ActiveInsighter';
export const docsRoute = '/docs';
export const blogRoute = '/blog';
export const projectsRoute = '/projects';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'ActiveInsighter',
  repo: 'mywebsite',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
