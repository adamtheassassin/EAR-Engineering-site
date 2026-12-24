import type { AreaPageData } from "@/lib/area-page";

export const areaData: AreaPageData = {
    slug: "brackenfell",
    area: "Brackenfell",
    title: "Electrician Brackenfell | Electrical, Solar & Aircon Services | EAR Engineering Near Me",
    description: "Need an electrician in Brackenfell? We travel from Somerset West for electrical repairs and new installations at homes and businesses. Call 076 973 7329.",
    h1Prefix: "Electrician",
    intro: "If your kitchen plugs have gone off or you need power in a new workshop, give EAR Electrical Engineering a call. We travel to Brackenfell from our Somerset West base. You can reach us 24 hours a day.",
    hero: {
        src: "/Work Photos/somerset_van.png",
        alt: "White van parked on a residential street with mountains in the background",
    },
    photo: {
        src: "/Work Photos/electrical work.webp",
        alt: "Electrician on a step ladder working at an open distribution board",
        title: "What has changed at your Brackenfell property?",
        paragraphs: [
            ["Does the power trip on wash day? Tell us if it started when you moved the tumble dryer next to the washing machine."],
            ["We can test the circuit they share to see if a repair will do or one appliance needs its own circuit."],
            ["If you plan to redo the kitchen, a sketch can help us spot sockets that will end up behind cupboards."],
            ["We also work in the Brackenfell industrial area, where we can plan repairs around your workshop hours."],
        ],
    },
    servicesTitle: "How can our electricians help in Brackenfell?",
    servicesIntro: "If you are unsure which service to choose, tell us what you want to use and where you need it.",
    services: [
        {
            title: "You need another plug point",
            desc: "If an extension lead crosses the floor to your desk, show us where you sit and what you plug in. We can check the circuit and fit a socket within reach.",
            icon: "FaWrench",
            link: "/electrical-services",
            label: "See our electrical services",
        },
        {
            title: "The same switch keeps tripping",
            desc: "The switches on your distribution board protect the wiring in your home. We test the affected circuit to see what is causing the trip before we suggest any changes to the board.",
            icon: "FaBoltLightning",
            link: "/db-board-upgrades-and-repairs",
            label: "Read about DB board upgrades and repairs",
        },
        {
            title: "You are selling your home",
            desc: "Book an inspection while you still have access to the garage and any outside rooms. We can explain what needs attention before we issue an electrical Certificate of Compliance (COC).",
            icon: "FaShieldHalved",
            link: "/coc",
            label: "Arrange a COC inspection",
        },
        {
            title: "You smell burning at a socket",
            desc: "Keep away from the socket and call us on 076 973 7329. Tell us if anyone has seen sparks or if the power has gone off in that part of the building.",
            icon: "FaScrewdriverWrench",
            link: "/emergency-electrician",
            label: "Get help from an emergency electrician",
        },
        {
            title: "Your driveway gate gets stuck",
            desc: "If the gate stops partway along the track, let us know if it always stops in the same place. We can check how the gate moves and test the supply to the motor.",
            icon: "FaCarBattery",
            link: "/gate-motors",
            label: "Get help with gate motor installation or repairs",
        },
        {
            title: "You want backup power at work",
            desc: "Tell us which machines you need during a power cut. We check how much power they draw as they start up and discuss where a generator could run safely outdoors.",
            icon: "FaHandshake",
            link: "/generator-installation",
            label: "Plan a generator installation",
        },
    ],
    neighborhoodsTitle: "Where in Brackenfell do you need us?",
    neighborhoodsIntro: "We visit family homes and townhouse complexes across this part of Cape Town’s northern suburbs. For shops and light industrial units, it helps to know where we can reach the electrical board.",
    neighborhoods: [
        {
            name: "Protea Heights",
            desc: "Turning a garage into a flat? We can check the supply before you buy a stove for the new kitchen.",
        },
        {
            name: "Northpine",
            desc: "If you rent out a home, ask your tenant when the lights go out. A pattern can help us trace the fault.",
        },
        {
            name: "Ruwari",
            desc: "If the garden lights trip after rain, tell us where water collects. We can check the connections for damp.",
        },
        {
            name: "Vredekloof",
            desc: "Are the lights out in your townhouse or along a shared path? The complex manager may need to open a separate board for the outside lights.",
        },
        {
            name: "Brackenfell Centre and Fairbridge Mall",
            desc: "For a shop near either centre, send the shop name and delivery entrance. We can plan tests around your trading hours.",
        },
        {
            name: "Brackenfell industrial area",
            desc: "Moving a machine into a new unit? A photo of its rating plate tells us what supply it needs.",
        },
    ],
    panels: [
        {
            title: "Would solar panels suit your roof?",
            paragraphs: [
                ["A good place to start is your electricity bill. Tell us how much of the day someone is home and when you use the most power."],
                ["We look at where shade falls on your roof and compare what the panels could produce with your daytime power use."],
            ],
        },
        {
            title: "Which room needs air conditioning?",
            paragraphs: [
                ["If your bedroom stays hot after sunset, show us where the afternoon sun falls. We can plan where to fit a unit so the cold air misses your bed."],
                ["If you already have a unit, tell us whether it blows warm air or drips water indoors. That helps us plan what to check on a repair visit."],
            ],
        },
        {
            title: "How do you use hot water at home?",
            paragraphs: [
                ["If the last person to shower gets cold water, tell us when the geyser heats up and how many people use it. We can check the supply to the geyser and look at the timer settings."],
                ["For a new system, we can compare a solar geyser with a heat pump. The space on your roof and the spot available for an outdoor unit both play a part in that choice."],
            ],
        },
        {
            title: "What needs to stay on during a power cut?",
            paragraphs: [
                ["Walk through a normal evening at home. You may need the kitchen lights while you cook and a plug for the router so someone can finish their homework."],
                ["We trace those points back to the board. A plug you want on backup may share a circuit with a large appliance, so we check what else would draw power from the battery."],
            ],
        },
    ],
    steps: [
        { title: "Send your address", desc: "Call or WhatsApp us with your street and suburb. A map pin helps if the building has several gates." },
        { title: "Talk us through the job", desc: "Tell us what you noticed first. For new work, send a plan or photo of the space." },
        { title: "Agree on a visit", desc: "We arrange a time with you and discuss any need to switch off the power for testing." },
        { title: "Go through the findings", desc: "We explain the fault and quote for repairs. After the work, we test the circuit with you." },
    ],
    cta: {
        title: "Let us plan your Brackenfell visit",
        text: "Send us the details for an estimate. For an urgent electrical fault, call 076 973 7329 so you can speak to us about it.",
    },
    checklist: [
        { title: "What still works?", desc: "Tell us which rooms have lost power. Leave tripped switches off until we can check the fault." },
        { title: "Has anyone done work nearby?", desc: "Mention any recent drilling or digging near the fault so we can check for cable damage." },
        { title: "Is there another power source?", desc: "Let us know about solar panels or a generator on the property. Parts of the wiring may still have power during an outage." },
        { title: "Who can approve the work?", desc: "Give us a number for the person who can agree to repairs during the visit." },
    ],
    directions: {
        title: "Our team travels from Somerset West",
        intro: "The map shows our base at 60 Abelia St, Somerset West, Cape Town, 7130. We come to you for the work, so you can arrange everything by phone or email.",
        items: [
            { title: "Near Brackenfell Boulevard or Old Paarl Road (R101)", desc: "Please include the nearest cross street if the number is hard to see from the road." },
            { title: "Near the N1 or Okavango Road", desc: "Please mark the visitor gate on your map if the entrance is on a service road." },
            { title: "Towards Kraaifontein or Scottsdene", desc: "Include the suburb shown on your address when you send the street name." },
            { title: "Towards Kuils River", desc: "For a business park, send the name on the gate as well as your unit number." },
        ],
    },
    faqs: [
        {
            q: "Can I call about a power fault in Brackenfell at night?",
            a: "Yes, we are open 24 hours. Tell us if nearby homes still have lights and if you see any damage at your property.",
        },
        {
            q: "Can you inspect a house in Protea Heights before I move in?",
            a: "Yes. Arrange access with the agent and bring your appliance list so we can check where you can plug everything in.",
        },
        {
            q: "Do I need to be at my rental property in Northpine?",
            a: "Your tenant can meet us. Let us know who should receive the quote and how to reach you during the visit.",
        },
        {
            q: "Can you check a shared gate at a complex in Vredekloof?",
            a: "Yes. Ask the person who manages the gate to arrange access to the controls. It helps to know if all residents have trouble getting in or if only one remote has stopped working.",
        },
        {
            q: "Can I add solar if I already have an inverter?",
            a: "Send us the model number from the outside of the unit. We can check whether it accepts power from solar panels and explain which parts of your current setup you could keep.",
        },
        {
            q: "Can you work around my workshop hours in Brackenfell?",
            a: "Yes, let us know when the machines can stand idle so we can plan any tests that need the power off.",
        },
        {
            q: "Do you also visit Bellville and Durbanville?",
            a: "Yes, we cover both areas. For jobs at several properties, send a separate address and contact person for each visit.",
        },
        {
            q: "What should I send for an aircon quote?",
            a: "Send the room measurements and a photo of the wall where you would like the unit. A second photo of the space outside helps us see where the pipes could run.",
        },
    ],
    related: [
        { href: "/areas/kraaifontein", label: "Electrician in Kraaifontein" },
        { href: "/solar-installation", label: "Solar installation", description: "See how we plan the layout of the panels on your roof." },
        { href: "/inverter-installation", label: "Inverter and battery backup", description: "Find out how we size a system for the hours you need power." },
        { href: "/ac-installation", label: "Aircon installation", description: "Compare options for cooling one room or several rooms." },
        { href: "/ac-repair", label: "Aircon repairs", description: "Get help if your unit runs but the room stays warm." },
        { href: "/solar-geyser", label: "Solar geysers", description: "See how sunlight can heat water for your household." },
        { href: "/heat-pump-installation", label: "Heat pump installation", description: "Find out how a heat pump uses warmth in the air to heat your water." },
    ],
    schema: {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Electrician",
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
                areaServed: "Brackenfell",
            },
            {
                "@type": "Service",
                name: "Electrical services in Brackenfell",
                url: "https://earengineering.co.za/areas/brackenfell",
                provider: { "@id": "https://earengineering.co.za/#business" },
                areaServed: "Brackenfell",
            },
        ],
    },
};
