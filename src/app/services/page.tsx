"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { FaBolt, FaRegSnowflake, FaSun, FaArrowRight } from "react-icons/fa6";

export default function ServicesPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const categories = [
        {
            title: "Air Conditioning",
            icon: FaRegSnowflake,
            iconColor: "text-cyan-600",
            services: [
                { name: "AC Installation", href: "/ac-installation" },
                { name: "AC Repair & Servicing", href: "/ac-repair" },
                { name: "Commercial Air Conditioning", href: "/commercial-air-conditioning" },
            ]
        },
        {
            title: "Solar Solutions",
            icon: FaSun,
            iconColor: "text-[#FFCA08]",
            seeAllHref: "/solar",
            services: [
                { name: "Solar Installation", href: "/solar-installation" },
                { name: "Solar Geyser Installation", href: "/solar-geyser" },
                { name: "Repair & Maintenance", href: "/solar-repair-maintenance" },
                { name: "Battery Storage", href: "/battery-storage" },
                { name: "Inverter Installation", href: "/inverter-installation" },
                { name: "Off-Grid Solar", href: "/off-grid-solar" },
            ]
        },
        {
            title: "Electrical Services",
            icon: FaBolt,
            iconColor: "text-[#015CAB]",
            seeAllHref: "/electrical-services",
            services: [
                { name: "Electrical Installations", href: "/electrical-services" },
                { name: "Gate Motor Installation and Repairs", href: "/gate-motors" },
                { name: "24 Hour Emergency Electrician", href: "/emergency-electrician" },
                { name: "Heat Pump Installation", href: "/heat-pump-installation" },
                { name: "DB Board Upgrades & Repairs", href: "/db-board-upgrades-and-repairs" },
                { name: "COC Certificates", href: "/coc" },
                { name: "Generator Installations", href: "/generator-installation" },
            ]
        }
    ];

    return (
        <>
            <title>Electrical, Aircon & Solar Services in Somerset West | EAR Engineering</title>
            <meta name="description" content="Browse our professional electrical, air conditioning, and solar installation services in Somerset West, Stellenbosch, and the Helderberg." />
            <link rel="canonical" href="https://earengineering.co.za/services" />

            <Header onOpenModal={() => setIsModalOpen(true)} />

            <main className="flex-1 bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Electrical, Aircon & Solar Services in Somerset West
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                            EAR Engineering provides reliable, compliant, and professional engineering solutions across <strong>Somerset West, Stellenbosch, and the greater Helderberg region</strong>. Select a category below to explore our specific services and find exactly what you need for your home or business.
                        </p>
                    </div>

                    <div className="space-y-8 md:space-y-12">
                        {categories.map((category, idx) => (
                            <div key={idx} className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className={`p-4 rounded-2xl bg-gray-50 flex-shrink-0 ${category.iconColor}`}>
                                        <category.icon className="w-8 h-8" />
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{category.title}</h2>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    {category.services.map((service, s_idx) => (
                                        <a
                                            key={s_idx}
                                            href={service.href}
                                            className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-cyan-200 hover:bg-cyan-50/50 transition-all font-semibold text-gray-700 hover:text-[#015CAB]"
                                        >
                                            {service.name}
                                            <FaArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#015CAB]" />
                                        </a>
                                    ))}
                                </div>
                                
                                {category.seeAllHref && (
                                    <div className="mt-8">
                                        <a
                                            href={category.seeAllHref}
                                            className="flex w-full justify-center items-center gap-2 px-6 py-4 bg-gray-50 hover:bg-[#015CAB] text-[#015CAB] hover:text-white font-bold rounded-xl transition-all border border-gray-100 group"
                                        >
                                            See All {category.title}
                                            <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />

            <QuoteModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
