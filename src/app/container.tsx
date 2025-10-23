'use client';
import RenderBackgrounds from '@/components/common/RenderBackgrounds';
import { cn } from '@/utils';
import type { FC } from 'react';
import { ContainerProps } from '@/types';
import WavifyNavbar from '@/components/sections/WavifyNavbar';
import WavifyHero from '@/components/sections/WavifyHero';
import WavifyContent from '@/components/sections/WavifyContent';
import WavifyFeature from '@/components/sections/WavifyFeature';
import ElevatrContent from '@/components/sections/ElevatrContent';
import WavifyAccordion from '@/components/sections/WavifyAccordion';
import WavifyCTA from '@/components/sections/WavifyCTA';
import WavifyFooter from '@/components/sections/WavifyFooter';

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
      <WavifyNavbar section={page.sections['WavifyNavbar']} />
      <WavifyHero section={page.sections['WavifyHero']} />
      <WavifyContent section={page.sections['WavifyContent']} />
      <WavifyFeature section={page.sections['WavifyFeature']} />
      <ElevatrContent section={page.sections['ElevatrContent']} />
      <WavifyAccordion section={page.sections['WavifyAccordion']} />
      <WavifyCTA section={page.sections['WavifyCTA']} />
      <WavifyFooter section={page.sections['WavifyFooter']} />
    </main>
  );
};

export default Container;
