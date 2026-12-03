import type { ServicePageData } from "@/lib/service-page";

export const heatPump: ServicePageData = {
    slug: "heat-pump-installation",
    name: "Heat Pump Installation",
    title: "BEST Heat Pump Cape Town | EAR Electrical Engineering | Heat Pump Water Heater Installation, Solar Geysers and Electrical Services Near Me",
    description: "Need a heat pump in Cape Town to heat your water? EAR Electrical Engineering can advise on a suitable system for your home and quote on the installation.",
    h1: "Heat Pump Installation in Cape Town",
    intro: "Your water heater could be using a large share of the electricity you buy each month. We install heat pumps for hot water in homes across Cape Town and the Helderberg. We can help you work out whether this type of water heating suits your house.",
    category: "Electrical",
    hero: { src: "/Work Photos/Electrician Somerset West Hero Image.webp", alt: "Electrician working at an open electrical distribution cabinet outdoors" },
    overview: {
        title: "How a heat pump water heater works",
        intro: "A heat pump warms your water with heat it takes from the air around it. It still needs electricity to work, though it can use less power than a regular electric heating element under suitable conditions.",
        cards: [
            { title: "It takes heat from the air", paragraphs: ["A fan draws air across part of the heat pump. A fluid inside the machine picks up heat from that air, even on many days when the weather feels cool to us.", "The machine works best when air can move freely around it. We can look at the space outside your home to see where a suitable unit could fit."] },
            { title: "It moves that heat into your water", paragraphs: ["The pump uses electricity to raise the temperature of the heat it collects. That heat then passes into the water in your tank, ready for the next time you open a hot tap.", "The system needs to match how much water you use. A tank that is too small for your household may leave someone waiting for it to warm up again."] },
            { title: "It can heat water without direct sunlight", paragraphs: ["Since the machine draws heat from the air, you can consider a heat pump even if your roof spends much of the day in shade. The air temperature still affects how hard the machine has to work.", "This is worth looking at if you live below a hill or have tall buildings near your house. We can discuss how the unit may perform in the spot you have available."] },
            { title: "It can reduce your need for electricity", paragraphs: ["A regular electric geyser turns electrical energy into heat. A heat pump uses electricity mostly to move heat from the air, so it can provide the same amount of hot water with less power.", "Your actual power use will depend on factors such as the weather and the amount of water you draw from the tank. We can talk about those factors before you decide to change systems."] },
        ],
    },
    photo: {
        src: "/Work Photos/electrical work.webp",
        alt: "Worker inspecting an open wall mounted electrical cabinet",
        caption: "An example of EAR electrical work.",
        title: "We check the space and power supply at your house",
        paragraphs: [
            "A heat pump for water heating needs a suitable place to sit and enough room around the unit for air to move. It also needs a safe electrical supply and a route for pipes to reach the water tank.",
            "The fan and other moving parts make some sound while the machine is running. We can talk about where to place the unit so that it is away from places where you like to sit or sleep.",
            "In winter the pump may produce moisture as air passes over its cold parts. The water that drains from it needs somewhere suitable to go, so we consider the spot around the unit as part of planning the job.",
            "Our electrical work gives us a useful starting point when we look at changes to the way your home uses power. The photo shows electrical equipment, and the heat pump setup itself will depend on the needs of your property.",
        ],
    },
    steps: [
        { title: "Get in touch about your geyser", paragraphs: ["Tell us if you are replacing a working geyser to lower your power use or if you are planning water heating for a new house. Let us know how many people normally live there.", "If the existing tank has a label you can read safely, you can send us a photo of it. That may help us understand the setup before we visit."] },
        { title: "We discuss a suitable location", paragraphs: ["We can look at the area around your home and check where the equipment might fit. Access to the current water tank and the available power supply are part of that discussion.", "Tell us if you have a shared wall with a neighbour or if you live in a complex. There may be rules about where equipment is allowed that need to be considered before work starts."] },
        { title: "We work out what you need", paragraphs: ["We can discuss a suitable type of water heating system and explain the quote for your property. Ask how the new arrangement will affect your daily routine and what is included in the proposed work.", "If you already have solar power at home, tell us about it. We can consider the extra load on your existing system as part of the discussion."] },
        { title: "We plan the job with you", paragraphs: ["Once the work is agreed, we can arrange the installation with you. We will discuss the timing and any period when you may need to manage without hot water.", "Ask us how to use the controls and what sounds to expect during normal operation. Knowing those details can help you spot a problem early and know when to call for advice."] },
    ],
    cta: { title: "Let's see if a heat pump could suit your home", text: "You can start with a short chat about your current geyser and the space you have outside. Contact us to discuss a quote for your water heating." },
    checklist: {
        title: "A few details to have ready before you call",
        intro: "You can help us understand your home sooner by thinking about how you use your hot water. You only need to share what you already know.",
        items: [
            { title: "How often the tank runs out", paragraphs: ["If the last person to shower often has cold water, tell us when this usually happens. That is useful information when discussing the size of the system."] },
            { title: "Where the outdoor unit might go", paragraphs: ["Look at any open space near the house where a machine might sit. Mention bedrooms or neighbouring windows close to that spot, so noise can be considered."] },
            { title: "Your current solar or backup power", paragraphs: ["If you use an inverter or battery, share what you know about the equipment. It is helpful to know which appliances already run on that system and when you normally use them."] },
            { title: "When the house is empty", paragraphs: ["If people are away most of the day, you may want to ask about heating water during those quieter hours. If you work from home, your daily routine may call for a different plan."] },
        ],
    },
    comparison: {
        title: "Compare your water heating options",
        headings: ["Type of heater", "What it means for your home"],
        rows: [
            ["Heat pump", "Moves heat from the air into water and needs electricity to run. It requires a suitable position with enough airflow."],
            ["Solar geyser", "Uses sunlight to warm water and needs a suitable place for its collector. It may need backup heat during cloudy weather."],
            ["Electric geyser", "Heats water with an element in a tank. It can fit in places without outside space for a collector or a heat pump."],
            ["Existing solar electricity", "May supply some power for water heating when designed to handle the load. The available power depends on the equipment and other appliances in use."],
        ],
    },
    local: {
        title: "We travel across Cape Town for heat pump installations",
        paragraphs: [
            "EAR Electrical Engineering is based in Somerset West and has been in business since 1994. We work in the Helderberg and across Cape Town, so you can contact us from your home even if you live some distance from our base.",
            "Around Gordon's Bay and other coastal parts of the Helderberg, wind and salty air can affect the choice of location for outdoor equipment. Further inland, a sheltered yard may offer room for a unit as long as there is enough airflow.",
            "We can talk through the best position for your water heater once we have seen the property. Let us know if you have limited outside space or live in a complex with shared outdoor areas.",
        ],
        contextLink: { href: "/areas/somerset-west", label: "our services in Somerset West" },
        areas: [
            { href: "/areas/gordons-bay", label: "Gordon's Bay" },
            { href: "/areas/durbanville", label: "Durbanville properties" },
            { href: "/areas/cape-town", label: "Cape Town service area" },
        ],
    },
    related: [
        { href: "/solar-geyser", label: "Use the sun to heat your water", description: "Compare a solar geyser if you have a sunny roof and want to use the heat from the sun directly." },
        { href: "/electrical-services", label: "Electrical work around your house", description: "Read about our electrical services if you need other wiring or power work at the same time." },
        { href: "/solar-installation", label: "Generate electricity at home", description: "Explore solar power systems if you are looking at ways to use less electricity from the grid." },
        { href: "/battery-storage", label: "Battery backup for your property", description: "Find out about storing electricity and ask us which loads your backup system can support." },
    ],
    faqs: [
        { q: "Does a heat pump work on cold days in Cape Town?", a: "Many water heating heat pumps can operate in cool weather. The air temperature affects how well the unit works, so we need to consider the operating range of the equipment when discussing your property." },
        { q: "Can I connect a heat pump to my current hot water tank?", a: "Some systems can work with a suitable existing tank, while others need a different tank. The type and condition of the equipment will help determine what is possible after an inspection." },
        { q: "Will a heat pump work when the power goes off?", a: "The pump needs electricity to operate. You may still have hot water stored in your tank, and a suitable backup electricity system may be able to run the pump if it has enough capacity." },
        { q: "How much does a heat pump installation cost?", a: "The cost depends on the size and type of system as well as the work needed at your property. We can discuss a quote once we know what you have in place and what needs to change." },
        { q: "Can I put the heat pump in a closed garage?", a: "A heat pump needs adequate airflow and space around it. A closed room may be unsuitable unless that particular system and location meet its installation requirements. We can discuss a suitable position during a visit." },
        { q: "How much electricity will my heat pump save?", a: "That varies with your hot water use and the air temperature, as well as the equipment chosen. If you share your current setup with us, we can discuss whether changing to a heat pump makes sense." },
        { q: "Do I need to clean or service the equipment?", a: "Follow the manufacturer's care instructions and keep the area around the unit clear. Ask about maintenance for the particular model you choose, and arrange professional help if the machine begins to sound unusual or heat slowly." },
        { q: "Can I book an installation outside the Helderberg?", a: "Yes, we travel to properties across Cape Town and the surrounding areas listed on our site. Contact us with your suburb so we can discuss a visit and the work you have in mind." },
    ],
    closing: "If you are interested in a heat pump for hot water, we would be happy to hear about your house. You can ask for a quote or talk to us about how it compares with your current geyser.",
};
