import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "strand",
    area: "Strand",
    title: "Electrical, Solar & Aircon Services in Strand | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Strand and the Helderberg. Based minutes away in Somerset West. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your DB board keeps tripping in Greenways, you need a COC before you sell your beachfront flat, or you want solar on your home in Rusthof, you want an electrician who is already right around the corner in Strand.",
    hero: {
        src: "/Location images/Strand_Western_Cape.webp",
        alt: "Strand landscape",
    },
    photo: {
        title: "We Are the Local Electricians Who Know Strand",
        paragraphs: [
            [
                "Strand is a real mix of places. You have the busy beachfront with its rows of holiday flats, the family suburbs of Rusthof and Broadlands, the newer homes going up around Greenways, and the older parts of town where some of the wiring has not been touched in decades.",
            ],
            [
                "Living by the sea looks great, but it is hard on your electrics. The salty air eats away at plugs, outdoor fittings, and DB boards faster than it does anywhere inland. We see corroded boards and failing outdoor units in Strand all the time, so we fit parts that hold up better against the sea air.",
            ],
            [
                "On top of that, the surges that come with every load shedding cycle wear out older boards quickly. One of the most useful things we can do for a Strand home is fit ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " so a single spike does not take out your appliances.",
            ],
        ],
        src: "/Work Photos/electrical installation job somerset west.webp",
        alt: "Workers gathered beside a building during an installation",
    },
    servicesTitle: "What We Handle Around Strand",
    servicesIntro:
        "From beachfront flats to family homes inland, here is the electrical work we take care of around Strand:",
    neighborhoodsTitle: "Serving Every Corner of Strand",
    neighborhoodsIntro:
        "Sitting just next door in Somerset West means we reach every part of Strand in minutes. Here are some of the areas we work in often:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "Out near the sea, the real enemy of solar is not cloud, it is rust. Cheap mounting rails and clamps corrode within a few seasons of salt air, so we fit coastal-grade hardware that holds up on a beachfront roof. The flat roofs on so many Strand flats and holiday rentals suit a tidy panel layout, and we pair it with ",
                    {
                        href: "/solar-installation",
                        label: "battery backup",
                    },
                    " so your lights stay on through load shedding.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "Beachfront flats soak up the summer heat and hold it well into the evening. We fit split units and inverter aircons in homes, holiday lets and shopfronts along the Main Road, and we are happy to roll out matching units across a whole block for a body corporate. Take a look at how our ",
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
                    "Living by the sea is hard on your wiring. A lot of our time in Strand goes into replacing plugs, fittings and boards that the salt air has eaten away, on top of the everyday tripping circuits, rewiring and ",
                    {
                        href: "/coc",
                        label: "Certificates of Compliance (COC)",
                    },
                    " people need when they sell.",
                ],
            ],
        },
    ],
    directions: {
        title: "Getting to Us from Strand",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130, only a short drive from Strand:",
        items: [
            {
                title: "From the Strand beachfront:",
                desc: "Head up Beach Road and along Main Road toward Somerset West. We are roughly ten minutes away.",
            },
            {
                title: "From Greenways:",
                desc: "Take Broadway Boulevard toward the N2, then into Somerset West. It is a quick, easy drive.",
            },
            {
                title: "From Rusthof and Broadlands:",
                desc: "Follow Broadlands Road toward Somerset West and on to Heldervue. We are a few minutes from there.",
            },
        ],
    },
    legacyFaqSchema: true,
    services: [
        {
            title: "Installations & Wiring",
            icon: "FaWrench",
            desc: "Wiring for new builds and renovations, from holiday flats on the beachfront to homes in Greenways. We pick fittings that cope with the damp, salty air close to the sea.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Salt air and surges are a rough combination for boards near the coast. We replace corroded boards and worn breakers, then add surge protection so one spike does not cost you a fridge.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "Selling or renting out a flat in Strand means you need a valid COC. We check the wiring, fix whatever fails, and hand you the certificate.",
            link: "/coc",
        },
        {
            title: "Holiday Flat & Body Corporate Work",
            icon: "FaHandshake",
            desc: "The beachfront is full of holiday lets and sectional title blocks. We do repairs, COCs and shared electrical work for owners, building managers and body corporates.",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "When a circuit dies or a board trips and won't reset, we trace the fault and put it right. We are only minutes away, so we reach you fast.",
        },
    ],
    neighborhoods: [
        { name: "Strand Beachfront", desc: "Holiday flats, rentals, COCs, fault finding and salt-resistant repairs" },
        { name: "Greenways", desc: "Residential installations, solar, DB board upgrades" },
        { name: "Rusthof", desc: "Home wiring, repairs, COC for property sales" },
        { name: "Broadlands", desc: "DB board upgrades, surge protection, generators" },
        { name: "Onverwacht", desc: "Residential electrical, fault finding, air conditioning" },
        { name: "Van Ryneveld", desc: "Home installations, solar and backup power setups" },
        { name: "Strand North", desc: "Residential and small commercial electrical work" },
        { name: "Strand South", desc: "Beachside homes, COCs, solar and aircon installs" },
        { name: "Strand Halt & Main Road", desc: "Shopfront and commercial electrical, maintenance, COCs" },
    ],
    faqs: [
        {
            q: "Are you actually close to Strand?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, which is right next door to Strand. We are a local team that lives and works in the Helderberg, so Strand is one of the areas we get to most often. We are not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to an electrical fault in Strand?",
            a: "Because we are only a few minutes from Strand, we can usually get to you fast. For urgent faults, call us on 076 973 7329 and we will come out as soon as we can. When our schedule allows, we attend emergencies on the same day.",
        },
        {
            q: "My place is near the beach and things keep rusting and failing. Can you help?",
            a: "Yes, and this is one of the most common things we see in Strand. The salty sea air wears down electrical fittings, plugs, distribution boards and outdoor units faster than it does inland. We fit corrosion-resistant parts where it makes sense and check the spots that take the most punishment from the sea air.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "Lots of homes in Strand have this problem. The power surges that hit when the grid switches back on put real strain on older boards and wear out the breakers. Give us a call and we will come out, look at the board, and tell you whether a repair, an upgrade, or surge protection is the right fix for your home.",
        },
        {
            q: "I am selling my flat in Strand and need a COC. How long does it take?",
            a: "If the wiring is already in good shape, we can often issue the COC on the same visit. If something needs fixing first, the time depends on the work involved. Call us early in your sale so we have room to sort out any issues before your transfer date.",
        },
        {
            q: "Do you install solar in Strand?",
            a: "Yes. Strand gets strong sun through most of the year, so a well set up solar system pays you back nicely and keeps your lights on through load shedding. We install solar with battery backup for both homes and businesses in the area. A quick site visit lets us recommend the right size system for you.",
        },
        {
            q: "Can you install air conditioning in my Strand home or business?",
            a: "Yes. We supply and install split units and inverter air conditioners for homes, offices and shops across Strand. We are not tied to one brand, so we recommend the unit that actually suits your space and your budget.",
        },
        {
            q: "Do you work on holiday flats and rental units in Strand?",
            a: "Yes. The Strand beachfront has a lot of holiday flats and rentals, and we handle plenty of work in these. We do fault finding, repairs, COCs for rentals and full installs, and we are happy to work in with building managers and body corporates.",
        },
        {
            q: "What parts of Strand do you cover?",
            a: "We cover all of Strand, including the beachfront, Greenways, Rusthof, Broadlands, Onverwacht, Van Ryneveld, Strand North and Strand South, and the areas around Strand Halt, among others.",
        },
        {
            q: "How do I get a quote for electrical work in Strand?",
            a: "Call us on 076 973 7329 or send us a message. We will set up a visit to your property and give you a clear price once we have seen what the job needs.",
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
            "Strand",
            "Greenways",
            "Rusthof",
            "Broadlands",
            "Onverwacht",
            "Van Ryneveld",
            "Strand North",
            "Strand South",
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
