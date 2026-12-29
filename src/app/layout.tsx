import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { MuiProvider } from '@/components/MuiProvider';
import { appName, siteDescription, siteUrl } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: appName, template: `%s | ${appName}` },
  description: siteDescription,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" className={inter.variable} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen font-sans">
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <RootProvider>
            <MuiProvider>{children}</MuiProvider>
          </RootProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
