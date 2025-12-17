import React from 'react';
import Hero from 'src/components/Hero';
import TechStack from 'src/components/TechStack';
import { PageWrapper } from 'src/components/ui/PageWrapper';

export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <TechStack />
    </PageWrapper>
  );
}