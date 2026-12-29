'use client';

import Link from 'next/link';
import GitHubIcon from '@mui/icons-material/GitHub';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { authorName, docsRoute, gitConfig } from '@/lib/shared';

const skills = [
  'TypeScript',
  'React 19',
  'Next.js',
  'MUI (Material UI)',
  'Tailwind CSS',
  'Fumadocs',
  'Node.js',
  'Git & EdgeOne',
];

export function AboutView() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={4}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' } }}
        >
          <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32, fontWeight: 700 }}>
            {authorName.slice(0, 1).toUpperCase()}
          </Avatar>
          <Stack spacing={1}>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
              关于我
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {authorName} · 开发者 / 喜欢折腾全栈应用、文档系统与界面设计
            </Typography>
          </Stack>
        </Stack>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
              你好 👋
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.85 }}>
              这个网站是我用来沉淀知识、分享技术博客与展示个人作品的地方。它基于 Next.js App Router 与 Fumadocs 构建，文档界面沿用 Fumadocs 官方组件，其余展示与交互页面采用最新的 MUI v9 组件库。
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              常用技术栈
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {skills.map((skill) => (
                <Chip key={skill} label={skill} variant="outlined" />
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Divider />

        <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<GitHubIcon />}
            href={`https://github.com/${gitConfig.user}`}
            target="_blank"
            rel="noreferrer"
          >
            GitHub 主页
          </Button>
          <Button component={Link} href={docsRoute} variant="outlined" startIcon={<MenuBookOutlinedIcon />}>
            查看文档
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
