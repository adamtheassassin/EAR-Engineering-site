export function getWhatsAppLink(service?: string): string {
    const serviceField = service
        ? `Service: ${service}`
        : "Service: [COC / Electrical / Solar / Aircon / Generator]";
    const message = `Hi EAR Engineering,\n\n${serviceField}\nArea: [Your suburb]\nDetails: [Brief description of the job]`;
    return `https://wa.me/27769737329?text=${encodeURIComponent(message)}`;
}

export const CONTACT = {
    name: "EAR Electrical Engineering Electrician Somerset West",
    phone: "021 855 4462",
    phoneLink: "tel:0218554462",
    whatsappLink: getWhatsAppLink(),
    email: "info@earengineering.co.za",
    address: "60 Abelia St, Somerset West, Cape Town, 7130",
    hours: {
        display: "Open 24 hours",
        schedule: [
            { day: "Monday", hours: "Open 24 hours" },
            { day: "Tuesday", hours: "Open 24 hours" },
            { day: "Wednesday", hours: "Open 24 hours" },
            { day: "Thursday", hours: "Open 24 hours" },
            { day: "Friday", hours: "Open 24 hours" },
            { day: "Saturday", hours: "Open 24 hours" },
            { day: "Sunday", hours: "Open 24 hours" }
        ],
        mon_fri: "Monday – Friday: Open 24 hours",
        weekend: "Saturday – Sunday: Open 24 hours",
        all: "Monday – Sunday: Open 24 hours"
    }
};
