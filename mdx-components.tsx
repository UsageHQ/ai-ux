import type { MDXComponents } from 'mdx/types';
import { IntroCard } from './components/intro-card';
import { StructureChart } from './components/structure-chart';
import { RefLink } from './components/reference';
import { Promotion } from './components/promotion';
import { SampleUI } from './components/sample-ui';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    IntroCard,
    StructureChart,
    RefLink,
    Promotion,
    SampleUI,
  };
}