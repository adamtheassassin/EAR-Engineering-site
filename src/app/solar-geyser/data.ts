import type { ServicePageData } from "@/lib/service-page";

export const solarGeyser: ServicePageData = {
    slug: "solar-geyser",
    name: "Solar Geyser Installation",
    title: "BEST Solar Geyser Cape Town | EAR Electrical Engineering | Solar Water Heater Installation, Solar Power Systems and Electrical Services Near Me",
    description: "Get a solar geyser installed in Cape Town by EAR Electrical Engineering. We help you choose a water heater that suits your home and explain winter backup.",
    h1: "Solar Geyser Installation in Cape Town",
    intro: "Would you like to use the sun to heat the water in your home? EAR Electrical Engineering installs solar geysers across Cape Town and the Helderberg. Tell us how your family uses hot water and we can look at what will work at your house.",
    category: "Solar",
    hero: { src: "/Work Photos/solar installation with panels.webp", alt: "Worker beside solar power panels on a metal roof" },
    overview: {
        title: "How a solar water heater works in your home",
        intro: "Every bath or shower needs hot water, and a regular electric geyser uses power to heat it. A solar geyser uses heat from the sun, which can reduce the amount of electricity your home needs for hot water.",
        cards: [
            { title: "Your roof collects heat", paragraphs: ["A solar water heater has a collector that warms up in the sun. Depending on the type of system, water or a special fluid moves through that collector and carries the heat to your water tank.", "The spot on your roof makes a big difference to how much heat you can collect. We can look at where the sunlight falls and see if trees or nearby buildings cast shade during the day."] },
            { title: "The tank holds water for later", paragraphs: ["Once your water is warm, an insulated tank holds it until someone opens a hot tap. This means you can still use water heated during the day when you come home after sunset.", "The size of the tank matters if several people want a shower around the same time. We can talk through your usual routine before you decide what size to buy."] },
            { title: "You can have backup for rainy days", paragraphs: ["Cape Town has long sunny spells in summer and wet, cooler days in winter. A solar geyser may need extra heat when the sun has been behind clouds for much of the day.", "Many systems have an electric heating element for times like these. Ask us how the backup would work at your house so you know what to expect as the seasons change."] },
            { title: "You can use less power from the grid", paragraphs: ["On days when the sun heats most of your water, your electric backup may have less work to do. How much power you save depends on your roof and how much hot water you use.", "If your current geyser makes up a large part of your power bill, it is worth looking at solar water heating. We can help you decide if the change makes sense for your home."] },
        ],
    },
    photo: {
        src: "/Work Photos/solar installation work without panels.webp",
        alt: "Workers fitting mounting rails on a metal roof",
        caption: "Roof work from an EAR solar power installation.",
        title: "We look at your roof before you choose a geyser",
        paragraphs: [
            "Some homes have space for a tank on the roof, while others may suit a tank inside the building with collectors outside. The weight of a full tank and the condition of your roof both need careful thought.",
            "We also look at how far the hot water needs to travel from the tank to your taps. Long pipe runs can lose heat and leave you waiting longer for warm water at the shower.",
            "If you plan to fit solar power panels in the future, tell us about that too. Thinking about the roof as a whole can help you leave room for both jobs.",
            "The photo shows the kind of roof access involved in our solar power work. The layout for a solar water heater will depend on what we find at your own property.",
        ],
    },
    steps: [
        { title: "Tell us about your current geyser", paragraphs: ["Start with a call or send us a message with your suburb and the reason you want to change your water heater. If you know the size of your old tank, share that with us too.", "You can send photos of the geyser label or the roof from ground level if those are easy to reach. Please leave any work inside the roof to the people who inspect it."] },
        { title: "We look at the house", paragraphs: ["During a visit we can look at the space around your current tank and discuss a suitable place for the collector. Water supply and the electrical side of the job also need to be considered.", "You can show us any changes you have planned for the house, such as a new bathroom. That way we can discuss your future water needs before you spend money on a system."] },
        { title: "We explain your quote", paragraphs: ["The type of collector and the amount of work needed at your property affect the cost. We can explain what the proposed system includes and how the backup heat would work.", "Ask about any changes needed to your current pipes or wiring before you accept the quote. You should know what you are paying for before the installation starts."] },
        { title: "We arrange the installation", paragraphs: ["Once you are happy with the plan, we can arrange a time to do the work. We will discuss how the job may affect your water supply so you can plan your day around it.", "Before using the new system, ask us to show you how to read its controls and what to do when the weather turns cold. If anything is unclear, you can ask us while we are there."] },
    ],
    cta: { title: "Find out if solar hot water suits your roof", text: "Tell us where you live and what you hope to change about your current geyser. We can discuss a visit and help you work out the next step." },
    checklist: {
        title: "What to think about before buying a solar geyser",
        intro: "There are a few things you can check from inside your home or from the garden before you contact us. Knowing these details can make the first chat much easier.",
        items: [
            { title: "Your busiest time for hot water", paragraphs: ["Do most of your showers happen before work or after supper? Think about baths and washing up as well, especially if you often run out of hot water."] },
            { title: "Shade from nearby trees", paragraphs: ["Look at the roof at different times of the day from a safe spot on the ground. If you notice shade across the roof, tell us where it falls and when."] },
            { title: "Any plans to change the house", paragraphs: ["A new bathroom or a family member moving in could add to your daily hot water use. Let us know about plans for roof repairs as well, so the two jobs can be discussed together."] },
            { title: "Your current power use", paragraphs: ["If you have a record of your electricity use, bring it to the discussion. A bill gives us some context, even if it does not show how much power your geyser uses on its own."] },
        ],
    },
    comparison: {
        title: "Which way of heating water could suit you?",
        headings: ["Option", "What to consider"],
        rows: [
            ["Solar water heater", "Uses heat from the sun and works best with good space for a collector in direct sunlight. Backup heat may be needed in winter."],
            ["Electric geyser", "Uses electricity to heat water inside a tank and can work at any time when power is available."],
            ["Heat pump", "Uses electricity to move heat from the air into water. It needs space with suitable airflow around the outdoor equipment."],
            ["Solar power panels", "Make electricity that can run appliances around the home, including water heating equipment if the power system is designed for it."],
        ],
    },
    local: {
        title: "We install solar geysers in Cape Town and the Helderberg",
        paragraphs: [
            "EAR Electrical Engineering has been operating since 1994 and is based in Somerset West. We travel from our base to homes across Cape Town, from houses in the city to family homes closer to the mountains.",
            "In coastal areas such as Strand, the roof and exposed fittings need thought because of wind and salty air. Homes further inland around Stellenbosch may have different roof shapes and more shade from trees.",
            "Tell us your suburb when you call so we can arrange a visit and discuss the conditions at your property.",
        ],
        contextLink: { href: "/areas/somerset-west", label: "our work in Somerset West" },
        areas: [
            { href: "/areas/strand", label: "Homes in Strand" },
            { href: "/areas/stellenbosch", label: "Work in Stellenbosch" },
            { href: "/areas/cape-town", label: "Greater Cape Town" },
        ],
    },
    related: [
        { href: "/solar-installation", label: "Solar power for your home", description: "If you want to use the sun for lights and appliances as well, read about our solar power installations." },
        { href: "/heat-pump-installation", label: "Water heating with a heat pump", description: "Find out how heat from the air can warm your water if your roof has limited space for solar collectors." },
        { href: "/electrical-services", label: "Help with your home wiring", description: "We can discuss electrical work at your property if you are changing the way you heat your water." },
        { href: "/solar-repair-maintenance", label: "Care for existing solar power equipment", description: "Read about our work on solar power systems if you already have panels and an inverter at home." },
    ],
    faqs: [
        { q: "Does a solar geyser work in Cape Town in winter?", a: "It can collect heat on sunny winter days, although cooler weather and clouds can reduce the amount of hot water it produces. A system with suitable backup heating can help when the tank needs more heat." },
        { q: "Can I keep my existing geyser?", a: "That depends on the type and condition of your current tank and the solar water heating system you choose. We would need to look at the equipment before advising you on whether it can be used." },
        { q: "Will I still have hot water during a power cut?", a: "You may have hot water stored in the tank from earlier in the day. Some systems need electricity for pumps or controls, and electric backup heating also needs power, so ask us about the system you are considering." },
        { q: "How much does a solar geyser cost to install?", a: "The cost depends on the tank size and the work needed at your home. We can give you a quote once we understand the property and can discuss the right equipment for your needs." },
        { q: "Do I need solar power panels as well?", a: "A solar water heater uses its own collector to capture heat. You can have one at a house that has no solar electricity system, provided the property is suitable." },
        { q: "How long will the installation take?", a: "The time depends on the roof access and the changes needed to your existing water heating setup. We can discuss the timing with you once the work has been planned." },
        { q: "Does a solar geyser need care after installation?", a: "Yes, follow the care instructions for the system you choose. Ask about checks for leaks and wear, particularly if the collector is exposed to harsh coastal weather. Arrange professional help for equipment on the roof." },
        { q: "Can I get a quote if I live outside Somerset West?", a: "Yes, we travel across the Helderberg and Cape Town. Send us your address or suburb when you get in touch so we can discuss a visit." },
    ],
    closing: "If you are replacing an old geyser or planning a new home, give us a call before you settle on a system. We can help you work out whether solar water heating is a good fit for your house.",
};
