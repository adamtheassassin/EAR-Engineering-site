import type { Metadata } from "next";

export type ServiceLink = { href: string; label: string; description?: string };
export type ServiceCard = { title: string; paragraphs: string[] };
export type ServicePageData = {
    slug: string;
    name: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    category: "Solar" | "Electrical";
    hero: { src: string; alt: string };
    overview: { iconSet?: "electrical"; title: string; intro: string; cards: ServiceCard[] };
    photo: { src: string; alt: string; caption: string; title: string; paragraphs: string[] };
    steps: ServiceCard[];
    checklist: { title: string; intro: string; items: ServiceCard[] };
    cta: { title: string; text: string };
    comparison: { title: string; headings: [string, string]; rows: [string, string][] };
    local: { title: string; paragraphs: (string | (string | ServiceLink)[])[]; contextLink: ServiceLink; areas: ServiceLink[] };
    related: ServiceLink[];
    faqs: { q: string; a: string }[];
    closing: string;
    closingTitle?: string;
    emergency?: boolean;
};

export function serviceMetadata(data: ServicePageData): Metadata {
    return {
        title: data.title,
        description: data.description,
        alternates: { canonical: `https://earengineering.co.za/${data.slug}` },
    };
}

export function serviceSchema(data: ServicePageData, additionalAreas: string[] = []) {
    const areaServed = ["Helderberg", "Cape Town", "Somerset West", "Strand", "Gordon's Bay", "Stellenbosch", "Paarl", "Franschhoek", "Durbanville", "Bellville", ...additionalAreas];
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "LocalBusiness",
                "@id": "https://earengineering.co.za/#business",
                name: "EAR Electrical Engineering",
                url: "https://earengineering.co.za",
                telephone: "076 973 7329",
                email: "info@earengineering.co.za",
                foundingDate: "1994",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "60 Abelia St, Somerset West",
                    addressLocality: "Cape Town",
                    addressRegion: "Western Cape",
                    postalCode: "7130",
                    addressCountry: "ZA",
                },
                openingHours: "Mo-Su 00:00-23:59",
                areaServed,
            },
            {
                "@type": "Service",
                name: data.name,
                serviceType: data.name,
                url: `https://earengineering.co.za/${data.slug}`,
                description: data.description,
                provider: { "@id": "https://earengineering.co.za/#business" },
                areaServed,
            },
        ],
    };
}
