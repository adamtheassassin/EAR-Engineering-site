import type { ServicePageData } from "@/lib/service-page";

export const gateMotors: ServicePageData = {
    slug: "gate-motors",
    name: "Gate Motor Installation and Repairs",
    title: "Gate Motors Cape Town | Installation & Repairs | EAR Engineering Near Me",
    description: "Need a new gate motor or help with a gate that stops halfway? EAR Electrical Engineering installs and repairs sliding and swing gate motors across Cape Town.",
    h1: "Gate Motor Installation and Repairs in Cape Town",
    intro: "If you have to get out of the car to open your gate, tell us what happens when you press the remote. We repair gate motors across Cape Town and fit new motors to sliding and swing gates.",
    category: "Electrical",
    hero: {
        src: "/Work Photos/electrical installation job somerset west.webp",
        alt: "Team beside a building with a cable reel and tools on the paving",
    },
    overview: {
        iconSet: "electrical",
        title: "What does your gate need?",
        intro: "Your gate at home might open a few times in the morning. At a townhouse complex, several cars may leave one after another. We look at how often you use the entrance and how the gate moves before we suggest a motor.",
        cards: [
            {
                title: "You want to open a sliding gate by remote",
                paragraphs: [
                    "We check that the gate rolls freely all the way along its track. A worn wheel can make the motor work harder each time the gate passes the same spot.",
                    "We measure how far the gate travels and check the space beside it. That tells us where to fit the motor so its gear lines up with the toothed strip on the gate.",
                ],
            },
            {
                title: "Your gate swings into the driveway",
                paragraphs: [
                    "Show us where you usually park. We check how far each side of the gate needs to swing so you can turn in without catching a corner of the car.",
                    "The position of the hinges affects where the motor arms can sit. We check the pillars for room to fit the brackets and look for places where an arm could trap a hand.",
                ],
            },
            {
                title: "Your old motor has stopped working",
                paragraphs: [
                    "If the motor makes no sound, we check whether power reaches it and whether it gets a signal to open. A fault in the receiver can leave a working motor sitting idle.",
                    "If the motor has failed, we explain the repair options and what you could reuse with a replacement. That can include the remotes you already have.",
                ],
            },
            {
                title: "You need the gate to open during load shedding",
                paragraphs: [
                    "A charged backup battery can keep the gate moving while the mains power is off. We check how the battery holds up as the motor starts, when it needs extra power.",
                    "If the gate slows down after a few trips, we check how well the charger tops up the battery between cuts. Tell us if the intercom goes off as well.",
                ],
            },
        ],
    },
    photo: {
        src: "/Work Photos/db_board_hands.png",
        alt: "Gloved hands holding a screwdriver beside circuit breakers in a distribution board",
        caption: "The supply for your gate motor starts at the distribution board, often called the DB board.",
        title: "Why ask an electrician to wire your gate motor?",
        paragraphs: [
            "You may already have a cable running under the driveway. A qualified electrician can test it before you pay to lift any paving. If you plan to lay new paving, we can agree on a cable route with you first.",
            "We run a dedicated electrical supply to the motor and fit an isolator nearby. This switch lets an electrician turn off the mains supply at the gate for repairs. The battery can still power the motor when the mains are off.",
            "We check the wiring and earthing, including how the outdoor cable is protected along the boundary wall. We also explain what the work on the fixed supply means for your electrical Certificate of Compliance (COC).",
            "If the gate failed after lightning nearby, tell us what else went off at the time. A power surge can damage the charger or the control board. We can check for damage and discuss surge protection at the DB board.",
        ],
    },
    steps: [
        {
            title: "Tell us how you get in",
            paragraphs: ["Give us your suburb and let us know if you can still get onto the property. If the gate is stuck shut, we can agree on a safe way to reach the motor with you."],
        },
        {
            title: "We check the gate on site",
            paragraphs: ["For a repair, we trace the fault and check for drag along the path of the gate. For a new installation, we measure the opening and look at how to bring power to it."],
        },
        {
            title: "You choose the work to go ahead with",
            paragraphs: ["We explain what needs attention and quote for the work. If you share the entrance with neighbours, we can set out which parts of the job affect everyone so you can discuss them with the body corporate."],
        },
        {
            title: "We test the entrance with you",
            paragraphs: ["Once the work is done, we check where the gate stops in both directions and test the safety features. We show you how to use the manual release for your model and where to keep the key handy."],
        },
    ],
    cta: {
        title: "Has your gate left you stuck outside?",
        text: "Call 076 973 7329 and tell us which side of the gate you are on. Please stay clear of the gate while we talk.",
    },
    checklist: {
        title: "What can you check before you call?",
        intro: "You can give us useful clues from a safe spot. Leave the covers closed and keep people and pets away from the path of the gate.",
        items: [
            {
                title: "Is the power on?",
                paragraphs: ["Check if the house lights work. If the motor has a power light you can see from outside its case, tell us whether it is on. Leave a tripped breaker off for an electrician to check."],
            },
            {
                title: "Did you hear a battery warning?",
                paragraphs: ["Some motors beep when the battery runs low. If you heard a sound, tell us how often it repeated and whether it carried on after the power came back."],
            },
            {
                title: "Which remotes worked last?",
                paragraphs: ["Ask if anyone else got in with their remote today. If only one handset has stopped working, check its battery before you book a visit."],
            },
            {
                title: "Do you have the manual release key?",
                paragraphs: ["Look for the key among the spares you got with the property. If the gate looks loose or sits at an angle, keep clear and leave it in place for inspection."],
            },
        ],
    },
    comparison: {
        title: "How we find the cause of a gate fault",
        headings: ["What you notice", "What we check"],
        rows: [
            ["The gate stops halfway", "We look for a tight spot on the track and check the points where the motor has been set to stop."],
            ["The gate opens again as it closes", "We check whether anything blocks the safety beams and whether the sensors still face each other."],
            ["None of the remotes work", "If the wall button still opens the gate, we can narrow the search to the radio receiver and the signals it picks up."],
            ["The intercom rings but the gate stays shut", "We trace the wire that carries the open signal between the intercom and the motor."],
            ["The keypad accepts the code but nothing moves", "We check whether the keypad sends a signal to the gate controller when it accepts your code."],
        ],
    },
    faqs: [
        {
            q: "Can you fit a motor to the gate I have now?",
            a: "Often we can. We check the weight of the gate and how easily it moves. If a hinge has pulled away from a pillar, for example, we will point out what needs fixing before a motor can go on.",
        },
        {
            q: "How do the anti-crush settings work?",
            a: "Obstacle detection helps a motor sense resistance and stop or reverse, depending on the model. We check the settings against the way your gate moves. Always wait for the gate to open fully and keep children away from moving parts.",
        },
        {
            q: "Can visitors still call me during a power cut?",
            a: "That depends on how the intercom gets power. Its supply may be separate from the gate battery, so we can check both if you rely on the call button to let visitors in.",
        },
        {
            q: "How many times will my gate open on battery power?",
            a: "The charge left in the battery and the effort it takes to move the gate both matter. A busy shared gate can use up its charge sooner than a gate at a single home.",
        },
        {
            q: "What if I lost a remote?",
            a: "Tell us if the missing remote could give someone access to your property. We can check how to remove it from the receiver and whether you need to bring the other handsets along to set them up again.",
        },
        {
            q: "What affects the cost of a new installation?",
            a: "The size of the gate helps us choose a suitable motor. The distance to the DB board and the surface we need to cross also affect the quote. A photo that shows the whole entrance helps us see what is involved.",
        },
        {
            q: "Can you check a fault that only happens after rain?",
            a: "Yes. If the problem clears up as the paving dries, tell us where water collects. We can look for damp in the outdoor connections even if the gate works again by the time we visit.",
        },
        {
            q: "Should I book a visit before I replace my driveway?",
            a: "Yes, especially if the new surface will sit higher than the old one. We can check the gap under a swing gate and plan where the cables will cross before work starts.",
        },
    ],
    local: {
        title: "Where can we visit you in Cape Town?",
        paragraphs: [
            [
                "We travel from our base in ", { href: "/areas/somerset-west", label: "Somerset West" },
                ". For a shared entrance in ", { href: "/areas/brackenfell", label: "Brackenfell" },
                " or elsewhere in the northern suburbs, send us the street where cars enter. The complex office may face a different road.",
            ],
            [
                "If you are planning an ", { href: "/inverter-installation", label: "inverter installation" },
                " at the same time, we can look at including the gate charger on a circuit that stays on during load shedding.",
            ],
        ],
        contextLink: { href: "/areas/cape-town", label: "our electrical work in Cape Town" },
        areas: [
            { href: "/areas/stellenbosch", label: "Stellenbosch" },
            { href: "/areas/durbanville", label: "Durbanville" },
            { href: "/areas/bellville", label: "Bellville" },
            { href: "/areas/strand", label: "Strand" },
        ],
    },
    related: [
        { href: "/electrical-services", label: "Outdoor electrical work", description: "We can add a light so you can see who is at the gate after dark." },
        { href: "/coc", label: "Electrical compliance checks", description: "Find out what an electrician checks before issuing a COC for your wiring." },
        { href: "/emergency-electrician", label: "Call an emergency electrician", description: "If you see exposed wires or smell burning near the gate, keep clear and call for help." },
        { href: "/db-board-upgrades-and-repairs", label: "DB board repairs and upgrades", description: "Ask us to check the board if the gate circuit keeps tripping." },
    ],
    closingTitle: "Let us take a look at your gate",
    closing: "Send us a photo of the entrance and tell us what you would like to change. If you need a repair, a few words about the last time the gate worked will help us plan the visit.",
};
