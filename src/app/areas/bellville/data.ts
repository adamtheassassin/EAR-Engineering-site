import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "bellville",
    area: "Bellville",
    title: "Electrician Bellville | Electrical, Solar & Aircon Services | EAR Engineering Near Me",
    description:
        "Looking for an electrician in Bellville? EAR Electrical Engineering travels from Somerset West for electrical repairs, solar, aircon and backup power. Call us.",
    h1Prefix: "Electrician",
    intro: "If your home in Bellville has a power fault or your office needs new wiring, give us a call. EAR Electrical Engineering travels to Bellville from our Somerset West base, and we can help with solar power and air conditioning as well.",
    hero: { src: "/Work Photos/somerset_van.png", alt: "EAR Engineering service van parked outdoors" },
    photo: {
        src: "/Work Photos/solar installation with panels.webp",
        alt: "Worker beside solar panels on a metal roof",
        title: "We come to your property in Bellville",
        paragraphs: [
            [
                "Bellville is a busy hub in Cape Town's northern suburbs. The homes around Tygervalley sit close to the Tyger Valley shopping centre, while the CBD along Voortrekker Road has shops and offices with quite different power needs.",
            ],
            [
                "A problem with the power at home can put supper and homework on hold. At a business, even a fault in one part of the building can leave staff without the equipment they need to work.",
            ],
            [
                "Our team has been in business since 1994. We work from Somerset West and travel to Bellville for jobs, so you can arrange for us to look at the wiring or power equipment at your own address.",
            ],
            [
                "If you are unsure which service you need, tell us about the problem first. A visit can help us work out what needs attention before you spend money on new equipment.",
            ],
        ],
    },
    servicesTitle: "How we can help with your electrical work in Bellville",
    servicesIntro:
        "You might need a repair to get your day back on track, or you may have a bigger job in mind. Here are some of the things we can help you plan.",
    services: [
        {
            title: "Wiring and electrical installations",
            icon: "FaWrench",
            desc: "If you are changing the layout of a house or office, think about where the appliances and desks will go before work begins. We can help with new circuits and changes to existing wiring, so you have suitable power points when the rooms are ready.",
            link: "/electrical-services",
            label: "Electrical installation work",
        },
        {
            title: "DB board upgrades and repairs",
            icon: "FaBoltLightning",
            desc: "A distribution board, or DB board, splits the power around your building. If it trips often or you want to add equipment that uses a lot of power, we can look at the board and assess what needs to change.",
            link: "/db-board-upgrades-and-repairs",
            label: "Help with your DB board",
        },
        {
            title: "Certificates of Compliance",
            icon: "FaShieldHalved",
            desc: "If you are selling a house or flat in Bellville, allow time for an electrical inspection before transfer. We can check the installation and explain any repairs needed before a Certificate of Compliance can be issued.",
            link: "/coc",
            label: "Arrange a COC inspection",
        },
        {
            title: "Urgent faults",
            icon: "FaScrewdriverWrench",
            desc: "A burning smell near a plug or a supply that keeps cutting out deserves prompt attention. Keep away from damaged fittings and call us on 076 973 7329. Our technicians are on standby for emergency calls.",
            link: "/emergency-electrician",
            label: "Get emergency electrical help",
        },
    ],
    neighborhoodsTitle: "Different parts of Bellville have different electrical needs",
    neighborhoodsIntro:
        "Tell us which part of Bellville your property is in when you book. We can talk through what you need for the building itself before arranging the visit.",
    neighborhoods: [
        {
            name: "Tygervalley",
            desc: "A shop near the Tyger Valley shopping centre may need power for its lights throughout the day, while a nearby family home may need extra sockets or help with a new aircon. Tell us which rooms or equipment you want us to look at.",
        },
        {
            name: "Bellville CBD",
            desc: "The offices and shops along Voortrekker Road can have several people using electrical equipment at once. If you are moving into a commercial space, discuss the existing supply with us before you fill it with desks or shop fittings.",
        },
        {
            name: "Stikland",
            desc: "Workshops and industrial buildings may have machinery with a much larger power demand than a house. Tell us what equipment you run and when you can make time for electrical work without interrupting your business.",
        },
        {
            name: "Bellville South",
            desc: "There are homes and industrial properties in this part of Bellville. If you want to add a new circuit at a workshop or look at a fault at home, we can discuss the work at your specific address.",
        },
        {
            name: "Around the University of the Western Cape",
            desc: "If you manage a rental home near the university, you may want to arrange electrical repairs before new tenants move in. Let us know if you need to coordinate access with someone who already lives there.",
        },
        {
            name: "Near the N1 and Durban Road",
            desc: "The N1 and Durban Road connect Bellville with nearby parts of the northern suburbs. If your business sits in a complex along these roads, send us the unit number and access details so we can find the right entrance.",
        },
    ],
    panels: [
        {
            title: "Solar power for your home or business",
            paragraphs: [
                [
                    "If you have a sunny roof in Bellville, solar panels could help you buy less power from the grid. The amount of power you can make depends on the roof space and how much sun reaches it.",
                ],
                [
                    "We can look at the building and talk about how much electricity you use during the day. Find out about our ",
                    { href: "/solar-installation", label: "solar installation service" },
                    " if you want to make some of your own power.",
                ],
            ],
        },
        {
            title: "Air conditioning during the warmer months",
            paragraphs: [
                [
                    "A sunny bedroom or an office with several computers can become uncomfortable on a hot day. We install aircons and can advise you on the size of unit for the room you want to cool.",
                ],
                [
                    "If you already have an aircon that leaks or no longer cools the room properly, ask us about repair work before you decide to replace it.",
                ],
            ],
        },
        {
            title: "Hot water at your property",
            paragraphs: [
                [
                    "A solar geyser uses warmth from the sun to heat water, while a heat pump uses power to move heat from the air into the water. Both are options to discuss if your electric geyser uses a large part of your power bill.",
                ],
                [
                    "Let us know how many people use hot water at your property and how much space you have for equipment. We offer solar geyser and heat pump installation and can discuss which system suits the building.",
                ],
            ],
        },
        {
            title: "Backup power during an outage",
            paragraphs: [
                [
                    "An inverter with battery backup can keep selected appliances running when the grid goes down. A generator may also suit a property where you need power for longer periods or for different equipment.",
                ],
                [
                    "We do generator installations and can discuss an ",
                    { href: "/inverter-installation", label: "inverter and battery setup" },
                    " with you. Start by deciding which appliances you need to keep on when the power goes out.",
                ],
            ],
        },
    ],
    steps: [
        {
            title: "Tell us where you need help",
            desc: "Call or send a WhatsApp with your Bellville address and a short explanation of the job. If your tenant or building manager will meet us, let us know who to contact about getting inside.",
        },
        {
            title: "We arrange to see the property",
            desc: "We can discuss what we need to look at during a visit. An existing drawing or a record of previous electrical work may be useful if you already have one, especially at a commercial building.",
        },
        {
            title: "Talk through the work",
            desc: "Once we know what the job involves, we can discuss the work and its cost with you. Ask about any interruption to your electricity supply if you need to arrange another place for your staff or family during the job.",
        },
        {
            title: "Plan the next visit if needed",
            desc: "Some jobs may need parts or further work before they can be finished. We can discuss what comes next, so you know what to arrange at your property before the work goes ahead.",
        },
    ],
    cta: {
        title: "Let us look at your electrical job in Bellville",
        text: "Call 076 973 7329 or request an estimate. Tell us what you need at your property and we can discuss a visit from our Somerset West base.",
    },
    checklist: [
        {
            title: "Which part of the building needs work?",
            desc: "Tell us if the fault affects an entire floor or a single room. If you have already noticed which appliances stop working, share that information without trying to recreate the fault.",
        },
        {
            title: "Who can let us in?",
            desc: "If your property has a gate or reception desk, tell us how to arrange access. For a rented property, make sure the person who will be there knows about the visit.",
        },
        {
            title: "What equipment do you need to keep running?",
            desc: "If you are planning backup power, make a list of the equipment you rely on during an outage. A list of items you can leave off will help us discuss a system that suits your needs.",
        },
        {
            title: "Are other repairs planned?",
            desc: "If you are about to renovate or replace your roof, tell us before we discuss an installation. It may be easier to plan wiring and solar equipment around the other work.",
        },
    ],
    directions: {
        title: "Our electricians travel from Somerset West to Bellville",
        intro: "Our office is at 60 Abelia St, Somerset West, Cape Town, 7130. We have a single base there and travel to Bellville for electrical work. You can use the map to find our office if you need to visit us.",
        items: [
            {
                title: "From the Bellville CBD:",
                desc: "Voortrekker Road connects with roads leading toward the R300 and N2, which runs toward Somerset West.",
            },
            {
                title: "From Tygervalley:",
                desc: "Durban Road provides access to the N1, with the R300 linking south toward the N2.",
            },
        ],
    },
    related: [
        { href: "/areas/kraaifontein", label: "Electrician in Kraaifontein" },
        {
            href: "/areas/brackenfell",
            label: "Electrician in Brackenfell",
        },
        {
            href: "/areas/durbanville",
            label: "Work in nearby Durbanville",
            description: "Durbanville lies north of Bellville. Read about our electrical and solar work there.",
        },
        {
            href: "/areas/cape-town",
            label: "Our wider Cape Town service area",
            description:
                "Bellville sits near Parow, Brackenfell and Kuils River. If you have a property outside Bellville, ask us about your address.",
        },
    ],
    faqs: [
        {
            q: "Do you have an office in Bellville?",
            a: "Our office is in Somerset West, and we travel to Bellville for jobs. Give us the address where you need the work done and we can arrange the visit with you.",
        },
        {
            q: "Can you help if my Bellville home loses power at night?",
            a: "Yes, we offer emergency electrical help 24 hours a day. Call us and explain what has happened. We can discuss the situation and arrange help.",
        },
        {
            q: "Do you work on offices near Tyger Valley?",
            a: "Yes, we offer commercial electrical services. Tell us what needs attention and when we can access your office so we can plan the work around your business.",
        },
        {
            q: "Can you check a DB board in an older Bellville home?",
            a: "Yes. We can inspect the board and look for faults or parts that need replacement. Tell us if you have recently added new appliances or noticed the board tripping.",
        },
        {
            q: "Can you repair an aircon installed by another company?",
            a: "We work on air conditioners from most major brands, even if another company installed them. Tell us what the unit does when you try to use it.",
        },
        {
            q: "Do you install backup power in Stikland?",
            a: "We offer inverter, battery and generator installations. Let us know what equipment you want to power at your Stikland property so we can discuss a suitable setup.",
        },
        {
            q: "Can I arrange a COC before selling a flat in Bellville?",
            a: "Yes. We can inspect the electrical installation and discuss any work needed before the certificate can be issued. Book early if you have a transfer date in mind.",
        },
        {
            q: "How much will my electrical job cost?",
            a: "The cost depends on the work needed at your building. Contact us with the details so we can discuss the job and what would be involved in pricing it.",
        },
    ],
    schema: {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ElectricalContractor",
                "@id": "https://earengineering.co.za/#business",
                name: "EAR Electrical Engineering",
                url: "https://earengineering.co.za",
                telephone: "076 973 7329",
                email: "info@earengineering.co.za",
                foundingDate: "1994",
                openingHours: "Mo-Su 00:00-23:59",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "60 Abelia St, Somerset West",
                    addressLocality: "Cape Town",
                    addressRegion: "Western Cape",
                    postalCode: "7130",
                    addressCountry: "ZA",
                },
                areaServed: "Bellville",
            },
            {
                "@type": "Service",
                name: "Electrical services in Bellville",
                url: "https://earengineering.co.za/areas/bellville",
                provider: { "@id": "https://earengineering.co.za/#business" },
                areaServed: "Bellville",
            },
        ],
    },
};
