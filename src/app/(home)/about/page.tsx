import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';

export const metadata: Metadata = {
  title: '关于',
  description: '了解更多关于我的信息与常用技术栈。',
};

export default function AboutPage() {
  return <AboutView />;
}
