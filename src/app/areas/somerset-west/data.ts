import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "somerset-west",
    area: "Somerset West",
    title: "Electrical, Solar & Aircon Services in Somerset West | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Somerset West and the Helderberg. Based in Heldervue. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "Whether your DB board is tripping in Parel Vallei, you need a COC before a property transfer in Erinvale, or you are looking to install solar on your home in Heldervue, you need an electrician who actually knows Somerset West.",
    hero: {
        src: "/Location images/Helderberg_Mountain_in_Somerset_West.webp",
        alt: "Somerset West landscape",
    },
    photo: {
        title: "Local Electricians Who Know Somerset West",
        paragraphs: [
            [
                "Somerset West is not one neighbourhood. It covers more than 65 suburbs, from the upmarket security estates of Sitari Country Estate and Croydon Vineyard to the established family suburbs of Heritage Park and Somerset Ridge, the bustling retail precinct around Somerset Mall, and the wine estate properties stretching toward Vergelegen and Lourensford.",
            ],
            [
                "Older suburbs like Heldervue and Firgrove often have electrical installations that have not been updated in decades. Many homes in these areas are still running on DB boards that were installed when the household had a fraction of today's electrical load.",
            ],
            [
                "The Somerset West City Improvement District has flagged power surge damage as one of the most common electrical complaints in the area, particularly in homes that do not have ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection fitted at the DB board",
                },
                ". It is one of the most practical upgrades we recommend for any Somerset West home.",
            ],
        ],
        src: "/Work Photos/somerset_van.png",
        alt: "EAR Engineering van parked on a residential street",
    },
    servicesTitle: "Electrical Services We Offer in Somerset West",
    servicesIntro:
        "We cover the full range of electrical work for residential and commercial clients across Somerset West:",
    neighborhoodsTitle: "Serving Every Corner of Somerset West",
    neighborhoodsIntro:
        "Our Heldervue base puts us within easy reach of every part of Somerset West. Here are some of the areas we work in regularly:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Somerset West sits in one of the best locations in the country for solar power. The Helderberg's sunshine hours are consistently high, which means a well-designed solar system produces energy reliably and delivers strong returns. We install ",
                    {
                        href: "/solar-installation",
                        label: "solar systems with battery backup",
                    },
                    " to help you reduce bills and protect against load shedding.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "Somerset West summers are warm and increasingly hot. Whether you need a split unit installed in a Parel Vallei home, an inverter air conditioner for an office in Waterstone Village, or a full setup for a guesthouse, our ",
                    {
                        href: "/ac-installation",
                        label: "air conditioning",
                    },
                    " team supplies, installs and maintains systems that suit your budget.",
                ],
            ],
        },
        {
            title: "Electrical Services",
            paragraphs: [
                [
                    "From modern estates in Sitari to decades-old properties in Heldervue, our registered electricians cover all of Somerset West. We handle everything from tripping DB boards and power surges to wiring new builds and issuing ",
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
        title: "Getting to Us from Somerset West",
        intro: "EAR Engineering is located at 60 Abelia St, Somerset West, Cape Town, 7130. We are easy to reach from all parts of Somerset West:",
        items: [
            {
                title: "From Somerset Mall:",
                desc: "Head along Main Road toward Strand, turn into Heldervue. We are a short drive from the mall.",
            },
            {
                title: "From Parel Vallei:",
                desc: "Take Victoria Road toward Heldervue. We are approximately five minutes away.",
            },
            {
                title: "From Sitari Country Estate:",
                desc: "Take Lourens River Road toward Somerset West central. Heldervue is a straightforward drive from the R44.",
            },
        ],
    },
    legacyFaqSchema: true,
    services: [
        {
            title: "Installations & Wiring",
            icon: "FaWrench",
            desc: "New builds, renovations and additions across Somerset West, from townhouses in Paardevlei to commercial fit-outs in the Techno Park.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Outdated boards are a common issue in Somerset West's older suburbs. If your board keeps tripping, we assess and fix it properly.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "A valid COC is a legal requirement if you are selling or renting a property in Somerset West. We inspect, repair, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generator Installations",
            icon: "FaCarBattery",
            desc: "For homes in Heritage Park and businesses near Waterstone Village, we install generators and changeover systems for reliable backup power.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "We offer fault finding and emergency response across Somerset West, with fast turnaround times because we are already based in the area.",
        },
    ],
    neighborhoods: [
        { name: "Heldervue (Our Base)", desc: "Residential electrical, DB boards, solar, COCs" },
        { name: "Parel Vallei", desc: "Residential installations, fault finding, COC for property sales" },
        { name: "Heritage Park", desc: "DB board upgrades, surge protection, generators" },
        { name: "Sitari Country Estate", desc: "Estate-compliant electrical work, solar, air conditioning" },
        { name: "Erinvale Golf Estate", desc: "High-end residential electrical, solar systems" },
        { name: "Paardevlei", desc: "Residential and commercial electrical work" },
        { name: "Schonenberg", desc: "Residential installations, generator and solar setups" },
        { name: "Techno Park & Audas", desc: "Commercial electrical, maintenance, COC certificates" },
        { name: "Firgrove", desc: "Residential and rural electrical work" },
    ],
    faqs: [
        {
            q: "Are you actually based in Somerset West?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130. We are not a national company dispatching contractors from elsewhere. Our team lives and works in the Helderberg and Somerset West is our primary area.",
        },
        {
            q: "How quickly can you respond to an electrical fault in Somerset West?",
            a: "Because we are based in Heldervue, we can reach most parts of Somerset West quickly. For urgent faults, call us directly on 076 973 7329 and we will get to you as fast as we can. We offer same-day attendance for emergencies when our schedule allows.",
        },
        {
            q: "Do you work in the secure estates around Somerset West?",
            a: "Yes. We work regularly in estates including Sitari Country Estate, Erinvale Golf Estate, Croydon Vineyard, Paardevlei and others across Somerset West. We are familiar with the access and compliance requirements that most estates have for contractors.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "This is a very common problem in Somerset West. Repeated load shedding cycles and the power surges that happen when the grid is restored put strain on older DB boards and can cause breakers to fail. Call us and we will come out, assess the board, and tell you whether a repair, upgrade or surge protection installation is the right solution.",
        },
        {
            q: "I am selling my property in Somerset West and need a COC. How long does it take?",
            a: "For straightforward properties where the installation is already compliant, we can often issue the COC on the same visit. If repairs are needed first, the timeline depends on what is required. Call us early in your sale process so we have enough time to work around any transfer deadline.",
        },
        {
            q: "Do you install solar systems in Somerset West?",
            a: "Yes. Somerset West is an excellent area for solar given the sunshine hours in the Helderberg. We install hybrid solar systems with battery backup for homes and businesses across the area. A site visit gives us the information needed to recommend the right system for your property.",
        },
        {
            q: "Can you install air conditioning in my Somerset West home or office?",
            a: "Yes. We install split unit and inverter air conditioners for residential and commercial clients across Somerset West. We are brand-neutral and recommend the right unit for your space and budget.",
        },
        {
            q: "Do you work on commercial properties in Somerset West?",
            a: "Yes. We handle electrical work for commercial and retail properties across Somerset West, including around the Somerset Mall precinct, Waterstone Village, Techno Park and the Main Road commercial strip. We also have a long track record of working with property management companies in the area.",
        },
        {
            q: "What suburbs of Somerset West do you cover?",
            a: "We cover all of Somerset West, including Heldervue, Parel Vallei, Heritage Park, Sitari Country Estate, Erinvale, Paardevlei, Somerset Ridge, Schonenberg, Croydon, Firgrove, Sir Lowry's Pass Village and Somerset West Central, among others.",
        },
        {
            q: "How do I get a quote for electrical work in Somerset West?",
            a: "Call us on 076 973 7329 or send us a message. We will arrange a visit to your property and give you a clear quote once we have seen what the job involves.",
        },
    ],
    related: [
        { href: "/areas/helderberg", label: "Electrical services across the Helderberg" },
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
            "Somerset West",
            "Heldervue",
            "Parel Vallei",
            "Heritage Park",
            "Sitari Country Estate",
            "Erinvale",
            "Paardevlei",
            "Somerset Ridge",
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
