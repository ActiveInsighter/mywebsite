import type { Metadata } from 'next';
import { projectsSource } from '@/lib/source';
import { ProjectsListView } from '@/components/ProjectsListView';

export const metadata: Metadata = {
  title: '作品集',
  description: '个人项目、开源工具与界面实验集合。',
};

export default function ProjectsPage() {
  const projects = [...projectsSource.getPages()]
    .sort((a, b) => (b.data.year ?? '').localeCompare(a.data.year ?? ''))
    .map((project) => ({
      url: project.url,
      title: project.data.title ?? project.slugs.at(-1) ?? '未命名项目',
      description: project.data.description,
      category: project.data.category,
      techStack: project.data.techStack,
      status: project.data.status,
      year: project.data.year,
      githubUrl: project.data.githubUrl,
      demoUrl: project.data.demoUrl,
    }));

  return <ProjectsListView projects={projects} />;
}
