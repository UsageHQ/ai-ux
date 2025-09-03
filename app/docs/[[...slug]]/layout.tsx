import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/app/lib/layout.shared';
import { source } from '@/app/lib/source';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout tree={source.pageTree} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}