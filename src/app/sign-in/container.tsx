'use client';
import RenderBackgrounds from '@/components/common/RenderBackgrounds';
import { cn } from '@/utils';
import type { FC } from 'react';
import { ContainerProps } from '@/types';

const Container: FC<ContainerProps> = ({ page }) => {
  return (
    <main
      className={cn(
        'relative min-h-screen min-w-min overflow-clip',
        page.containerClasses
      )}
    >
      <RenderBackgrounds backgrounds={page.backgrounds || []} />

      {/* Page Sections */}
    </main>
  );
};

export default Container;
