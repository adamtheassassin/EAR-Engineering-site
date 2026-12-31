import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "wellington",
    area: "Wellington",
    title: "Electrician Wellington | EAR Engineering Near Me",
    description: "Need an electrician in Wellington? EAR travels from Somerset West for electrical repairs, farm wiring and solar installations. Call us any time on 076 973 7329.",
    travelFromBase: true,
    h1Prefix: "Electrician",
    intro: "If the power trips every time you open up for the day, call EAR Electrical Engineering on 076 973 7329. We travel to Wellington from our Somerset West base for urgent repairs and planned electrical work.",
    hero: {
        src: "/Work Photos/solar installation with panels.webp",
        alt: "Installer kneeling beside solar panels on a metal roof",
    },
    photo: {
        src: "/Work Photos/electrical work.webp",
        alt: "Electrician on a ladder working inside an open distribution board",
        title: "What was running when the power went off?",
        paragraphs: [
            ["You switch on the oven to start breakfast for your guests and the plugs go off in the dining room. By the time you phone us, you may have power again. We can still help you track down the fault."],
            ["Tell us what you noticed in the minutes before the trip. Perhaps the geyser had just come on, or someone had started a load of washing in the cottage."],
            ["A few rooms can share one circuit. We test the wiring and check which appliances draw power through that circuit so you know where the trouble starts."],
            ["If the same switch keeps tripping, leave it off. We can talk you through our ", { href: "/electrical-services", label: "electrical services" }, " and arrange a visit to check what you can safely use again."],
        ],
    },
    servicesTitle: "How can we help at your Wellington property?",
    servicesIntro: "You can book a repair for a single plug or ask us to plan the wiring for a whole building. If you have builders on site, let us know when the walls will be ready for plaster.",
    services: [
        {
            title: "You need more plug points in the kitchen",
            icon: "FaScrewdriverWrench",
            desc: "Show us where the fridge will stand and where you like to work on the counter. We check how much power the kitchen needs before we fit sockets or add a circuit to the distribution board.",
            link: "/db-board-upgrades-and-repairs",
            label: "See how DB board upgrades and repairs work",
        },
        {
            title: "You have a buyer for the house",
            icon: "FaShieldHalved",
            desc: "If you added a flat since your last inspection, have the old paperwork handy. We can check the changes and explain any repairs you need before we issue an electrical Certificate of Compliance (COC).",
            link: "/coc",
            label: "Plan your COC inspection",
        },
        {
            title: "Your gate stops halfway across the entrance",
            icon: "FaWrench",
            desc: "If the gate struggles on the slope or stops in the same spot each time, tell us where it sticks. We check the way the gate moves as well as the power supply to the motor.",
        },
        {
            title: "Your workshop needs power during outages",
            icon: "FaBoltLightning",
            desc: "A saw can draw extra power as it starts up. Give us the model of your biggest machine and tell us what else runs alongside it so we can size a generator for the job.",
            link: "/generator-installation",
            label: "Discuss generator installation",
        },
    ],
    neighborhoodsTitle: "Where in Wellington do you need an electrician?",
    neighborhoodsIntro: "Wellington lies north of Paarl in the Cape Winelands. In the historic town centre, we may need to get to a shared board behind a shop. On a wine farm, we may need access to several buildings on one supply.",
    neighborhoods: [
        {
            name: "Shops in the town centre",
            desc: "If you share a building with another shop, ask who holds the key to the main board. We can plan any break in power around your trading hours and tell you which neighbours may need advance notice.",
        },
        {
            name: "Homes near Wellington Museum",
            desc: "When you turn a front room into an office, it helps to mark the desk position on your floor plan. We can place the plugs within reach and fit a light that keeps glare off your screen.",
        },
        {
            name: "Wine farms along the R44",
            desc: "If a tasting room shares power with the cellar, tell us when the cellar is busiest. We can check how much power both buildings use together before you add a dishwasher or another aircon.",
        },
        {
            name: "Cottages towards Bainskloof Pass",
            desc: "Guests may arrive after dark and miss a step on the way to the door. Walk the path at dusk and tell us where the shadows fall so we can plan the outdoor lighting installation.",
        },
    ],
    panels: [
        {
            title: "Could you use more of your solar power during the day?",
            paragraphs: [
                ["A guest house may use most of its hot water before the sun reaches the roof. The laundry often gets busy later, just as the panels start to produce more power."],
                ["For a new solar installation, bring a recent bill and a rough idea of your working day. We can show you which jobs you could move to sunny hours and how much battery backup you might want for the evening."],
            ],
        },
        {
            title: "How do you keep a guest room cool upstairs?",
            paragraphs: [
                ["A room under the roof can stay warm long after sunset. Let us know which windows catch the afternoon sun and where the bed sits so we can aim the cool air away from the pillows."],
                ["We handle aircon installation and repair. If your unit starts out cold and then blows warm air, tell us roughly how long it runs before that happens."],
            ],
        },
        {
            title: "Will there be hot water for the last guest?",
            paragraphs: [
                ["Count how many people shower one after the other on a full weekend. That gives us a better idea of the hot water you need at once than a count of the bathrooms alone."],
                ["We can compare a solar geyser with a heat pump installation for your property. We look at how quickly the tank needs to heat up again and where there is space for the equipment."],
            ],
        },
        {
            title: "Which plugs should stay on overnight?",
            paragraphs: [
                ["You might want the fridge in the farm shop to stay on all night while the till only needs power during the day. Make a note of the plugs each one uses."],
                ["We can check if those plugs share a circuit with a large appliance. That helps us work out what to separate before we connect your inverter and battery backup."],
            ],
        },
    ],
    steps: [
        { title: "Call us about the job", desc: "Start with the part of the property you can no longer use. If you need an emergency electrician, call any time so we can discuss the risk and check availability for Wellington." },
        { title: "Agree on the visit", desc: "We confirm the address with you and explain the call out charge for fault finding. For a new installation, you can ask for a free estimate." },
        { title: "Go through the options", desc: "Once we have tested the circuit, we explain what went wrong. You can ask us to price any extra work separately before you decide what to go ahead with." },
        { title: "Check the work with us", desc: "We test the work we have done and show you which switches control the points we worked on. If someone else looks after the building, invite them to join us." },
    ],
    cta: {
        title: "Do you have a date for opening the new room?",
        text: "Send your plan to info@earengineering.co.za with the date you expect the painters. We can discuss where the cables need to go while the walls are still open.",
    },
    checklist: [
        { title: "Which building needs work?", desc: "If two cottages share a name, tell us how to spot the right one and where the board for that cottage sits." },
        { title: "Has anything changed outside?", desc: "Let us know if the trouble began after digging along a fence line or laying a new water pipe. Stay clear of any damaged cables." },
        { title: "What needs to stay on?", desc: "Tell us about equipment that has to run during testing so we can discuss a safe plan for any break in power." },
        { title: "Who can approve a repair?", desc: "If you manage the property for the owner, please give us a number to call if we find work outside the agreed job." },
    ],
    directions: {
        title: "Help us find the right entrance in Wellington",
        intro: "The map shows our base at 60 Abelia St, Somerset West, Cape Town, 7130. For the trip to Wellington, a pin at your vehicle entrance helps us find you even if the street address covers the whole farm.",
        items: [
            { title: "On the R44", desc: "Let us know which sign to look for if the name at the turnoff differs from the name on your booking." },
            { title: "On a shared farm road", desc: "Tell us which fork to take after the first gate and who will meet us at the building." },
            { title: "Near the pass", desc: "Send directions before the visit if your phone loses signal on the last stretch of road." },
            { title: "In town", desc: "For a shop with a loading bay at the back, give us the street name for that entrance." },
        ],
    },
    faqs: [
        { q: "Can I call about a fault in Wellington at night?", a: "Yes, we are open 24 hours. Call 076 973 7329 and tell us if you can smell burning or see sparks. Keep everyone away from the affected area." },
        { q: "Can you check the wiring before I buy a farm cottage?", a: "Yes, arrange access with the seller and let us know what you plan to change. We can check the existing supply against the appliances you want to bring." },
        { q: "What if the lights only trip after rain?", a: "Tell us which outdoor lights were on and where you noticed water collecting. Leave the affected circuit off until we can test it, even if the weather clears." },
        { q: "Can I charge an electric car in a detached garage?", a: "We can assess the supply to the garage and measure the cable route for an EV charger. Tell us how long the car usually stands there between trips." },
        { q: "Can you add panels to the roof of a shed?", a: "We can look at the roof and the route back to your inverter. If you already have panels on the house, send the inverter model so we can check what it can take." },
        { q: "Do you work in a cottage while guests are staying there?", a: "Arrange a time with your guests when we can get into the rooms. For planned work, we can discuss which parts would be easier to do between bookings." },
        { q: "Why does only one room lose power when the grid goes off?", a: "That room may be on a circuit outside your backup supply. We can check the board and explain what would be involved in adding the room." },
        { q: "Can I book work at a second property in Paarl?", a: "Yes, give us both addresses when you call. We can go through the jobs at each property and agree on a time with each person who will let us in." },
    ],
    related: [
        { href: "/gate-motors", label: "Get help with gate motors", description: "Find out what to check if your remote works only some of the time." },
        { href: "/solar-geyser", label: "Choose a solar geyser", description: "See how to plan for hot water on cloudy days." },
        { href: "/areas/paarl", label: "Electrical work in Paarl" },
        { href: "/areas/worcester", label: "Book an electrician in Worcester" },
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
                areaServed: "Wellington",
            },
            {
                "@type": "Service",
                name: "Electrical services in Wellington",
                url: "https://earengineering.co.za/areas/wellington",
                provider: { "@id": "https://earengineering.co.za/#business" },
                areaServed: "Wellington",
            },
        ],
    },
};
