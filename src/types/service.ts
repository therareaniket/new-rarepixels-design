import { ReactNode } from "react";

export interface ServiceHeroData {
  title: string;
  description: string;
  watermarkText: string;
  backgroundColor: string;
  headingColor: string;
  textColor: string;
  watermarkColor: string;
  backgroundSvg: ReactNode;
  artboardSvg: ReactNode;
}

export interface ServicePageData {
  slug: string;
  seo: {
    title: string;
    description: string;
  };
  hero: ServiceHeroData;
  // Section 2, Section 3, etc. will be added here next
}