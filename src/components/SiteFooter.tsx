'use client';

import Link from 'next/link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';
import { appName, authorName, blogRoute, docsRoute, gitConfig, projectsRoute } from '@/lib/shared';

export function SiteFooter() {
  return (
    <Box component="footer" sx={{ mt: 'auto', pt: 6, pb: 4 }}>
      <Divider />
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {appName} · Built by {authorName} with Fumadocs &amp; MUI
          </Typography>
          <Stack direction="row" spacing={3}>
            <MuiLink component={Link} href={blogRoute} underline="hover" color="text.secondary" variant="body2">
              博客
            </MuiLink>
            <MuiLink component={Link} href={docsRoute} underline="hover" color="text.secondary" variant="body2">
              文档
            </MuiLink>
            <MuiLink component={Link} href={projectsRoute} underline="hover" color="text.secondary" variant="body2">
              作品集
            </MuiLink>
            <MuiLink
              href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
              target="_blank"
              rel="noreferrer"
              underline="hover"
              color="text.secondary"
              variant="body2"
            >
              GitHub
            </MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
