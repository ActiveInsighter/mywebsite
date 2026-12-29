'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { HomeProjectItem } from './HomeView';

export interface ProjectListItem extends HomeProjectItem {
  githubUrl?: string;
  demoUrl?: string;
}

const statusColorMap = {
  已上线: 'success',
  进行中: 'warning',
  已归档: 'default',
} as const;

export function ProjectsListView({ projects }: { projects: ProjectListItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');

  const categories = useMemo(() => {
    const set = new Set<string>(projects.map((p) => p.category));
    return ['全部', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === '全部') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={1.5} sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
          作品集
        </Typography>
        <Typography variant="body1" color="text.secondary">
          这里展示我做过的 Web 应用、开源工具与界面实验。
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 4 }}>
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            clickable
            color={selectedCategory === cat ? 'primary' : 'default'}
            variant={selectedCategory === cat ? 'filled' : 'outlined'}
            onClick={() => setSelectedCategory(cat)}
          />
        ))}
      </Stack>

      <Grid container spacing={3}>
        {filtered.map((project) => (
          <Grid key={project.url} size={{ xs: 12, md: 6, lg: 4 }}>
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
                sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}
              >
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Chip label={project.category} size="small" variant="outlined" />
                      {project.year && (
                        <Typography variant="caption" color="text.secondary">
                          {project.year}
                        </Typography>
                      )}
                    </Stack>
                    <Chip label={project.status} size="small" color={statusColorMap[project.status]} />
                  </Stack>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {project.title}
                  </Typography>
                  {project.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ flex: 1, lineHeight: 1.65 }}>
                      {project.description}
                    </Typography>
                  )}
                  <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap', pt: 0.5 }}>
                    {project.techStack.map((tech) => (
                      <Chip key={tech} label={tech} size="small" />
                    ))}
                  </Stack>
                </CardContent>
              </CardActionArea>
              {(project.githubUrl || project.demoUrl) && (
                <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                  {project.githubUrl && (
                    <Button
                      size="small"
                      startIcon={<GitHubIcon fontSize="small" />}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      源码
                    </Button>
                  )}
                  {project.demoUrl && (
                    <Button
                      size="small"
                      startIcon={<OpenInNewIcon fontSize="small" />}
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      演示
                    </Button>
                  )}
                </CardActions>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
