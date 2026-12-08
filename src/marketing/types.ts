export type Diagram =
  'workflow' | 'calendar' | 'comparison' | 'measurement' | 'reliability' | 'formula';
export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}
export interface MarketingPage {
  path: string;
  kind: 'home' | 'product' | 'guide' | 'glossary' | 'index';
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: 'inspection' | 'workbench';
  diagram: Diagram;
  sections: ContentSection[];
  faqs: [string, string][];
  related: string[];
  tool?: 'checklist' | 'plan' | 'mttr' | 'hours';
}
export const section = (
  heading: string,
  paragraphs: string[],
  bullets?: string[],
): ContentSection => ({ heading, paragraphs, bullets });
