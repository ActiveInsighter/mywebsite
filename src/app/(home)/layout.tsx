import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { SiteFooter } from '@/components/SiteFooter';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="flex flex-1 flex-col">
        {children}
        <SiteFooter />
      </div>
    </HomeLayout>
  );
}
