import { blogSource, projectsSource, source } from '@/lib/source';
import { HomeView } from '@/components/HomeView';

export default function HomePage() {
  const posts = [...blogSource.getPages()].sort((a, b) => b.data.date.localeCompare(a.data.date));
  const projects = projectsSource.getPages();
  const docs = source.getPages();

  const recentPosts = posts.slice(0, 4).map((post) => ({
    url: post.url,
    title: post.data.title ?? post.slugs.at(-1) ?? '未命名文章',
    description: post.data.description,
    date: post.data.date,
    tags: post.data.tags,
    readingTime: post.data.readingTime,
  }));

  const featuredProjects = (projects.filter((p) => p.data.featured).length > 0
    ? projects.filter((p) => p.data.featured)
    : projects
  )
    .slice(0, 3)
    .map((project) => ({
      url: project.url,
      title: project.data.title ?? project.slugs.at(-1) ?? '未命名项目',
      description: project.data.description,
      category: project.data.category,
      techStack: project.data.techStack,
      status: project.data.status,
      year: project.data.year,
    }));

  return (
    <HomeView
      recentPosts={recentPosts}
      featuredProjects={featuredProjects}
      stats={{
        posts: posts.length,
        docs: docs.length,
        projects: projects.length,
      }}
    />
  );
}
