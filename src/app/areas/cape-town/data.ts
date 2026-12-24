import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "cape-town",
    area: "Cape Town",
    title: "Electrical, Solar & Aircon Services in Cape Town | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Cape Town, for commercial, industrial and residential clients. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your office needs a fit-out, your apartment block needs a COC, or your business needs backup power and solar to ride out load shedding, you want a registered electrical team that works right across Cape Town.",
    hero: {
        src: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1000&auto=format&fit=crop",
        alt: "Cape Town city and mountain view",
    },
    photo: {
        title: "Electricians Who Work Across Cape Town",
        paragraphs: [
            [
                "Cape Town is really many cities in one. There is the office and retail world of the CBD, the apartment blocks along the Atlantic Seaboard, the leafy homes of the Southern Suburbs, and the warehouses and factories out in Epping and Montague Gardens. Each one needs a different kind of electrical work.",
            ],
            [
                "A lot of our city work is commercial, where downtime is expensive and the wiring has to be right the first time. We are comfortable with three-phase supply, generators and the coordination that comes with working in an occupied office block or a managed building.",
            ],
            [
                "The older inner-city buildings carry their own challenges, with original wiring that was never built for modern demand, and the surges from load shedding wear out boards everywhere. Fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " is one of the simplest ways to protect expensive equipment.",
            ],
        ],
        src: "/Work Photos/generator-hero-new.png",
        alt: "Standby generator outside a building",
    },
    servicesTitle: "Electrical Work Across Cape Town",
    servicesIntro:
        "From an office fit-out to an apartment block or a warehouse, here is the electrical work we handle across the city:",
    neighborhoodsTitle: "Working Right Across the City",
    neighborhoodsIntro:
        "From the CBD to the industrial areas and the suburbs, here are some of the parts of Cape Town we work in:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Cape Town businesses carry heavy power bills, and the flat roofs on offices, warehouses and apartment blocks are perfect for solar. A commercial system with battery backup protects you from load shedding and pays for itself over time. We fit ",
                    {
                        href: "/solar-installation",
                        label: "solar systems",
                    },
                    " for businesses, body corporates and homes across the city.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "Offices, shops and apartments across Cape Town need cooling that runs quietly and does not blow the running costs. We supply and install split units and inverter aircons for commercial and residential clients, and we handle multiple units across a building. Here is more on our ",
                    {
                        href: "/ac-installation",
                        label: "air conditioning",
                    },
                    " work.",
                ],
            ],
        },
        {
            title: "Electrical Services",
            paragraphs: [
                [
                    "Cape Town covers everything from century-old buildings in the City Bowl to industrial units in Epping and apartment blocks on the Atlantic Seaboard. Our registered electricians handle commercial installs, three-phase and industrial work, rewiring, surge damage and ",
                    {
                        href: "/coc",
                        label: "Certificates of Compliance (COC)",
                    },
                    " for sales and leases.",
                ],
            ],
        },
    ],
    directions: {
        title: "Getting to Us from Cape Town",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130, an easy run from the city along the N2:",
        items: [
            {
                title: "From the CBD and City Bowl:",
                desc: "Take the N2 east toward the Helderberg and follow it to the Somerset West exits. Around forty minutes.",
            },
            {
                title: "From the Southern Suburbs:",
                desc: "Join the M3 or N2 heading east, then stay on the N2 toward Somerset West.",
            },
            {
                title: "From Epping and Montague Gardens:",
                desc: "Pick up the N1, link onto the R300, then the N2 down toward the Helderberg.",
            },
        ],
    },
    legacyFaqSchema: true,
    related: [
        { href: "/areas/kraaifontein", label: "Electrician in Kraaifontein" },
        {
            href: "/areas/brackenfell",
            label: "Electrician in Brackenfell",
        },
        {
            href: "/areas/bellville",
            label: "Electrical services in Bellville",
        },
        {
            href: "/emergency-electrician",
            label: "24 hour emergency electrician",
        },
    ],
    services: [
        {
            title: "Commercial & Office Installations",
            icon: "FaWrench",
            desc: "Office fit-outs, retail premises and industrial units, wired and certified for the load a working business puts on its supply.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Inner-city buildings and older homes often outgrow their boards. We upgrade boards that keep tripping and add surge protection to keep equipment safe.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "Selling or leasing a property in Cape Town means you need a valid COC. We inspect the wiring, fix whatever fails, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generator Installations",
            icon: "FaCarBattery",
            desc: "Offices, shops and industrial units rely on us for generators and changeover switches that keep the business running through an outage.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "A fault that takes out a floor of offices needs sorting fast. We trace the problem, fix it, and get the building back to normal.",
        },
    ],
    neighborhoods: [
        { name: "CBD & City Bowl", desc: "Office fit-outs, heritage rewiring, commercial COCs" },
        { name: "Atlantic Seaboard", desc: "Apartment blocks, body corporate work, repairs" },
        { name: "Southern Suburbs", desc: "Home installations, solar, DB board upgrades" },
        { name: "Woodstock & Salt River", desc: "Commercial and light industrial electrical" },
        { name: "Observatory", desc: "Residential wiring, COCs, fault finding" },
        { name: "Century City", desc: "Offices, retail, generators and backup power" },
        { name: "Constantia", desc: "Residential installs, solar, aircon" },
        { name: "Epping & Montague Gardens", desc: "Three-phase, industrial installs, generators" },
        { name: "Claremont & Newlands", desc: "Homes, offices, solar and aircon installs" },
    ],
    faqs: [
        {
            q: "Do you really cover Cape Town?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, and we take on work right across the city for commercial and residential clients. We are a registered Cape Town team, not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get into the city for a job?",
            a: "Most of Cape Town is around forty minutes from our base on the N2, so we book visits in advance where we can. For urgent faults, call us on 076 973 7329 and we will arrange to get someone out to you as soon as possible.",
        },
        {
            q: "Do you do commercial and office electrical work?",
            a: "Yes. A big part of our city work is commercial, from office fit-outs and retail premises to industrial units. We handle installations, maintenance, generators, three-phase supply and COCs for businesses across Cape Town.",
        },
        {
            q: "Do you work with body corporates and apartment blocks?",
            a: "Yes. We work with body corporates and managing agents on apartment blocks, especially around the Atlantic Seaboard and City Bowl. We handle shared electrical work, repairs, COCs and the kind of jobs that need to be coordinated across a building.",
        },
        {
            q: "My building is old and the wiring is original. Should I be worried?",
            a: "Often, yes. A lot of the City Bowl and inner-city buildings still run on wiring that is decades old and was never built for today's demand. We inspect the installation, tell you honestly what is safe, and plan rewiring or upgrades around how the building is used.",
        },
        {
            q: "I am selling or leasing a property in Cape Town and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early so we have room to sort things out before your deadline.",
        },
        {
            q: "Do you install solar in Cape Town?",
            a: "Yes. The flat roofs on offices, warehouses and apartment blocks are ideal for solar, and a commercial system with battery backup protects you from load shedding while bringing down a heavy bill. We fit solar for businesses, body corporates and homes across the city.",
        },
        {
            q: "Can you install air conditioning for offices and shops in Cape Town?",
            a: "Yes. We supply and install split units and inverter aircons for offices, shops and apartments, and we are comfortable handling multiple units across a commercial building. We recommend units that run quietly and keep the running costs down.",
        },
        {
            q: "What parts of Cape Town do you cover?",
            a: "We cover the city broadly, including the CBD and City Bowl, the Atlantic Seaboard, the Southern Suburbs, Woodstock and Salt River, Observatory, Century City, Constantia, and the industrial areas around Epping and Montague Gardens.",
        },
        {
            q: "How do I get a quote for electrical work in Cape Town?",
            a: "Call us on 076 973 7329 or send us a message. We will arrange a visit to your property and give you a clear price once we have seen what the job needs.",
        },
    ],
    schema: {
        "@context": "https://schema.org",
        "@type": "ElectricalContractor",
        name: "EAR Electrical Engineering Electrician Somerset West",
        address: {
            "@type": "PostalAddress",
            streetAddress: "60 Abelia St, Somerset West",
            addressLocality: "Cape Town",
            addressRegion: "Western Cape",
            postalCode: "7130",
            addressCountry: "ZA",
        },
        telephone: "076 973 7329",
        url: "https://earengineering.co.za",
        currenciesAccepted: "ZAR",
        areaServed: [
            "Cape Town",
            "City Bowl",
            "Atlantic Seaboard",
            "Southern Suburbs",
            "Woodstock",
            "Observatory",
            "Century City",
            "Constantia",
        ],
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Electrical, Solar and AC Services",
            itemListElement: [
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical Installations" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "DB Board Upgrades" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "COC Certificates" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Generator Installations" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Solar Installation" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Air Conditioning Installation" } },
            ],
        },
    },
};
