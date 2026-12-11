import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "stellenbosch",
    area: "Stellenbosch",
    title: "Electrical, Solar & Aircon Services in Stellenbosch | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Stellenbosch and the Winelands, including wine farms, estates and Technopark. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When the wiring in your old Dorp Street home needs attention, your wine farm needs work done on the cellar, or you want solar fitted on an estate property, you want an electrician who knows Stellenbosch and the Winelands.",
    hero: {
        src: "/Location images/StellenboschWC-Aerial.webp",
        alt: "Stellenbosch landscape",
    },
    photo: {
        title: "We Are the Electricians Who Know Stellenbosch",
        paragraphs: [
            [
                "Stellenbosch is a town of very different worlds. There are the historic homes around Dorp Street and the centre, the family suburbs of Dalsig and Mostertsdrift, the student rentals packed around the university, the Technopark business hub, and the wine farms and estates spread out across the valley.",
            ],
            [
                "Each one needs something different. The older homes often run on wiring that is decades past its prime and was never built for the load a modern household puts on it. The farms and estates need proper three-phase work for cellars, pumps and outbuildings, and they cannot afford long downtime during harvest.",
            ],
            [
                "On every kind of property, the surges that come with load shedding wear out boards and damage appliances. Fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " is one of the simplest and most useful upgrades we recommend, whether it is a student flat or a working farm.",
            ],
        ],
        src: "/Work Photos/ac_background_stellenbosch.webp",
        alt: "Outdoor air conditioning units alongside a building",
    },
    servicesTitle: "Electrical Work Across Stellenbosch and the Farms",
    servicesIntro:
        "From a student flat in town to a working cellar on a wine farm, here is the electrical work we handle around Stellenbosch:",
    neighborhoodsTitle: "Serving Every Corner of Stellenbosch",
    neighborhoodsIntro:
        "From the town centre to the farms in the valley, we cover all of Stellenbosch. Here are some of the areas we work in often:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Solar makes a lot of sense in the Winelands, and the farms get the most out of it. A wine farm draws a great deal of power and often sits far from a strong, steady supply, so a solar system keeps the pumps, cellars and farmhouse running. We also fit ",
                    {
                        href: "/solar-installation",
                        label: "solar with battery backup",
                    },
                    " on the larger residential roofs in suburbs like Dalsig and Die Boord.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "The valley gets properly hot once summer sets in. We fit aircons for offices and businesses in Technopark, for guesthouses out on the wine estates, and for homes that need to stay cool through a Stellenbosch heatwave, choosing each unit to match the size of the room. Here is how our ",
                    {
                        href: "/ac-installation",
                        label: "air conditioning",
                    },
                    " work is done.",
                ],
            ],
        },
        {
            title: "Electrical Services",
            paragraphs: [
                [
                    "Stellenbosch keeps us busy in very different ways: rewiring a century-old home near Dorp Street one day, sorting out three-phase supply on a wine farm the next. Alongside that we handle tripping boards, surge damage, student rental compliance and ",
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
        title: "Getting to Us from Stellenbosch",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130, a short drive south of Stellenbosch:",
        items: [
            {
                title: "From the town centre:",
                desc: "Take the R44 south through the Winelands toward Somerset West. We are around half an hour away.",
            },
            {
                title: "From Technopark:",
                desc: "Join the R44 heading south and follow it straight down to Somerset West and Heldervue.",
            },
            {
                title: "From the wine farms:",
                desc: "Most of the estates feed onto the R44 or the M12, both of which bring you toward Somerset West.",
            },
        ],
    },
    legacyFaqSchema: true,
    services: [
        {
            title: "Three-Phase & Farm Electrical",
            icon: "FaWrench",
            desc: "Cellars, pumps, irrigation and outbuildings on the wine farms need three-phase work done by people who know that harvest cannot wait. We plan the job around your season.",
            link: "/electrical-services",
        },
        {
            title: "Heritage Home Rewiring",
            icon: "FaScrewdriverWrench",
            desc: "Many of the old homes around Dorp Street still run on wiring from another era. We rewire and upgrade them with care, so they are safe for a modern household without losing their character.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Load shedding surges wear out boards across town and out on the farms. We replace failing boards and fit surge protection to keep your equipment safe.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "Whether it is a family home, a student rental or a farm, you need a valid COC to sell or let. We inspect, repair, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generators for Farms & Business",
            icon: "FaCarBattery",
            desc: "Wine farms, guesthouses and Technopark offices count on us for generators and changeover switches that keep the power on through an outage.",
            link: "/generator-installation",
        },
    ],
    neighborhoods: [
        { name: "Town Centre & Dorp Street", desc: "Heritage homes, rewiring, COCs, commercial electrical" },
        { name: "Dalsig", desc: "Residential installations, solar, DB board upgrades" },
        { name: "Mostertsdrift", desc: "Home wiring, surge protection, repairs" },
        { name: "Die Boord", desc: "Residential electrical, solar and aircon installs" },
        { name: "Paradyskloof", desc: "Home installations, backup power, fault finding" },
        { name: "Welgevonden Estate", desc: "Estate-friendly electrical work, solar, generators" },
        { name: "Universiteitsoord & Student Rentals", desc: "Compliant wiring, COCs for landlords, repairs" },
        { name: "Technopark", desc: "Commercial electrical, maintenance, generators, COCs" },
        { name: "Wine Farms & Estates", desc: "Cellar electrics, three-phase, pumps, outbuildings" },
    ],
    faqs: [
        {
            q: "Do you really cover Stellenbosch?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, and Stellenbosch is a short drive up the R44. We work in Stellenbosch regularly for homes, wine farms, estates and businesses, and our team lives and works in the area. We are not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to an electrical fault in Stellenbosch?",
            a: "Stellenbosch is about half an hour from our base, so we get there often. For urgent faults, call us on 076 973 7329 and we will come out as soon as we can. When our schedule allows, we attend emergencies on the same day.",
        },
        {
            q: "We run a wine farm and need electrical work on the cellar and outbuildings. Can you help?",
            a: "Yes. We do plenty of work on the farms and estates around Stellenbosch, from cellar and pump electrics to outbuildings, cottages and three-phase supply. We understand that downtime during harvest is costly, so we plan the work around your season and your operation.",
        },
        {
            q: "My house in Dorp Street is old and the wiring worries me. What should we do?",
            a: "A lot of the older homes around Dorp Street and the historic centre still run on wiring that is decades out of date and was never built for today's load. We inspect the whole installation, tell you honestly what is safe and what is not, and sort out rewiring or upgrades in a way that respects an older property.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "This is common across Stellenbosch. The surges that hit when the power comes back on wear out older boards and their breakers. Call us and we will come out, check the board, and tell you whether a repair, an upgrade, or surge protection is the right fix.",
        },
        {
            q: "I am selling my property in Stellenbosch and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early in your sale so we have room to sort things out before your transfer date.",
        },
        {
            q: "Do you do work on student housing and rental properties in Stellenbosch?",
            a: "Yes. Stellenbosch has a huge number of student rentals around the university, and landlords need safe, compliant wiring and a valid COC. We handle fault finding, repairs, COCs and full installs for rental properties, and we are happy to work with letting agents and managers.",
        },
        {
            q: "Do you install solar in Stellenbosch?",
            a: "Yes. The Winelands get strong sun for most of the year, so solar works very well here. We install solar with battery backup for homes, guesthouses, estates and farms, which is a big help during load shedding and on properties that sit far from a reliable supply. A site visit lets us recommend the right system.",
        },
        {
            q: "Can you install air conditioning in my Stellenbosch home or business?",
            a: "Yes. We supply and install split units and inverter air conditioners for homes, offices, guesthouses and businesses across Stellenbosch, including the Technopark area. We are not tied to one brand, so we recommend the unit that suits your space and budget.",
        },
        {
            q: "What parts of Stellenbosch do you cover?",
            a: "We cover all of Stellenbosch, including the town centre and Dorp Street, Dalsig, Mostertsdrift, Brandwacht, Die Boord, Paradyskloof, Welgevonden Estate, Universiteitsoord, Cloetesville, Idas Valley, Technopark, and the surrounding wine farms and estates.",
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
            "Stellenbosch",
            "Dalsig",
            "Mostertsdrift",
            "Brandwacht",
            "Die Boord",
            "Paradyskloof",
            "Welgevonden Estate",
            "Technopark",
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
