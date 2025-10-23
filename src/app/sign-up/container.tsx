'use client';
import RenderBackgrounds from '@/components/common/RenderBackgrounds';
import { cn } from '@/utils';
import type { FC } from 'react';
import { ContainerProps } from '@/types';
import SignUp3 from '@/components/sections/SignUp3';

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
      <SignUp3 section={page.sections['SignUp3']} />
    </main>
  );
};

export default Container;
