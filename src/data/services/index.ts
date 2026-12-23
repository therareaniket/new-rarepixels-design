import { ServicePageData } from "@/types/service";
import { uiUxDesignService } from "./ui-ux-design";
import { webDevelopmentService } from "./web-development";
import { brandIdentityDesign } from "./brand-identity";
import { socialMediaMangement } from "./social-media";

export const servicesList: ServicePageData[] = [
    uiUxDesignService,
    webDevelopmentService,
    brandIdentityDesign,
    socialMediaMangement,
    // Add the remaining 9 services here
];

export const servicesBySlug: Record<string, ServicePageData> = Object.fromEntries(
    servicesList.map((service) => [service.slug, service])
);

export function getServiceBySlug(slug: string): ServicePageData | undefined {
    return servicesBySlug[slug];
}