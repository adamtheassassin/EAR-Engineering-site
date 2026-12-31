"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaWrench,
    FaBoltLightning,
    FaScrewdriverWrench,
    FaShieldHalved,
    FaSolarPanel,
    FaSnowflake,
    FaMapLocationDot,
    FaLocationDot,
    FaHouseChimney,
    FaCarBattery,
    FaHandshake,
    FaArrowRight,
    FaCircleCheck,
} from "react-icons/fa6";
import Header from "./Header";
import Hero from "./Hero";
import TrustedBy from "./TrustedBy";
import Trust from "./Trust";
import Reviews from "./Reviews";
import FAQ from "./FAQ";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";
import QuoteModal from "./QuoteModal";
import { CONTACT } from "@/lib/constants";
import type { AreaPageData, RichText } from "@/lib/area-page";

const icons = {
    FaWrench,
    FaBoltLightning,
    FaScrewdriverWrench,
    FaShieldHalved,
    FaCarBattery,
    FaHandshake,
    FaSolarPanel,
    FaSnowflake,
};
const panelIcons = [FaSolarPanel, FaSnowflake, FaBoltLightning, FaCarBattery];
const heading = "text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6";
const paragraph = "text-gray-600 font-medium leading-relaxed text-lg";
const container = "container mx-auto px-4 max-w-6xl";

function Rich({ text, light = false }: { text: RichText; light?: boolean }) {
    return (
        <>
            {text.map((part, i) =>
                typeof part === "string" ? (
                    part
                ) : (
                    <Link
                        key={i}
                        href={part.href}
                        className={light ? "text-[#FFCA08] underline font-bold" : "text-[#015CAB] underline font-bold"}
                    >
                        {part.label}
                    </Link>
                ),
            )}
        </>
    );
}

export default function AreaPage({ data }: { data: AreaPageData }) {
    const [open, setOpen] = useState(false);
    const showQuote = () => setOpen(true);
    const travelArea = data.travelFromBase === true ? data.area : data.travelFromBase || undefined;
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
    };
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data.schema) }} />
            {data.legacyFaqSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            )}
            <Header
                onOpenModal={showQuote}
                mobileCtaText="Get Free Estimate"
                mobileCtaIcon={<FaLocationDot className="w-5 h-5" />}
            />
            <main className="flex-1">
                <Hero
                    onOpenModal={showQuote}
                    title={
                        <>
                            {data.h1Prefix} <span className="text-[#FFCA08]">{data.area}</span>
                        </>
                    }
                    subtitle={data.intro}
                    image={data.hero.src}
                    imageAlt={data.hero.alt}
                    travelArea={travelArea}
                    ctaText="Contact EAR Engineering"
                    ctaIcon={<FaLocationDot className="w-5 h-5" />}
                />
                <TrustedBy />
                <section className={`${container} py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center`}>
                    <div>
                        <h2 className={heading}>{data.photo.title}</h2>
                        {data.photo.paragraphs.map((p, i) => (
                            <p key={i} className={`${paragraph} mb-4`}>
                                <Rich text={p} />
                            </p>
                        ))}
                    </div>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                        <Image
                            src={data.photo.src}
                            alt={data.photo.alt}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </section>
                <section className="bg-gray-50 py-16 md:py-24">
                    <div className={container}>
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className={heading}>{data.servicesTitle}</h2>
                            <p className={paragraph}>{data.servicesIntro}</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {data.services.map((card, i) => {
                                const Icon = icons[card.icon];
                                return (
                                    <article
                                        key={card.title}
                                        className={`bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col ${data.services.length % 2 && i === data.services.length - 1 ? "md:col-span-2" : ""}`}
                                    >
                                        <span className="inline-flex self-start rounded-xl bg-[#015CAB] p-4 text-white mb-5">
                                            <Icon className="w-7 h-7" />
                                        </span>
                                        <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
                                        <p className={`${paragraph} flex-1 mb-4`}>{card.desc}</p>
                                        {card.link && (
                                            <Link
                                                href={card.link}
                                                className="font-bold text-[#015CAB] hover:underline uppercase text-sm"
                                            >
                                                {card.label || "Learn More"}
                                            </Link>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
                <section className="py-16 md:py-24">
                    <div className={container}>
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className={heading}>{data.neighborhoodsTitle}</h2>
                            <p className={paragraph}>{data.neighborhoodsIntro}</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-5">
                            {data.neighborhoods.map((area, i) => (
                                <article
                                    key={area.name}
                                    className={`flex gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-6 ${data.neighborhoods.length % 2 && i === data.neighborhoods.length - 1 ? "md:col-span-2" : ""}`}
                                >
                                    <FaHouseChimney className="w-6 h-6 text-[#015CAB] shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-xl mb-2">{area.name}</h3>
                                        <p className={paragraph}>{area.desc}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
                <section className="bg-[#015CAB] text-white py-16 md:py-24">
                    <div className={`${container} grid md:grid-cols-2 gap-8`}>
                        {data.panels.map((panel, i) => {
                            const Icon = panelIcons[i % panelIcons.length];
                            return (
                                <article
                                    key={panel.title}
                                    className={`bg-white/10 rounded-2xl p-6 md:p-8 ${data.panels.length % 2 && i === data.panels.length - 1 ? "md:col-span-2" : ""}`}
                                >
                                    <span className="inline-flex bg-[#FFCA08] text-gray-900 rounded-xl p-4 mb-5">
                                        <Icon className="w-7 h-7" />
                                    </span>
                                    <h2 className="text-3xl font-bold mb-4">{panel.title}</h2>
                                    {panel.paragraphs.map((p, j) => (
                                        <p key={j} className="text-blue-50 font-medium leading-relaxed mb-4">
                                            <Rich text={p} light />
                                        </p>
                                    ))}
                                </article>
                            );
                        })}
                    </div>
                </section>
                {data.steps && (
                    <section className="bg-gray-50 py-16 md:py-24">
                        <div className={container}>
                            <h2 className={heading}>How to arrange a visit</h2>
                            <ol className="grid md:grid-cols-2 gap-6">
                                {data.steps.map((step, i) => (
                                    <li
                                        key={step.title}
                                        className="flex gap-5 rounded-2xl bg-white border border-gray-200 p-6"
                                    >
                                        <span className="bg-[#015CAB] text-white rounded-full w-12 h-12 shrink-0 flex items-center justify-center font-bold text-xl">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                                            <p className={paragraph}>{step.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                )}
                {data.cta && (
                    <section className="bg-[#015CAB] text-white py-12">
                        <div className={`${container} flex flex-col md:flex-row items-center justify-between gap-6`}>
                            <div>
                                <h2 className="text-3xl font-bold mb-3">{data.cta.title}</h2>
                                <p className="text-lg">{data.cta.text}</p>
                            </div>
                            <button
                                onClick={showQuote}
                                className="bg-[#FFCA08] text-gray-900 rounded-xl py-4 px-8 font-bold shrink-0"
                            >
                                Get a Free Estimate
                            </button>
                        </div>
                    </section>
                )}
                {data.checklist && (
                    <section className="py-16 md:py-24">
                        <div className={container}>
                            <h2 className={heading}>What to tell us before we arrive</h2>
                            <ul className="grid md:grid-cols-2 gap-5">
                                {data.checklist.map((item) => (
                                    <li key={item.title} className="flex gap-4 bg-gray-50 rounded-2xl p-6">
                                        <FaCircleCheck className="text-[#015CAB] w-6 h-6 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                                            <p className={paragraph}>{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}
                <section className="bg-gray-50 py-16 md:py-24">
                    <div className={`${container} grid lg:grid-cols-2 gap-10 items-center`}>
                        <div>
                            <h2 className={heading}>{data.directions.title}</h2>
                            <p className={`${paragraph} mb-8`}>{data.directions.intro}</p>
                            <ul className="space-y-6">
                                {data.directions.items.map((item) => (
                                    <li key={item.title} className="flex gap-4">
                                        <FaMapLocationDot className="text-[#015CAB] w-6 h-6 shrink-0" />
                                        <span className="text-gray-700 font-medium">
                                            <strong>{item.title}</strong> {item.desc}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="https://maps.google.com/?q=60+Abelia+St,+Somerset+West,+Cape+Town,+7130"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-block mt-8 bg-[#015CAB] text-white px-6 py-3 rounded-xl font-bold"
                            >
                                Get Directions
                            </a>
                        </div>
                        <iframe
                            title="Map of EAR Engineering in Somerset West"
                            src="https://www.google.com/maps?q=60+Abelia+St,+Somerset+West,+Cape+Town,+7130&output=embed"
                            className="w-full h-[400px] rounded-2xl shadow-lg border border-gray-100"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </section>
                <Trust />
                <Reviews />
                <FAQ faqs={data.faqs} />
                {data.related && (
                    <section className="bg-gray-50 py-16">
                        <div className={container}>
                            <h2 className={heading}>More ways we can help</h2>
                            <div className="grid md:grid-cols-2 gap-5">
                                {data.related.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-[#015CAB]"
                                    >
                                        <span className="flex justify-between items-center gap-3 text-[#015CAB] font-bold text-xl">
                                            {link.label}
                                            <FaArrowRight />
                                        </span>
                                        {link.description && <p className={`${paragraph} mt-3`}>{link.description}</p>}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
                <FinalCTA onOpenModal={showQuote} travelArea={travelArea} />
                {!data.legacyFaqSchema && (
                    <div className="text-center py-8">
                        <p className="font-bold">EAR Electrical Engineering</p>
                        <p>{CONTACT.address}</p>
                        <p>
                            {CONTACT.phone} · {CONTACT.email}
                        </p>
                        <p>{CONTACT.hours.display}</p>
                    </div>
                )}
            </main>
            <Footer />
            <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
        </>
    );
}
