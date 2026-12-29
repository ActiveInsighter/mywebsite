'use client';

import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import CodeIcon from '@mui/icons-material/Code';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { appName, blogRoute, docsRoute, projectsRoute } from '@/lib/shared';

export interface HomeBlogItem {
  url: string;
  title: string;
  description?: string;
  date: string;
  tags: string[];
  readingTime?: string;
}

export interface HomeProjectItem {
  url: string;
  title: string;
  description?: string;
  category: string;
  techStack: string[];
  status: '进行中' | '已上线' | '已归档';
  year?: string;
}

interface HomeViewProps {
  recentPosts: HomeBlogItem[];
  featuredProjects: HomeProjectItem[];
  stats: {
    posts: number;
    docs: number;
    projects: number;
  };
}

const statusColorMap = {
  已上线: 'success',
  进行中: 'warning',
  已归档: 'default',
} as const;

export function HomeView({ recentPosts, featuredProjects, stats }: HomeViewProps) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      {/* Hero */}
      <Stack spacing={3} sx={{ maxWidth: 760, mb: { xs: 8, md: 10 } }}>
        <Box>
          <Chip
            icon={<RocketLaunchOutlinedIcon />}
            label="Fumadocs × Material UI 个人空间"
            color="primary"
            variant="outlined"
            size="small"
          />
        </Box>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.03em',
            fontSize: { xs: '2.25rem', md: '3.5rem' },
            lineHeight: 1.15,
          }}
        >
          你好，欢迎来到 {appName}
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400, lineHeight: 1.7, maxWidth: 640 }}
        >
          这里记录我的技术博客、结构化知识文档与个人开源作品集。文档区保持 Fumadocs 官方流畅体验，展示与交互界面基于最新 MUI v9 组件打造。
        </Typography>
        <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap', pt: 1 }}>
          <Button
            component={Link}
            href={blogRoute}
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
          >
            阅读博客
          </Button>
          <Button
            component={Link}
            href={docsRoute}
            variant="outlined"
            size="large"
            startIcon={<MenuBookOutlinedIcon />}
          >
            浏览文档
          </Button>
          <Button
            component={Link}
            href={projectsRoute}
            color="inherit"
            size="large"
            startIcon={<CodeIcon />}
          >
            查看作品集
          </Button>
        </Stack>
      </Stack>

      {/* Quick Stats */}
      <Grid container spacing={2.5} sx={{ mb: { xs: 8, md: 10 } }}>
        {[
          { label: '技术博客', value: stats.posts, desc: '记录实践与思考', href: blogRoute, icon: <ArticleOutlinedIcon color="primary" /> },
          { label: '知识文档', value: stats.docs, desc: 'Fumadocs 官方界面', href: docsRoute, icon: <MenuBookOutlinedIcon color="primary" /> },
          { label: '作品集', value: stats.projects, desc: '项目与开源实验', href: projectsRoute, icon: <CodeIcon color="primary" /> },
        ].map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 4 }}>
            <Card
              sx={{
                height: '100%',
                '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' },
              }}
            >
              <CardActionArea component={Link} href={item.href} sx={{ height: '100%', p: 0.5 }}>
                <CardContent>
                  <Stack
                    direction="row"
                    sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {item.label}
                    </Typography>
                    {item.icon}
                  </Stack>
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                    {item.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Featured Projects */}
      <Box component="section" sx={{ mb: { xs: 8, md: 10 } }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
            精选作品
          </Typography>
          <Button component={Link} href={projectsRoute} endIcon={<ArrowForwardIcon />} size="small">
            全部作品
          </Button>
        </Stack>
        <Grid container spacing={2.5}>
          {featuredProjects.map((project) => (
            <Grid key={project.url} size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' },
                }}
              >
                <CardActionArea
                  component={Link}
                  href={project.url}
                  sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}
                >
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                      <Chip label={project.category} size="small" variant="outlined" />
                      <Chip label={project.status} size="small" color={statusColorMap[project.status]} />
                    </Stack>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {project.title}
                    </Typography>
                    {project.description && (
                      <Typography variant="body2" color="text.secondary" sx={{ flex: 1, lineHeight: 1.6 }}>
                        {project.description}
                      </Typography>
                    )}
                    <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap', pt: 0.5 }}>
                      {project.techStack.slice(0, 3).map((tech) => (
                        <Chip key={tech} label={tech} size="small" />
                      ))}
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Recent Blog Posts */}
      <Box component="section">
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
            最新文章
          </Typography>
          <Button component={Link} href={blogRoute} endIcon={<ArrowForwardIcon />} size="small">
            全部文章
          </Button>
        </Stack>
        <Stack spacing={2}>
          {recentPosts.map((post) => (
            <Card key={post.url} sx={{ '&:hover': { borderColor: 'primary.main' } }}>
              <CardActionArea component={Link} href={post.url}>
                <CardContent>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1}
                    sx={{
                      justifyContent: 'space-between',
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      mb: 1,
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {post.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                      {post.date}
                      {post.readingTime ? ` · ${post.readingTime}` : ''}
                    </Typography>
                  </Stack>
                  {post.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.65 }}>
                      {post.description}
                    </Typography>
                  )}
                  <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
                    {post.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
