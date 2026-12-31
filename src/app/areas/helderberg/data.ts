import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "helderberg",
    area: "Helderberg",
    title: "Electrician Helderberg | EAR Engineering Near Me",
    description: "Call EAR Electrical Engineering on 076 973 7329 for repairs and backup power across the Helderberg. Our Somerset West team takes emergency calls 24 hours a day.",
    travelFromBase: "the Helderberg",
    h1Prefix: "Electrician",
    intro: "Has your flat lost power while the passage lights are still on? Call EAR Electrical Engineering on 076 973 7329. We’re based in Somerset West and work across the Helderberg, including Strand and Gordon’s Bay.",
    hero: {
        src: "/Location images/Helderberg_Mountain_in_Somerset_West.webp",
        alt: "View across rooftops and trees towards a mountain ridge",
    },
    photo: {
        src: "/Work Photos/electrical installation job somerset west.webp",
        alt: "Team working with cables beside a building and an open access cover",
        title: "Who do you call when the power goes off in a block of flats?",
        paragraphs: [
            ["If you can, ask a neighbour on your floor if they have power. Lights in the passage can run on a shared supply, so they tell you very little about the plugs in your flat."],
            ["If several flats are dark, let the caretaker know. They can find out how much of the block is affected and arrange access to the room with the main electrical board."],
            ["If only your flat seems to be affected, tell us which rooms still have power. We can test the supply to your flat and explain where the fault lies so you know who needs to approve the repair."],
            ["If you hear crackling at the board or smell burning, keep clear and call an ", { href: "/emergency-electrician", label: "emergency electrician" }, " straight away. You can reach us at any hour."],
        ],
    },
    servicesTitle: "What electrical work do you need in the Helderberg?",
    servicesIntro: "You may be moving into a home with an inverter for the first time or getting a flat ready for a new tenant. We can walk through the property with you and help you decide which jobs to do first.",
    services: [
        {
            title: "You want to know what runs on backup",
            icon: "FaCarBattery",
            desc: "A plug next to your desk may go off during a power cut even though the lights stay on. We can test which points have backup power and mark them so everyone at home knows where to plug in.",
            link: "/inverter-installation",
            label: "Check your inverter and battery backup options",
        },
        {
            title: "You need to move the stove",
            icon: "FaScrewdriverWrench",
            desc: "Before the cupboards go in, show us the kitchen plan and the model of the new stove. We check the cable size and work out where you can reach the switch once the counters are in place.",
        },
        {
            title: "Your aircon drips inside the flat",
            icon: "FaSnowflake",
            desc: "Tell us where the water appears and how long the unit has been running. We can check the drain and see if water has a clear path out of the room.",
            link: "/ac-repair",
            label: "Book an aircon repair",
        },
        {
            title: "The hot water runs out before breakfast",
            icon: "FaWrench",
            desc: "If you’ve added a bathroom or taken in a tenant, your family may need more hot water in the same hour. We look at your tank size and how much time it has to heat up between showers.",
            link: "/heat-pump-installation",
            label: "Find out about heat pump installation",
        },
    ],
    neighborhoodsTitle: "Where are you based in the Helderberg?",
    neighborhoodsIntro: "Our work takes us down to the False Bay coast and up to farms near the Helderberg mountains. Here are a few things worth checking before you book work at different types of properties in the area.",
    neighborhoods: [
        {
            name: "At the coast in Strand and Gordon’s Bay",
            desc: "Salt in the air can leave metal fittings on an open balcony rusty. If you spot rust around a light or a cracked plug cover, leave the fitting alone and ask us to check for damage inside.",
        },
        {
            name: "At home in Heldervue",
            desc: "If your garage sits below the house, think about where you want to turn on the stair lights. We can fit switches at both ends so you can light the steps before you start walking.",
        },
        {
            name: "On estates in Croydon and Erinvale",
            desc: "Ask the estate office for any rules about outdoor units before you book an aircon installation. We can help you pick a spot where the unit has room for air to move and for someone to service it.",
        },
        {
            name: "On farms near Sir Lowry’s Pass",
            desc: "If you’re converting an outbuilding into a cottage, let us know how you plan to cook and heat water there. We can check if the existing cable can carry that much power over the distance to the cottage.",
        },
    ],
    panels: [
        {
            title: "Which roof gets sun when you need it?",
            paragraphs: [
                ["On a sloping property, the garage roof may still be in full sun when the house falls into shade. If you’re home in the afternoon, take a photo from the garden so we can see where the shade starts."],
                ["We look at your daytime power use when we plan a ", { href: "/solar-installation", label: "solar installation" }, ". If hot water accounts for much of that use, we can also discuss how a solar geyser would fit on the roof."],
            ],
        },
        {
            title: "Where can the warm air go?",
            paragraphs: [
                ["A glassed-in balcony might look like a handy spot for an outdoor aircon unit. With the windows shut, the heat that comes out of the unit can build up around it."],
                ["Show us how you use the balcony in summer. We can check other positions and plan a route for the drain that keeps water away from the flat below."],
            ],
        },
        {
            title: "What changes if you add an EV charger?",
            paragraphs: [
                ["Start with where you park at night. In a shared garage, the closest board may supply the lights for the whole block, so we need to find out how your parking bay can connect to your own supply."],
                ["We check how much power is available while you cook supper or heat water. Then we can explain any DB board upgrades and repairs you may need before we fit the charger."],
            ],
        },
        {
            title: "How will residents get in during a power cut?",
            paragraphs: [
                ["A busy entrance can use up its backup battery quite quickly as cars come home. If the gate slows down in the evening, tell us how often it opens around that time."],
                ["We can check the batteries on your gate motors. For a complex that also needs power for shared lighting, we can discuss generator installation with the trustees."],
            ],
        },
    ],
    steps: [
        { title: "Tell us what you’ve noticed", desc: "Give us a call or send a photo taken from a safe spot. A wide view of the room helps us see where a new fitting will sit." },
        { title: "Choose a time for access", desc: "We agree on a time with you and check whether we need someone with keys to a shared area. We explain the charge for fault finding before the visit." },
        { title: "Decide what to go ahead with", desc: "We show you what we found and talk through the cost of the work. If a managing agent needs to sign off, tell us where to send the quote." },
        { title: "Try the new setup with us", desc: "After testing, we show you how the new controls work. If you rent out the property, you can use that time to make a short guide for your tenants." },
    ],
    cta: {
        title: "Would you like a quote before you move in?",
        text: "Send the floor plan to info@earengineering.co.za and mark where you want extra plugs or lights. We can discuss what to fit before the furniture arrives.",
    },
    checklist: [
        { title: "Who will meet us?", desc: "If a letting agent has the keys, check that they have the remote for the parking area as well." },
        { title: "Which supply do you use?", desc: "Mention any solar or backup system, especially if the fault only shows up when the power switches back to the grid." },
        { title: "Where can we work?", desc: "Let us know if the ceiling hatch sits inside a cupboard or if we need a ladder to reach an outside fitting." },
        { title: "When can the power go off?", desc: "If you work at home, tell us about calls you need to take so we can plan tests around them where possible." },
    ],
    directions: {
        title: "Our team is based in the Helderberg",
        intro: "You’ll find EAR Electrical Engineering at 60 Abelia St, Somerset West, Cape Town, 7130. The map shows our base. When you book, give us the address where you need the work done.",
        items: [
            { title: "Near the N2", desc: "Send a pin on the access road if your building faces the highway and the entrance is behind it." },
            { title: "In a beachfront block", desc: "Include the block name and flat number so the caretaker can direct us to the right lift." },
            { title: "Inside an estate", desc: "Check which gate contractors use and how to arrange entry for the day of the visit." },
            { title: "On a smallholding", desc: "Tell us which gate leads to the house if the main sign takes visitors to the farm shop." },
        ],
    },
    faqs: [
        { q: "Do you cover the whole Helderberg from Somerset West?", a: "Yes, we visit homes and businesses across the region. If you live on a farm outside town, send your location when you call so we can agree on the route." },
        { q: "Can you check a holiday flat while I’m away?", a: "Yes, you can arrange for someone to let us in. Tell us when you’ll be available by phone to discuss the repair while we’re at the flat." },
        { q: "Can I book a COC inspection before I put my home on the market?", a: "Yes, you can book early to leave time for repairs. We issue the electrical Certificate of Compliance once the installation passes the checks." },
        { q: "Why do my lights flicker when the lift starts?", a: "We need to test the supply to find the cause. Ask the caretaker if other residents have reported the same thing so we know how many flats may be affected." },
        { q: "Can you fit lights along a shared walkway?", a: "Yes, we can plan a lighting installation with the body corporate. Point out any bedroom windows facing the path so we can aim the light down at the paving." },
        { q: "Can I add a battery to the inverter I already have?", a: "That depends on the model and the batteries it supports. Send us a photo of the label if it’s visible without opening the unit." },
        { q: "What if my outside plug got wet?", a: "Keep away from the plug and leave it unused until it has been checked. If water is getting into the fitting, call us for help straight away." },
        { q: "Can you work on a shop before it opens?", a: "Let us know your opening time and any limits on access to the building. We’ll check availability and discuss which parts of the job need the power off." },
    ],
    related: [
        { href: "/areas/somerset-west", label: "Electrical work in Somerset West" },
        { href: "/areas/strand", label: "Find an electrician in Strand" },
        { href: "/areas/gordons-bay", label: "Electrical services in Gordon’s Bay" },
        { href: "/ac-installation", label: "Plan an aircon installation" },
    ],
    schema: {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["LocalBusiness", "Electrician"],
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
                areaServed: "Helderberg",
            },
            {
                "@type": "Service",
                name: "Electrical services in the Helderberg",
                url: "https://earengineering.co.za/areas/helderberg",
                provider: { "@id": "https://earengineering.co.za/#business" },
                areaServed: "Helderberg",
            },
        ],
    },
};
