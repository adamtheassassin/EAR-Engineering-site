import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "paarl",
    area: "Paarl",
    title: "Electrical, Solar & Aircon Services in Paarl | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Paarl and the Boland, for homes, farms, packhouses and businesses. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your packhouse needs reliable backup power, a farm needs three-phase work on its pumps, or you need a COC before selling your home, you want an electrician who understands how Paarl really works.",
    hero: {
        src: "/Location images/paarl-touring.webp",
        alt: "Paarl landscape",
    },
    photo: {
        title: "We Are the Electricians Who Know Paarl",
        paragraphs: [
            [
                "Paarl is a working town. Around its homes and long Main Street sit fruit farms, wine cellars, packhouses and light industry, and a lot of that runs on three-phase power and heavier equipment than you find in a normal house.",
            ],
            [
                "That changes what an electrician needs to handle here. A tripping circuit in a packhouse during the picking season, or a pump that will not start on a farm, costs real money by the hour. We plan our work around keeping these operations running, not just fixing the immediate fault.",
            ],
            [
                "The older suburbs carry their own issues too, with boards that have not kept up with the modern household, and the surges from load shedding wear them out faster. Fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " is one of the most useful upgrades we do, whether it is a home or a warehouse.",
            ],
        ],
        src: "/Work Photos/electrical work.webp",
        alt: "Electrician working inside an electrical cabinet",
    },
    servicesTitle: "Electrical Work Across Paarl",
    servicesIntro:
        "From a family home to a farm pump or a packhouse line, here is the electrical work we handle around Paarl:",
    neighborhoodsTitle: "Serving Every Corner of Paarl",
    neighborhoodsIntro:
        "From the suburbs along Main Street to the farms on the edge of town, here are some of the areas we work in around Paarl:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Paarl gets long, hot, sunny days, and the big roofs on farm sheds, packhouses and warehouses are ideal for solar. A system with battery backup cuts the heavy power bills these operations carry and keeps cold storage going through load shedding. We also fit ",
                    {
                        href: "/solar-installation",
                        label: "solar systems",
                    },
                    " on homes right across the suburbs.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "Paarl summers are some of the hottest in the Cape. We fit split units and inverter aircons for homes, offices and shops, and we are comfortable with the larger setups that commercial premises need to keep staff and stock cool. Here is more on our ",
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
                    "Paarl mixes fruit farms, packhouses and light industry in with its homes. Our registered electricians handle three-phase supply, motor and pump work, and commercial installs, as well as everyday home wiring, surge damage and ",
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
        title: "Getting to Us from Paarl",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130, a straightforward drive south of Paarl:",
        items: [
            {
                title: "From Paarl Central:",
                desc: "Take the N1 toward Cape Town, then head for Stellenbosch and pick up the R44 south to Somerset West. Around thirty-five minutes.",
            },
            {
                title: "From Southern Paarl:",
                desc: "Join the R45 toward Stellenbosch, then follow the R44 down to Somerset West.",
            },
            {
                title: "From Val de Vie:",
                desc: "Head onto the R301 and R45 toward Stellenbosch, then the R44 to Somerset West.",
            },
        ],
    },
    legacyFaqSchema: true,
    related: [
        { href: "/areas/wellington", label: "Electrician in Wellington" },
        { href: "/areas/worcester", label: "Electrician in Worcester" },
    ],
    services: [
        {
            title: "Installations & Wiring",
            icon: "FaWrench",
            desc: "New builds, farm sheds, packhouses and commercial premises, wired for the heavier loads that agriculture and industry put on a supply.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Older boards are common in Paarl's established suburbs and out on the farms. We replace boards that keep tripping and add surge protection to keep equipment safe.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "You need a valid COC to sell or rent a property in Paarl. We inspect the wiring, fix whatever fails, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generator Installations",
            icon: "FaCarBattery",
            desc: "Farms, packhouses and businesses count on us for generators and changeover switches that keep cold storage and production running through an outage.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "A fault that stops a farm or a production line cannot wait. We trace the problem, fix it, and get you back up and running.",
        },
    ],
    neighborhoods: [
        { name: "Paarl Central & Main Street", desc: "Homes, shops, offices, COCs and commercial electrical" },
        { name: "Courtrai", desc: "Residential installations, solar, DB board upgrades" },
        { name: "Northern Paarl", desc: "Home wiring, repairs, COC for property sales" },
        { name: "Southern Paarl", desc: "Residential and rural electrical, backup power" },
        { name: "Klein Parys", desc: "Home installations, solar and aircon installs" },
        { name: "Denneburg", desc: "Residential electrical, surge protection, repairs" },
        { name: "Val de Vie Estate", desc: "Estate-friendly electrical work, solar, generators" },
        { name: "Boschenmeer Estate", desc: "Residential installs, solar, backup power" },
        { name: "Farms & Packhouses", desc: "Three-phase, pumps, cold storage, generators" },
    ],
    faqs: [
        {
            q: "Do you really cover Paarl?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, and we work in Paarl regularly for homes, farms, packhouses and businesses. We are a Helderberg team that knows the Boland well, not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to Paarl for a fault?",
            a: "Paarl is around thirty-five minutes from our base, so we plan visits ahead where we can. For urgent faults, call us on 076 973 7329 and we will get someone out to you as soon as we can.",
        },
        {
            q: "We run a packhouse and cannot lose power to our cold storage. Can you help?",
            a: "Yes. We do a lot of work for farms and packhouses in Paarl. We install generators and changeover switches, fit solar with battery backup, and make sure your boards and three-phase supply can carry the load, so cold storage and production keep running when the grid drops.",
        },
        {
            q: "Do you do three-phase and industrial electrical work?",
            a: "Yes. A lot of Paarl runs on three-phase, from farm pumps and motors to packhouse and factory equipment. We handle three-phase supply, motor and pump work, and commercial installs, on top of everyday home wiring.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "This is common across Paarl. The surges that hit when the power comes back on wear out older boards and their breakers. Call us and we will come out, check the board, and tell you whether a repair, an upgrade, or surge protection is the right fix.",
        },
        {
            q: "I am selling my property in Paarl and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early in your sale so we have room to sort things out before transfer.",
        },
        {
            q: "Do you install solar in Paarl?",
            a: "Yes. Paarl gets long, hot, sunny days, which makes it strong for solar. The big roofs on farm sheds and packhouses are ideal, and we also fit systems on homes across the suburbs. A solar system with battery backup cuts your bills and keeps you running through load shedding.",
        },
        {
            q: "Can you install air conditioning in my Paarl home or business?",
            a: "Yes. Paarl summers are some of the hottest in the Cape. We fit split units and inverter aircons for homes, offices and shops, and we are comfortable with larger setups for commercial premises. We recommend the unit that suits the space and the budget.",
        },
        {
            q: "What parts of Paarl do you cover?",
            a: "We cover all of Paarl, including Paarl Central and Main Street, Courtrai, Northern Paarl, Southern Paarl, Klein Parys, Denneburg, Val de Vie and Boschenmeer estates, and the surrounding farms and packhouses.",
        },
        {
            q: "How do I get a quote for electrical work in Paarl?",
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
            "Paarl",
            "Courtrai",
            "Northern Paarl",
            "Southern Paarl",
            "Klein Parys",
            "Denneburg",
            "Val de Vie",
            "Boschenmeer",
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
