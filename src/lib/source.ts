import { llms, loader } from 'fumadocs-core/source';
import { defineCollections, defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { blogRoute, docsRoute, projectsRoute } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  schema: pageSchema.extend({
    date: z.string(),
    tags: z.array(z.string()).default([]),
    author: z.string().optional(),
    readingTime: z.string().optional(),
  }),
});

const projects = defineCollections({
  type: 'doc',
  dir: 'content/projects',
  schema: pageSchema.extend({
    category: z.string().default('Web 应用'),
    techStack: z.array(z.string()).default([]),
    status: z.enum(['进行中', '已上线', '已归档']).default('已上线'),
    year: z.string().optional(),
    githubUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
});

export const blogSource = loader(blog.toFumadocsSource(), {
  baseUrl: blogRoute,
});

export const projectsSource = loader(projects.toFumadocsSource(), {
  baseUrl: projectsRoute,
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
