'use client';

import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

interface ArticleHeaderProps {
  backHref: string;
  backLabel: string;
  title: string;
  description?: string;
  meta?: string;
  chips?: string[];
  githubUrl?: string;
  demoUrl?: string;
  status?: '进行中' | '已上线' | '已归档';
  category?: string;
}

const statusColorMap = {
  已上线: 'success',
  进行中: 'warning',
  已归档: 'default',
} as const;

export function ArticleHeader({
  backHref,
  backLabel,
  title,
  description,
  meta,
  chips = [],
  githubUrl,
  demoUrl,
  status,
  category,
}: ArticleHeaderProps) {
  return (
    <Stack spacing={2.5} sx={{ mb: 4 }}>
      <div>
        <Button component={Link} href={backHref} startIcon={<ArrowBackIcon />} size="small" color="inherit">
          {backLabel}
        </Button>
      </div>

      {(category || status) && (
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          {category && <Chip label={category} size="small" variant="outlined" />}
          {status && <Chip label={status} size="small" color={statusColorMap[status]} />}
        </Stack>
      )}

      <Typography variant="h3" component="h1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
        {title}
      </Typography>

      {description && (
        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, lineHeight: 1.6 }}>
          {description}
        </Typography>
      )}

      {(meta || chips.length > 0) && (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
        >
          {meta && (
            <Typography variant="body2" color="text.secondary">
              {meta}
            </Typography>
          )}
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {chips.map((chip) => (
              <Chip key={chip} label={chip} size="small" variant="outlined" />
            ))}
          </Stack>
        </Stack>
      )}

      {(githubUrl || demoUrl) && (
        <Card>
          <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {githubUrl && (
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<GitHubIcon />}
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  查看源码
                </Button>
              )}
              {demoUrl && (
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<OpenInNewIcon />}
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  在线演示
                </Button>
              )}
            </Stack>
          </CardContent>
        </Card>
      )}

      <Divider />
    </Stack>
  );
}
