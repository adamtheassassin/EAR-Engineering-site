import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "franschhoek",
    area: "Franschhoek",
    title: "Electrical, Solar & Aircon Services in Franschhoek | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Franschhoek and the Winelands, for homes, wine farms, estates and hospitality. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your guesthouse needs backup power before a busy weekend, an old village home needs rewiring, or your wine farm needs work done on the cellar, you want an electrician who knows Franschhoek and the Winelands.",
    hero: {
        src: "/Location images/franschhoek.webp",
        alt: "Franschhoek landscape",
    },
    photo: {
        title: "We Are the Electricians Who Know Franschhoek",
        paragraphs: [
            [
                "Franschhoek lives on hospitality and wine. The valley is full of guesthouses, hotels and restaurants along Main Road, working wine farms spread out toward Boschendal, and high-end estate homes tucked in among the vines. Each of them leans hard on a power supply that simply has to keep working.",
            ],
            [
                "A restaurant cannot have the power cut out during service, and a guesthouse cannot leave its visitors in the dark. That is a different kind of pressure to a normal home, and it shapes the way we plan the work, from backup power to boards that can take the load.",
            ],
            [
                "Many of the older homes around the village still run on wiring from a different time, and the surges from each load shedding cycle wear out boards across the valley. Fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " is one of the simplest things we do to protect a property here.",
            ],
        ],
        src: "/Work Photos/solar_commercial.png",
        alt: "Rows of solar panels on a large roof",
    },
    servicesTitle: "Electrical Work Across the Franschhoek Valley",
    servicesIntro:
        "From a village cottage to a hotel kitchen or a working cellar, here is the electrical work we handle around Franschhoek:",
    neighborhoodsTitle: "Serving the Whole Franschhoek Valley",
    neighborhoodsIntro:
        "From the village to the farms at the far end of the valley, here are some of the areas we work in around Franschhoek:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Franschhoek runs on hospitality, and a hotel or restaurant uses power right through the day. A solar system with battery backup keeps the bills down and keeps service going when the grid drops, which matters a great deal when you have guests booked in. We fit ",
                    {
                        href: "/solar-installation",
                        label: "solar systems",
                    },
                    " on village properties, wine farms and estate homes across the valley.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "Summers in the valley get hot, and guests expect their rooms to stay cool and quiet. We fit efficient units for guesthouses and hotels, climate control for restaurants and tasting rooms, and split units for homes. Here is more on our ",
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
                    "The valley mixes old Cape Dutch homes with high-end estates and working wine farms. Our registered electricians handle careful rewiring of older buildings, full installs on new estate homes, three-phase work for cellars, and ",
                    {
                        href: "/coc",
                        label: "Certificates of Compliance (COC)",
                    },
                    " for property sales.",
                ],
            ],
        },
    ],
    directions: {
        title: "Getting to Us from Franschhoek",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130. From the Franschhoek valley it is a straightforward drive through the Winelands:",
        items: [
            {
                title: "From the village:",
                desc: "Take the R45 and Helshoogte Pass toward Stellenbosch, then the R44 south to Somerset West. Around forty minutes.",
            },
            {
                title: "From Pearl Valley:",
                desc: "Join the R45 toward Paarl, pick up the N1 and then the R44 down to Somerset West.",
            },
            {
                title: "From the wine farms:",
                desc: "Most of the estates feed onto the R45, which connects you toward Stellenbosch and Somerset West.",
            },
        ],
    },
    legacyFaqSchema: true,
    related: [
        { href: "/areas/worcester", label: "Electrician in Worcester" },
    ],
    services: [
        {
            title: "Installations & Wiring",
            icon: "FaWrench",
            desc: "New builds, restaurant fit-outs and guesthouse upgrades, wired to handle the steady demand of a busy hospitality property.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "A guesthouse or restaurant cannot afford a board that trips mid-service. We upgrade tired boards and add surge protection so your power stays steady.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "Selling an estate home or letting out a guest cottage in Franschhoek means you need a valid COC. We inspect, repair, and issue it.",
            link: "/coc",
        },
        {
            title: "Generator & Backup Power",
            icon: "FaCarBattery",
            desc: "Restaurants, hotels and wine farms rely on us for generators and changeover switches that keep the kitchen and cellar running through an outage.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "When something trips on a busy weekend in the valley, we trace the fault and get you back up and running quickly.",
        },
    ],
    neighborhoods: [
        { name: "Franschhoek Village & Main Road", desc: "Guesthouses, restaurants, COCs and heritage rewiring" },
        { name: "Huguenot", desc: "Residential installations, solar, DB board upgrades" },
        { name: "Groendal", desc: "Home wiring, repairs, COC for property sales" },
        { name: "La Motte", desc: "Estate homes, solar, backup power" },
        { name: "Wemmershoek", desc: "Rural and residential electrical, fault finding" },
        { name: "Dieu Donne", desc: "Hillside homes, solar and aircon installs" },
        { name: "Pearl Valley", desc: "Estate-friendly electrical work, solar, generators" },
        { name: "Boschendal & Wine Farms", desc: "Cellar electrics, three-phase, pumps, outbuildings" },
        { name: "Berg River Farms", desc: "Agricultural electrical, backup power, maintenance" },
    ],
    faqs: [
        {
            q: "Do you really cover Franschhoek?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, and we travel out to the Franschhoek valley regularly for homes, wine farms, estates and hospitality clients. We are a Helderberg team that knows the Winelands well, not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to Franschhoek for a fault?",
            a: "Franschhoek is around forty minutes from our base, so we plan visits in advance where we can. For urgent faults, call us on 076 973 7329 and we will get someone out to you as soon as we can.",
        },
        {
            q: "We run a guesthouse and cannot have the power tripping mid-stay. Can you help?",
            a: "Yes. We do a lot of work for guesthouses, hotels and restaurants in Franschhoek. We upgrade boards that are struggling under the load, fit surge protection, and install generators or solar with battery backup so your guests never notice when the grid goes down.",
        },
        {
            q: "My home in the valley is an older Cape Dutch property. Is the wiring a worry?",
            a: "Often, yes. Many of the older homes around the village still run on wiring that was never built for the demands of a modern household. We inspect the whole installation, tell you honestly what is safe, and handle rewiring or upgrades in a way that respects an older building.",
        },
        {
            q: "Do you do work on wine farms and estates around Franschhoek?",
            a: "Yes. We handle cellar electrics, pumps, three-phase supply, outbuildings and cottages on the farms and estates in the valley. We understand that harvest cannot wait, so we plan the work around your season.",
        },
        {
            q: "I am selling a property in Franschhoek and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early in your sale so we have room to sort things out before transfer.",
        },
        {
            q: "Do you install solar in Franschhoek?",
            a: "Yes. The valley gets strong sun for most of the year, so solar works very well here. We install solar with battery backup for homes, guesthouses, restaurants and wine farms, which keeps your power steady and your bills down. A site visit lets us recommend the right system.",
        },
        {
            q: "Can you install air conditioning in my Franschhoek home or business?",
            a: "Yes. We fit quiet, efficient units for guest rooms and restaurants, climate control for tasting rooms, and split units for homes across the valley. We are not tied to one brand, so we recommend what suits the space and the budget.",
        },
        {
            q: "What parts of Franschhoek do you cover?",
            a: "We cover the whole valley, including Franschhoek village and Main Road, Huguenot, Groendal, La Motte, Wemmershoek, Dieu Donne, Pearl Valley, and the wine farms toward Boschendal and the Berg River.",
        },
        {
            q: "How do I get a quote for electrical work in Franschhoek?",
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
            "Franschhoek",
            "Huguenot",
            "Groendal",
            "La Motte",
            "Wemmershoek",
            "Dieu Donne",
            "Pearl Valley",
            "Boschendal",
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
