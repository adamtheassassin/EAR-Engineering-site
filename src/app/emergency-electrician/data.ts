import type { ServicePageData } from "@/lib/service-page";

export const emergencyElectrician: ServicePageData = {
    slug: "emergency-electrician",
    name: "24 Hour Emergency Electrician",
    title: "24 Hour Emergency Electrician Cape Town | EAR Engineering Near Me",
    description:
        "Need an emergency electrician in Cape Town? EAR Electrical Engineering is open 24 hours for urgent electrical faults. Call or WhatsApp 076 973 7329 for help.",
    h1: "24 Hour Emergency Electrician in Cape Town",
    intro: "Has your power gone out, or have you noticed a burning smell near an electrical fitting? Call EAR Electrical Engineering on 076 973 7329. Our technicians are on standby 24 hours a day for emergency electrical work across Cape Town.",
    category: "Electrical",
    emergency: true,
    hero: { src: "/Work Photos/db_board_hero.png", alt: "Electrical distribution board with rows of circuit breakers" },
    overview: {
        title: "What counts as an electrical emergency?",
        intro: "Some electrical faults can quickly become dangerous, while others leave your house or business without power. If you are worried about a change in your electricity supply, tell us what you have noticed so we can discuss the next step.",
        cards: [
            {
                title: "Your power has gone out",
                paragraphs: [
                    "If your neighbours still have power while your building is dark, you may have a fault in your own electrical supply. You can check for a reported area outage from a safe place, without opening the DB board.",
                    "If only part of the building has gone dark, tell us which rooms are affected. This can help us understand the fault before we come out.",
                ],
            },
            {
                title: "Something smells like it is burning",
                paragraphs: [
                    "A smell of hot plastic near a socket, light switch or DB board can be a warning that something is overheating. Keep yourself and anyone else in the building away from the area.",
                    "If there is fire or smoke, leave the building and contact the emergency services from a safe place. Call us about the electrical fault once everyone is safe.",
                ],
            },
            {
                title: "The DB board keeps tripping",
                paragraphs: [
                    "The breakers in your distribution board help protect the circuits around your property. If a breaker trips again and again, leave it off and get the fault checked.",
                    "A damaged appliance or a problem in the wiring could be involved. We can look for the cause so you know what needs repair before the power is used again.",
                ],
            },
            {
                title: "A plug or socket sparks",
                paragraphs: [
                    "If you see sparks coming from a fitting or notice marks where the plastic has melted, keep clear of the socket and anything plugged into it. Warn other people in the building about the fault.",
                    "A damaged fitting needs professional attention. Leave it alone until an electrician can check the wiring and work out what needs to be replaced.",
                ],
            },
            {
                title: "A storm has damaged your power supply",
                paragraphs: [
                    "Wind and rain can damage exposed equipment, and water can get into places where electrical fittings should stay dry. Keep away from flooded rooms that contain electrical equipment.",
                    "If a cable has fallen outside your building, stay well clear and report it to the relevant electricity provider. Tell us if you think water has reached the wiring inside your property.",
                ],
            },
            {
                title: "Equipment fails after a power surge",
                paragraphs: [
                    "A sudden change in the power supply can damage equipment and leave some of your circuits out of action. You may notice that appliances which worked before an outage no longer switch on.",
                    "Let us know if the problem began when the electricity returned. We can check the affected installation and discuss whether repairs or surge protection would be suitable.",
                ],
            },
        ],
    },
    photo: {
        src: "/Work Photos/db_board_hands.png",
        alt: "Hands working inside an electrical distribution board",
        caption: "Electrical distribution board work by EAR Engineering.",
        title: "We look for the fault before deciding on a repair",
        paragraphs: [
            "When power cuts out in a busy home, you may want to get the lights back on as soon as possible. Finding the cause matters because putting power back onto a damaged circuit can make an existing problem worse.",
            "Our registered electricians can look at the installation and assess where the fault may be. It helps to know if the problem started after building work or if you recently added an appliance.",
            "If you run a business, tell us which equipment you depend on while we discuss the work. We can look at what needs attention and explain the next step before you make plans to reopen a room or put equipment back into use.",
            "EAR Electrical Engineering has operated since 1994, and our base is in Somerset West. We offer electrical fault finding and repairs across Cape Town.",
        ],
    },
    steps: [
        {
            title: "Call us about the fault",
            paragraphs: [
                "Tell us your suburb and what you have noticed. Call 076 973 7329 if the problem is urgent, so we can discuss it with you and arrange a visit.",
                "If you are in a complex or office block, tell us which part of the building you are in.",
            ],
        },
        {
            title: "We discuss access and the visit",
            paragraphs: [
                "Let us know if the gate depends on electricity or if a building manager needs to give us access to the electrical room. We can talk about what arrangements are needed before we get there.",
                "Ask us about the timing for your particular call when you speak to us.",
            ],
        },
        {
            title: "We assess the problem",
            paragraphs: [
                "An electrician can look at the affected circuit or equipment and work out what has gone wrong. You can tell us about anything unusual that happened before the power failed.",
                "Once we understand the problem, we can explain the work needed and discuss the cost.",
            ],
        },
        {
            title: "We discuss the repair and what comes next",
            paragraphs: [
                "Some problems may need replacement parts or work on the wiring. We can explain what can be done and whether any further work is needed.",
                "Ask us which parts of the installation can safely be used and which should remain off until work is complete.",
            ],
        },
    ],
    cta: {
        title: "Need an electrician now?",
        text: "We are open 24 hours for electrical emergencies. Call us with your address and tell us what has happened, or send a WhatsApp if you can safely wait for a reply.",
    },
    checklist: {
        title: "What you can do safely while waiting for an electrician",
        intro: "Your safety comes first. Leave repairs and testing to a qualified electrician and take these precautions while you wait.",
        items: [
            {
                title: "Switch off the main supply if safe",
                paragraphs: [
                    "If the main switch is dry, undamaged and safe to reach, turn it off. If there is smoke, heat, water or damaged wiring near the board, stay away from it and leave the area instead.",
                ],
            },
            {
                title: "Keep clear of exposed wires",
                paragraphs: [
                    "Keep children and pets out of the affected area. Treat damaged cables as live even when the lights are off, and remember that solar and battery equipment may still have power.",
                ],
            },
            {
                title: "Leave the damaged circuit alone",
                paragraphs: [
                    "Avoid resetting breakers that keep tripping or trying appliances in a damaged socket. Wait until the electrician has checked the fault and advised you that it is safe to use the circuit.",
                ],
            },
            {
                title: "Leave if there is immediate danger",
                paragraphs: [
                    "If a fire starts or smoke spreads, get everyone out and contact the emergency services from a safe place. Never use water on an electrical fire. If anyone has received a serious electric shock, seek emergency medical help.",
                ],
            },
        ],
    },
    comparison: {
        title: "Who should you contact about a power problem?",
        headings: ["What you notice", "Who can help"],
        rows: [
            [
                "An outage across your street",
                "Check with your electricity supplier for information about the local power supply.",
            ],
            ["A fault inside your own building", "Call an electrician to assess the affected electrical installation."],
            ["A fallen electricity supply cable", "Stay away and report it to the electricity provider immediately."],
            [
                "Fire, serious electric shock or danger to life",
                "Move to a safe place and contact the emergency services immediately.",
            ],
        ],
    },
    local: {
        title: "We travel across Cape Town for urgent electrical work",
        paragraphs: [
            "We operate from 60 Abelia St in Somerset West and travel to homes and businesses across Cape Town. Tell us where you are when you call. The arrangements for your visit will depend on where you are and the nature of your fault.",
            "In an apartment building, the supply to your flat may be separate from equipment used by the whole building. Speak to the building manager if access to a shared electrical room is needed.",
            "In the northern suburbs, including Bellville, we can discuss electrical faults at houses and commercial properties. If your premises are along a busy road or inside a business park, give us the entrance and unit details.",
        ],
        contextLink: { href: "/areas/cape-town", label: "our electrical work across Cape Town" },
        areas: [
            { href: "/areas/somerset-west", label: "Somerset West properties" },
            { href: "/areas/bellville", label: "Electrical help in Bellville" },
            { href: "/areas/durbanville", label: "Durbanville homes and businesses" },
        ],
    },
    related: [
        {
            href: "/gate-motors",
            label: "Gate motor repairs",
            description: "If your gate stopped working after a power cut, we can test the battery and its charger.",
        },
        {
            href: "/electrical-services",
            label: "Electrical wiring and repairs",
            description:
                "If a fault points to older wiring or a damaged installation, find out how we can help with the electrical work.",
        },
        {
            href: "/db-board-upgrades-and-repairs",
            label: "Repairs to your distribution board",
            description:
                "Read about board repairs and upgrades if your breakers have been tripping or you are worried about the condition of your board.",
        },
        {
            href: "/coc",
            label: "Electrical Certificates of Compliance",
            description:
                "If you need your electrical installation inspected for a property sale, we can discuss the inspection and any repairs needed.",
        },
        {
            href: "/generator-installation",
            label: "Backup power with a generator",
            description:
                "If outages interrupt your work often, find out about installing a generator at your home or business.",
        },
        {
            href: "/inverter-installation",
            label: "Inverters for backup power",
            description:
                "We can discuss a system for selected appliances so you have power for the things you need during a grid outage.",
        },
    ],
    faqs: [
        {
            q: "Can I call an electrician at night in Cape Town?",
            a: "Yes. EAR Electrical Engineering is open 24 hours a day for emergencies. Call 076 973 7329 and tell us where you are and what has happened.",
        },
        {
            q: "How soon can you get to me?",
            a: "We offer rapid 24/7 emergency response. Call us to discuss your location and the fault so we can work out the arrangements for your visit.",
        },
        {
            q: "Should I turn the power back on if the board has tripped?",
            a: "If the breaker keeps tripping or you suspect damage, leave it off and call an electrician. Avoid touching the board if it is wet, damaged or showing signs of heat.",
        },
        {
            q: "Can you help if only one room has lost power?",
            a: "Yes. A fault affecting part of the building can still need electrical attention. Tell us which rooms and fittings have stopped working.",
        },
        {
            q: "What if my inverter stops working during an outage?",
            a: "We offer inverter fault finding and emergency response. Tell us what has happened and share any error message you can read safely without opening the equipment.",
        },
        {
            q: "How much will an emergency electrical repair cost?",
            a: "The cost depends on the fault and the work required. Ask us about charges for the visit when you call and we can discuss the repair once the problem is understood.",
        },
        {
            q: "Can you help a shop or office with an electrical emergency?",
            a: "Yes. We handle commercial electrical work as well as home electrical faults. Tell us if your business needs someone to arrange access to the electrical equipment.",
        },
        {
            q: "Can I send you a photo of the damage?",
            a: "Yes, you can send a WhatsApp if you already have a photo taken from a safe place. Stay away from damaged fittings and do not open electrical covers to take a picture.",
        },
    ],
    closingTitle: "Call us for urgent electrical help",
    closing:
        "If you have an electrical fault in Cape Town and need help, call or WhatsApp EAR Electrical Engineering. Tell us where you are and what has happened so we can discuss the visit.",
};
