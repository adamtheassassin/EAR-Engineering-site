import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "durbanville",
    area: "Durbanville",
    title: "Electrical, Solar & Aircon Services in Durbanville | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Durbanville and the northern suburbs, for homes, estates and businesses. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your DB board keeps tripping in Sonstraal, you need a COC before you sell in Vierlanden, or you want solar on your family home, you want a registered electrician who covers Durbanville and the northern suburbs.",
    hero: {
        src: "/Location images/Durbanville.webp",
        alt: "Durbanville landscape",
    },
    photo: {
        title: "Electricians Who Cover Durbanville",
        paragraphs: [
            [
                "Durbanville is one of the most established corners of the northern suburbs. It runs from older family homes in Sonstraal and Eversdal to the newer lifestyle estates going up around Vierlanden, a busy town centre, and the wine farms tucked into the Tygerberg hills.",
            ],
            [
                "The older suburbs are where we spend a lot of our time. Homes that were wired decades ago are now running pools, ovens, geysers and aircons all at once, and the original board was never meant to carry that. When it starts tripping, that is usually the sign it needs attention.",
            ],
            [
                "On top of that, the surges that come with every load shedding cycle wear out boards across the area. Fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " is one of the most practical upgrades we recommend for any Durbanville home.",
            ],
        ],
        src: "/Work Photos/db_board_hero.png",
        alt: "Open electrical distribution board with circuit breakers",
    },
    servicesTitle: "Electrical Work Across Durbanville",
    servicesIntro:
        "From an established family home to a new estate build or a shopfront in town, here is the electrical work we handle around Durbanville:",
    neighborhoodsTitle: "Serving Every Corner of Durbanville",
    neighborhoodsIntro:
        "From the older suburbs to the new estates and the wine farms on the hills, here are some of the areas we work in around Durbanville:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "The family homes and newer estates in Durbanville tend to have generous roofs, which makes them well suited to solar. A system with battery backup keeps your home running through load shedding and brings down a bill that climbs every year. We size and fit ",
                    {
                        href: "/solar-installation",
                        label: "solar systems",
                    },
                    " for homes and businesses across the northern suburbs.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "The northern suburbs get hot, dry summers, well away from the sea breeze that cools the coast. We fit split units and inverter aircons for homes, offices and shops around Durbanville, each one sized to cool the space without running your bill up. Here is more on our ",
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
                    "Durbanville runs from established family suburbs to new lifestyle estates, a busy commercial centre, and the wine farms up in the Tygerberg hills. Our registered electricians handle home rewiring, estate installs, commercial work, surge damage and ",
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
        title: "Getting to Us from Durbanville",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130. From Durbanville it is a clear run down the highways:",
        items: [
            {
                title: "From Durbanville Central:",
                desc: "Take the R300 south, join the N2 toward the Helderberg, and follow it to Somerset West. Around forty minutes.",
            },
            {
                title: "From Eversdal and Kenridge:",
                desc: "Pick up the N1, link onto the R300, then the N2 down toward Somerset West.",
            },
            {
                title: "From the estates:",
                desc: "Most feed onto the R300, which connects straight to the N2 and on to the Helderberg.",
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
            title: "Installations & Wiring",
            icon: "FaWrench",
            desc: "New builds, renovations and additions, from estate homes in Vierlanden to commercial premises around the Durbanville town centre.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Older homes here often outgrow the board they were built with. We upgrade boards that keep tripping and add surge protection to keep your appliances safe.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "You need a valid COC to sell or rent a property in Durbanville. We inspect the wiring, fix whatever fails, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generator Installations",
            icon: "FaCarBattery",
            desc: "For family homes and businesses around Durbanville, we install generators and changeover switches so you keep your power through an outage.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "When a circuit dies or a board will not reset, we trace the fault and put it right, so your home is back to normal as quickly as possible.",
        },
    ],
    neighborhoods: [
        { name: "Durbanville Central", desc: "Homes, shops, offices, COCs and commercial electrical" },
        { name: "Sonstraal & Sonstraal Heights", desc: "Residential installations, solar, DB board upgrades" },
        { name: "Vierlanden", desc: "Estate homes, new builds, solar and backup power" },
        { name: "Eversdal", desc: "Home wiring, repairs, COC for property sales" },
        { name: "Kenridge", desc: "Residential electrical, surge protection, generators" },
        { name: "Pinehurst", desc: "Home installations, solar and aircon installs" },
        { name: "Aurora", desc: "Residential wiring, fault finding, repairs" },
        { name: "Graanendal & Clara Anna Fontein", desc: "Estate-friendly electrical work, solar, generators" },
        { name: "Durbanville Hills Wine Farms", desc: "Cellar electrics, three-phase, pumps, outbuildings" },
    ],
    faqs: [
        {
            q: "Do you really cover Durbanville?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, and we regularly take on work in Durbanville and the northern suburbs for homes, estates and businesses. We are a registered Cape Town team, not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to Durbanville for a fault?",
            a: "Durbanville is around forty minutes from our base, so we book visits in advance where we can. For urgent faults, call us on 076 973 7329 and we will arrange to get someone out to you as soon as possible.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "This is very common in Durbanville. The surges that hit when the power comes back on wear out older boards and their breakers. Call us and we will come out, check the board, and tell you whether a repair, an upgrade, or surge protection is the right fix.",
        },
        {
            q: "I am selling my home in Durbanville and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early in your sale so we have room to sort things out before transfer.",
        },
        {
            q: "Do you work in the lifestyle estates around Durbanville?",
            a: "Yes. We work in estates including Graanendal, Clara Anna Fontein and the developments around Sonstraal and Vierlanden. We are used to the access and compliance requirements that most estates set for contractors.",
        },
        {
            q: "Do you install solar in Durbanville?",
            a: "Yes. The family homes and newer estates in Durbanville tend to have generous roofs, which suits solar well. A system with battery backup keeps your home running through load shedding and brings down a bill that climbs every year. A site visit lets us recommend the right size system.",
        },
        {
            q: "Can you install air conditioning in my Durbanville home or business?",
            a: "Yes. The northern suburbs get hot, dry summers well away from the sea breeze. We fit split units and inverter aircons for homes, offices and shops, sized to cool the space without pushing your bill up. We recommend the unit that suits you.",
        },
        {
            q: "Do you do commercial electrical work in Durbanville?",
            a: "Yes. We handle electrical work for offices, shops and commercial premises around the Durbanville town centre and the surrounding business areas, including maintenance, generators and COCs.",
        },
        {
            q: "What parts of Durbanville do you cover?",
            a: "We cover all of Durbanville, including Durbanville Central, Sonstraal and Sonstraal Heights, Vierlanden, Eversdal, Kenridge, Pinehurst, Aurora, the lifestyle estates, and the wine farms up in the Tygerberg hills.",
        },
        {
            q: "How do I get a quote for electrical work in Durbanville?",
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
            "Durbanville",
            "Sonstraal",
            "Vierlanden",
            "Eversdal",
            "Kenridge",
            "Pinehurst",
            "Aurora",
            "Graanendal",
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
