'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { HomeBlogItem } from './HomeView';

export function BlogListView({ posts }: { posts: HomeBlogItem[] }) {
  const [selectedTag, setSelectedTag] = useState<string>('全部');
  const [query, setQuery] = useState<string>('');

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) set.add(tag);
    }
    return ['全部', ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchTag = selectedTag === '全部' || post.tags.includes(selectedTag);
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.description ?? '').toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchTag && matchQuery;
    });
  }, [posts, selectedTag, query]);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={1.5} sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
          博客
        </Typography>
        <Typography variant="body1" color="text.secondary">
          记录工程实践、前端探索与个人思考。共 {posts.length} 篇文章。
        </Typography>
      </Stack>

      <Stack spacing={2.5} sx={{ mb: 4 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="搜索标题、简介或标签..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              clickable
              color={selectedTag === tag ? 'primary' : 'default'}
              variant={selectedTag === tag ? 'filled' : 'outlined'}
              onClick={() => setSelectedTag(tag)}
            />
          ))}
        </Stack>
      </Stack>

      {filtered.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography color="text.secondary">没有找到匹配的文章。</Typography>
        </Box>
      ) : (
        <Stack spacing={2.5}>
          {filtered.map((post) => (
            <Card key={post.url} sx={{ '&:hover': { borderColor: 'primary.main' } }}>
              <CardActionArea component={Link} href={post.url}>
                <CardContent sx={{ p: 3 }}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1}
                    sx={{
                      justifyContent: 'space-between',
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      mb: 1,
                    }}
                  >
                    <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                      {post.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                      {post.date}
                      {post.readingTime ? ` · ${post.readingTime}` : ''}
                    </Typography>
                  </Stack>
                  {post.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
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
      )}
    </Container>
  );
}
