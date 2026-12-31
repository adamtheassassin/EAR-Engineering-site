import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "gordons-bay",
    area: "Gordon's Bay",
    title: "Electrical, Solar & Aircon Services in Gordon's Bay | EAR Engineering",
    description:
        "EAR Engineering provides electrical, solar and air conditioning services across Gordon's Bay and the Helderberg. Based nearby in Somerset West. Call 076 973 7329.",
    h1Prefix: "Electrical, Solar and Air Conditioning Services in",
    intro: "When your DB board keeps tripping in Mountainside, you need a COC before you sell your home near the harbour, or you want solar fitted on a mountainside property, you want an electrician who already knows Gordon's Bay.",
    hero: {
        src: "/Location images/gordons bay.webp",
        alt: "Gordon's Bay landscape",
    },
    photo: {
        title: "We Are the Local Electricians Who Know Gordon's Bay",
        paragraphs: [
            [
                "Gordon's Bay packs a lot into a small town. There is the busy harbour and Bikini Beach, the homes climbing up the Mountainside with their big sea views, the newer builds at the country estate, and the older cottages around Temperance Town that have been there for generations.",
            ],
            [
                "All that sea air comes at a cost for your electrics. Salt slowly wears down plugs, outdoor fittings, and DB boards, and the homes higher up the slope catch the worst of the wind off the water. We see corroded boards and failing outdoor units here often, so we fit parts that hold up better against the coast.",
            ],
            [
                "The steep mountainside plots bring their own quirks too, with split levels and long outdoor cable runs. Add in the surges from each load shedding cycle, and fitting ",
                {
                    href: "/db-board-upgrades-and-repairs",
                    label: "surge protection at the DB board",
                },
                " becomes one of the smartest things you can do for a Gordon's Bay home.",
            ],
        ],
        src: "/Work Photos/solar installation with panels.webp",
        alt: "Worker beside solar panels on a metal roof",
    },
    servicesTitle: "The Work We Do in Gordon's Bay",
    servicesIntro:
        "Whether your place is up the slope or down by the harbour, here is the electrical work we handle around Gordon's Bay:",
    neighborhoodsTitle: "Serving Every Corner of Gordon's Bay",
    neighborhoodsIntro:
        "Being just up the road in Somerset West means we reach every part of Gordon's Bay quickly. Here are some of the areas we work in often:",
    panels: [
        {
            title: "Solar Installation",
            paragraphs: [
                [
                    "The tricky part of solar in Gordon's Bay is the roofs. So many homes sit on the steep Mountainside slopes, and angling the panels to catch the afternoon sun safely takes proper planning and the right mounting. We have done plenty of these climbs, and we pair the panels with ",
                    {
                        href: "/solar-installation",
                        label: "battery backup",
                    },
                    " so the home keeps running when the power drops.",
                ],
            ],
        },
        {
            title: "Air Conditioning",
            paragraphs: [
                [
                    "The homes that catch the afternoon sun off the bay heat up quickly once summer arrives. We fit split units in family homes, quieter units for the guesthouses near Bikini Beach, and inverter aircons for offices, each one sized to cool the room without pushing your bill up. Here is more on our ",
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
                    "Two things keep us busy in Gordon's Bay: the sea air that corrodes fittings and boards, and the steep plots that call for careful, longer cable runs. Alongside that we handle tripping boards, surge damage, full rewiring and ",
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
        title: "Getting to Us from Gordon's Bay",
        intro: "EAR Engineering is at 60 Abelia St, Somerset West, Cape Town, 7130, a short drive from Gordon's Bay:",
        items: [
            {
                title: "From the harbour:",
                desc: "Head along Beach Road and the R44 toward Strand and Somerset West. We are about fifteen minutes away.",
            },
            {
                title: "From Mountainside:",
                desc: "Drop down to the R44 and follow it through Strand toward Somerset West. It is a straightforward drive.",
            },
            {
                title: "From the country estate:",
                desc: "Take Sir Lowry's Pass Road toward Somerset West and on to Heldervue. We are a few minutes from there.",
            },
        ],
    },
    legacyFaqSchema: true,
    services: [
        {
            title: "Mountainside Installations & Wiring",
            icon: "FaWrench",
            desc: "New builds, renovations and additions, including the split-level homes on the Mountainside that need longer, carefully planned cable runs to reach every room.",
            link: "/electrical-services",
        },
        {
            title: "DB Board Upgrades & Repairs",
            icon: "FaBoltLightning",
            desc: "Between the salt air off the bay and the surges from load shedding, boards here take a beating. We swap out tired boards and add surge protection to keep your appliances safe.",
            link: "/db-board-upgrades-and-repairs",
        },
        {
            title: "COC Certificates",
            icon: "FaShieldHalved",
            desc: "A valid COC is a must before you sell or rent in Gordon's Bay. We inspect the installation, repair anything that fails the check, and issue the certificate.",
            link: "/coc",
        },
        {
            title: "Generator & Backup Power",
            icon: "FaCarBattery",
            desc: "Homes at the country estate and businesses near the harbour rely on us for generators and changeover switches that keep things running when the grid drops.",
            link: "/generator-installation",
        },
        {
            title: "Fault Finding & Emergencies",
            icon: "FaScrewdriverWrench",
            desc: "A dead circuit on a split-level mountainside home can be tricky to track down. We find the fault, fix it, and get there quickly from just up the road.",
        },
    ],
    neighborhoods: [
        { name: "Harbour & Bikini Beach", desc: "Guesthouses, holiday homes, COCs and salt-resistant repairs" },
        { name: "Harbour Island", desc: "Residential electrical, fault finding, air conditioning" },
        { name: "Gordon's Bay Country Estate", desc: "Estate-friendly electrical work, solar, generators" },
        { name: "Mountainside", desc: "Split-level homes, long cable runs, DB board upgrades" },
        { name: "Sunny Cove", desc: "Home installations, solar and backup power setups" },
        { name: "Sea View", desc: "Residential wiring, surge protection, repairs" },
        { name: "Temperance Town", desc: "Older homes, rewiring, COC for property sales" },
        { name: "Hendon Park", desc: "Residential and small commercial electrical work" },
        { name: "Town Centre", desc: "Shopfront and commercial electrical, maintenance, COCs" },
    ],
    faqs: [
        {
            q: "Are you actually close to Gordon's Bay?",
            a: "Yes. Our office is at 60 Abelia St, Somerset West, Cape Town, 7130, which is a short drive from Gordon's Bay. We are a local Helderberg team, so Gordon's Bay is one of the areas we cover all the time. We are not a national company sending someone from far away.",
        },
        {
            q: "How quickly can you get to an electrical fault in Gordon's Bay?",
            a: "We are only a few minutes up the road in Somerset West, so we can usually get to Gordon's Bay quickly. For urgent faults, call us on 076 973 7329 and we will come out as soon as we can. When our schedule allows, we attend emergencies on the same day.",
        },
        {
            q: "My home is close to the sea and the wiring keeps failing. What is going on?",
            a: "This is one of the most common problems we see in Gordon's Bay. The salty sea air slowly eats away at plugs, outdoor fittings, distribution boards and aircon units, especially the homes higher up that catch the wind off the water. We fit parts that stand up better to the sea air and check the areas that take the most strain.",
        },
        {
            q: "My house is up on the mountainside and tricky to work on. Is that a problem?",
            a: "Not at all. A lot of Gordon's Bay homes sit on steep slopes with split levels and outdoor runs that need a bit of care. We work on these properties often and know how to handle the access and the longer cable runs that come with them.",
        },
        {
            q: "My DB board keeps tripping since load shedding started. What should I do?",
            a: "Many Gordon's Bay homes have this issue. The surges that hit when the power comes back on wear out older boards and their breakers. Call us and we will come out, check the board, and tell you whether a repair, an upgrade, or surge protection is the right fix.",
        },
        {
            q: "I am selling my property in Gordon's Bay and need a COC. How long does it take?",
            a: "If the wiring is already sound, we can often issue the COC on the same visit. If repairs are needed first, the time depends on the work. Call us early in your sale so we have room to sort things out before your transfer date.",
        },
        {
            q: "Do you install solar in Gordon's Bay?",
            a: "Yes. Gordon's Bay gets plenty of sun, so a properly sized solar system cuts your bills and keeps your home running through load shedding. We install solar with battery backup for homes and businesses, and a quick site visit lets us recommend the right system for you.",
        },
        {
            q: "Can you install air conditioning in my Gordon's Bay home or business?",
            a: "Yes. We supply and install split units and inverter air conditioners for homes, guesthouses and businesses across Gordon's Bay. We are not tied to one brand, so we recommend the unit that suits your space and budget.",
        },
        {
            q: "Do you work on guesthouses and holiday homes in Gordon's Bay?",
            a: "Yes. Gordon's Bay has a lot of holiday homes and guesthouses around the harbour and Bikini Beach, and we do plenty of work in these. We handle fault finding, repairs, COCs, solar and full installs, and we are happy to work in with owners and managers.",
        },
        {
            q: "What parts of Gordon's Bay do you cover?",
            a: "We cover all of Gordon's Bay, including the harbour and Bikini Beach areas, Harbour Island, Gordon's Bay Country Estate, Mountainside, Sunny Cove, Sea View and Temperance Town, among others.",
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
            "Gordon's Bay",
            "Harbour Island",
            "Gordon's Bay Country Estate",
            "Mountainside",
            "Sunny Cove",
            "Sea View",
            "Temperance Town",
            "Bikini Beach",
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
