import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogSource } from '@/lib/source';
import { getMDXComponents } from '@/components/mdx';
import { ArticleHeader } from '@/components/ArticleHeader';
import { blogRoute } from '@/lib/shared';

interface BlogPostPageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const page = blogSource.getPage(slug);
  if (!page) notFound();

  const { body: MDX } = await page.data.load();
  const metaParts = [page.data.date];
  if (page.data.author) metaParts.push(page.data.author);
  if (page.data.readingTime) metaParts.push(`预计阅读 ${page.data.readingTime}`);

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <ArticleHeader
        backHref={blogRoute}
        backLabel="返回博客列表"
        title={page.data.title ?? slug.at(-1) ?? '文章'}
        description={page.data.description}
        meta={metaParts.join(' · ')}
        chips={page.data.tags}
      />
      <div className="prose max-w-none">
        <MDX components={getMDXComponents()} />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return blogSource.generateParams();
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = blogSource.getPage(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
