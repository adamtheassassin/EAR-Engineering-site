import type { Metadata } from "next";
import type { ServiceLink } from "./service-page";

export type RichText = (string | { href: string; label: string })[];
export type AreaIcon =
    | "FaWrench"
    | "FaBoltLightning"
    | "FaScrewdriverWrench"
    | "FaShieldHalved"
    | "FaCarBattery"
    | "FaHandshake"
    | "FaSolarPanel"
    | "FaSnowflake";
export type AreaCard = { title: string; desc: string; icon: AreaIcon; link?: string; label?: string };
export type AreaPageData = {
    slug: string;
    area: string;
    travelFromBase?: boolean | string;
    title: string;
    description: string;
    h1Prefix: string;
    intro: string;
    hero: { src: string; alt: string };
    photo: { title: string; paragraphs: RichText[]; src: string; alt: string };
    servicesTitle: string;
    servicesIntro: string;
    services: AreaCard[];
    neighborhoodsTitle: string;
    neighborhoodsIntro: string;
    neighborhoods: { name: string; desc: string }[];
    panels: { title: string; paragraphs: RichText[] }[];
    directions: { title: string; intro: string; items: { title: string; desc: string }[] };
    faqs: { q: string; a: string }[];
    schema: Record<string, unknown>;
    legacyFaqSchema?: boolean;
    steps?: { title: string; desc: string }[];
    checklist?: { title: string; desc: string }[];
    cta?: { title: string; text: string };
    related?: ServiceLink[];
};

export function areaMetadata(data: AreaPageData): Metadata {
    return {
        title: data.title,
        description: data.description,
        alternates: { canonical: `https://earengineering.co.za/areas/${data.slug}` },
    };
}
