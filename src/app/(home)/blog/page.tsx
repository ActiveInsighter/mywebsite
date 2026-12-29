import type { Metadata } from 'next';
import { blogSource } from '@/lib/source';
import { BlogListView } from '@/components/BlogListView';

export const metadata: Metadata = {
  title: '博客',
  description: '记录工程实践、前端探索与个人思考。',
};

export default function BlogPage() {
  const posts = [...blogSource.getPages()]
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map((post) => ({
      url: post.url,
      title: post.data.title ?? post.slugs.at(-1) ?? '未命名文章',
      description: post.data.description,
      date: post.data.date,
      tags: post.data.tags,
      readingTime: post.data.readingTime,
    }));

  return <BlogListView posts={posts} />;
}
