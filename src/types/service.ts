import { ReactNode } from "react";

export type SubServiceCardVariant =
  | "chevron-left"
  | "card-tr"
  | "card-ml"
  | "card-midc"
  | "card-mr"
  | "card-bl"
  | "chevron-right";

export type ToolSlotKind = "logo" | "empty" | "faded";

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

export interface SubServiceCardItem {
  id: string;
  title: string;
  titleColor: string;
  description: string;
  bgColor: string;
  textColor?: string;
  variant: SubServiceCardVariant;
}

export interface SubServicesData {
  sectionBgColor: string;
  title: string;
  titleColor: string;
  description: string;
  textColor?: string;
  cards: SubServiceCardItem[];
}

export interface MultiDescriptionData {
  section1Title: string;
  section1Description1: string;
  section1Description2: string;
  section2Title: string;
  section2Description1: string;
  section2Description2: string;
  section2Description3: string;
}

export interface ServicesBuildForCardItem {
  id: string;
  title: string;
  titleColor: string;
  description: string;
  textColor: string;
  bgColor?: string;
}

export interface ServicesBuildForData {
  title: string;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  cards: ServicesBuildForCardItem[];
  lineHeightBgColor: string;
  activeBtnBgColor: string;
  activeBtnTextColor: string;
  btnBgColor: string;
  btnTextColor: string;
  btnBorderColor: string;
}

export interface ServicesProcessCardItem {
  id: string;
  activeBgColor?: string;
  activeTitleColor: string;
  activeTextColor: string;
  numberText: string;
  bgColor?: string;
  title: string;
  titleColor: string;
  description1: string;
  description2: string;
  textColor: string;
}

export interface ServicesProcessSectionData {
  title: string;
  titleColor: string;
  description: string;
  textColor: string;
  cards: ServicesProcessCardItem[];
}

export interface ServicesVideoSectionData {
  title: string;
  titleColor: string;
  description: string;
  textColor: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export interface ServicesToolSlot {
  id: string;
  kind: ToolSlotKind;
  imageUrl?: string;
  altText?: string;
  width?: number;
  height?: number;
  bgColor?: string; // e.g. "#F8F8FA"
  opacity?: number; // e.g. 0.5 for faded slots
}

export interface ServicesToolsRow {
  id: string;
  slots: ServicesToolSlot[];
  isCenterRow?: boolean; // Set true on the row that holds the title & description
}

export interface ServicesToolsSectionData {
  title: string;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  defaultCardBgColor?: string; // e.g. "#F8F8FA"
  desktopRows: ServicesToolsRow[];
  tabletRows: ServicesToolsRow[];
}

export interface ServicesTeamEngagesSectionData {
  title: string;
  description: string;

  card1Title: string;
  card1Description: string;

  card2Title: string;
  card2Description: string;

  card3Title: string;
  card3Description: string;

  tableTitle1: string;
  tableTitle2: string;
  tableTitle3: string;
  tableTitle4: string;

  tableRow1Title1: string;
  tableRow1Description1: string;
  tableRow1Description2: string;
  tableRow1Description3: string;

  tableRow2Title1: string;
  tableRow2Description1: string;
  tableRow2Description2: string;
  tableRow2Description3: string;

  tableRow3Title1: string;
  tableRow3Description1: string;
  tableRow3Description2: string;
  tableRow3Description3: string;

  bottomNote: string;
}

export interface DevSecurityCardItem {
  id: string;
  title: string;
  description: string;
  titleColor?: string;
  textColor?: string;
}

export interface DevServicesSecuritySectionData {
  sectionBgColor?: string;
  title: string;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  imageUrl: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  cards: DevSecurityCardItem[];
}

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export interface ServiceFaqSectionData {
  title: string;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  initialVisibleCount?: number;
  ctaLabel?: string;
  ctaHref?: string;
  items: FaqItem[];
}

export interface ServicePageData {
  slug: string;
  seo: {
    title: string;
    description: string;
  };
  hero: ServiceHeroData;
  multidescription: MultiDescriptionData;
  subServices: SubServicesData;
  servicesBuildFor: ServicesBuildForData;
  servicesProcess: ServicesProcessSectionData;
  servicesTools: ServicesToolsSectionData;
  servicesTeamEngaged: ServicesTeamEngagesSectionData;
  security?: DevServicesSecuritySectionData;
  servicesVideo: ServicesVideoSectionData;
  servicesFaq: ServiceFaqSectionData;
}