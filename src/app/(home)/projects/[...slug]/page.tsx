import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectsSource } from '@/lib/source';
import { getMDXComponents } from '@/components/mdx';
import { ArticleHeader } from '@/components/ArticleHeader';
import { projectsRoute } from '@/lib/shared';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const page = projectsSource.getPage(slug);
  if (!page) notFound();

  const { body: MDX } = await page.data.load();

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <ArticleHeader
        backHref={projectsRoute}
        backLabel="返回作品集"
        title={page.data.title ?? slug.at(-1) ?? '项目'}
        description={page.data.description}
        meta={page.data.year ? `年份：${page.data.year}` : undefined}
        category={page.data.category}
        status={page.data.status}
        chips={page.data.techStack}
        githubUrl={page.data.githubUrl}
        demoUrl={page.data.demoUrl}
      />
      <div className="prose max-w-none">
        <MDX components={getMDXComponents()} />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return projectsSource.generateParams();
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = projectsSource.getPage(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
