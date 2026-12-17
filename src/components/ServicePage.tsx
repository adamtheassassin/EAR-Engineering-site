"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBolt, FaCircleCheck, FaDroplet, FaHouse, FaSun, FaWhatsapp, FaFireFlameCurved, FaPlugCircleExclamation, FaCloudBolt, FaTriangleExclamation, FaScrewdriverWrench, FaCarBattery } from "react-icons/fa6";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import QuoteModal from "@/components/QuoteModal";
import { CONTACT, getWhatsAppLink } from "@/lib/constants";
import type { ServicePageData } from "@/lib/service-page";

const heading = "text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6";
const paragraph = "text-gray-600 text-lg leading-relaxed font-medium";
const icons = [FaDroplet, FaSun, FaHouse, FaBolt];
const electricalIcons = [FaHouse, FaScrewdriverWrench, FaBolt, FaCarBattery];
const emergencyIcons = [FaBolt, FaFireFlameCurved, FaTriangleExclamation, FaPlugCircleExclamation, FaCloudBolt, FaBolt];

export default function ServicePage({ data }: { data: ServicePageData }) {
    const [open, setOpen] = useState(false);
    const showQuote = () => setOpen(true);
    const whatsapp = getWhatsAppLink(data.name);

    function quoteButton() {
        if (data.emergency) return <a href={CONTACT.phoneLink} className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFCA08] hover:bg-[#E5B507] px-8 py-4 font-bold text-gray-900 shadow-lg transition">Call {CONTACT.phone} <FaArrowRight /></a>;
        return <button onClick={showQuote} className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFCA08] hover:bg-[#E5B507] px-8 py-4 font-bold text-gray-900 shadow-lg transition">Get a Free Estimate <FaArrowRight /></button>;
    }

    return <>
        <Header onOpenModal={showQuote} />
        <main className="flex-1">
            <Hero onOpenModal={showQuote} title={data.h1} subtitle={data.intro} image={data.hero.src} imageAlt={data.hero.alt} whatsappLink={whatsapp} phoneFirst={data.emergency} ctaText="Get a Free Estimate" />
            <section className="bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="max-w-3xl text-center mx-auto mb-12">
                        <h2 className={heading}>{data.overview.title}</h2>
                        <p className={paragraph}>{data.overview.intro}</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {data.overview.cards.map((card, i) => {
                            const cardIcons = data.emergency ? emergencyIcons : data.overview.iconSet === "electrical" ? electricalIcons : icons;
                            const Icon = cardIcons[i % cardIcons.length];
                            return <article key={card.title} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8">
                                <span className="inline-flex bg-[#015CAB] rounded-xl p-4 text-white mb-5"><Icon className="w-7 h-7" /></span>
                                <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
                                {card.paragraphs.map(p => <p key={p} className={`${paragraph} mb-3 last:mb-0`}>{p}</p>)}
                            </article>;
                        })}
                    </div>
                </div>
            </section>
            <section className="container mx-auto px-4 max-w-6xl py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center">
                <figure>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                        <Image src={data.photo.src} alt={data.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="text-sm text-gray-600 mt-3">{data.photo.caption}</figcaption>
                </figure>
                <div>
                    <h2 className={heading}>{data.photo.title}</h2>
                    {data.photo.paragraphs.map(p => <p key={p} className={`${paragraph} mb-4`}>{p}</p>)}
                </div>
            </section>
            <section className="bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className={`${heading} text-center`}>What happens when you book with us?</h2>
                    <ol className="grid md:grid-cols-2 gap-6 mt-10">
                        {data.steps.map((step, i) => <li key={step.title} className="bg-white p-6 rounded-2xl border border-gray-200 flex gap-5">
                            <span className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-[#015CAB] text-white text-xl font-bold">{i + 1}</span>
                            <div><h3 className="text-xl font-bold mb-3">{step.title}</h3>{step.paragraphs.map(p => <p key={p} className={`${paragraph} mb-3 last:mb-0`}>{p}</p>)}</div>
                        </li>)}
                    </ol>
                </div>
            </section>
            <section className="bg-[#015CAB] text-white py-12">
                <div className="container mx-auto px-4 max-w-5xl flex flex-col lg:flex-row items-center gap-6 justify-between">
                    <div className="max-w-2xl"><h2 className="text-3xl font-extrabold mb-3">{data.cta.title}</h2><p className="text-lg text-cyan-50">{data.cta.text}</p></div>
                    <div className="shrink-0">{quoteButton()}</div>
                </div>
            </section>
            <section className="container mx-auto px-4 max-w-5xl py-16 md:py-24">
                <h2 className={heading}>{data.checklist.title}</h2>
                <p className={paragraph}>{data.checklist.intro}</p>
                <ul className="grid md:grid-cols-2 gap-5 mt-8">
                    {data.checklist.items.map(item => <li key={item.title} className="rounded-2xl bg-gray-50 border border-gray-100 p-6 flex gap-4">
                        <FaCircleCheck className="text-[#015CAB] w-6 h-6 shrink-0 mt-1" />
                        <div><h3 className="font-bold text-xl mb-2">{item.title}</h3>{item.paragraphs.map(p => <p key={p} className={paragraph}>{p}</p>)}</div>
                    </li>)}
                </ul>
                <h2 className={`${heading} mt-16`}>{data.comparison.title}</h2>
                <div className="overflow-hidden rounded-2xl border border-gray-200">
                    <table className="w-full text-left">
                        <thead className="bg-[#015CAB] text-white"><tr>{data.comparison.headings.map(h => <th key={h} scope="col" className="p-4">{h}</th>)}</tr></thead>
                        <tbody>{data.comparison.rows.map(([label, detail]) => <tr key={label} className="odd:bg-gray-50 border-t border-gray-100"><th scope="row" className="p-4 text-gray-900 font-bold w-1/3">{label}</th><td className="p-4 text-gray-600">{detail}</td></tr>)}</tbody>
                    </table>
                </div>
            </section>
            <FAQ faqs={data.faqs} />
            <section className="bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className={heading}>{data.local.title}</h2>
                    {data.local.paragraphs.map((p, i) => (
                        <p key={i} className={`${paragraph} mb-4`}>
                            {typeof p === "string" ? p : p.map(part => typeof part === "string" ? part : (
                                <Link key={part.href} href={part.href} className="font-bold text-[#015CAB] underline">{part.label}</Link>
                            ))}
                        </p>
                    ))}
                    <p className={paragraph}>Read more about <Link href={data.local.contextLink.href} className="font-bold text-[#015CAB] underline">{data.local.contextLink.label}</Link> if you would like to know about our other work in the area.</p>
                    <h3 className="text-xl font-bold mt-8 mb-4">We also serve these areas</h3>
                    <ul className={`grid ${data.emergency || data.local.areas.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"} gap-3`}>
                        {data.local.areas.map(link => <li key={link.href}><Link className="flex items-center justify-between gap-2 bg-white rounded-xl border border-gray-200 p-4 text-[#015CAB] font-bold hover:border-[#015CAB]" href={link.href}>{link.label}<FaArrowRight className="shrink-0" /></Link></li>)}
                    </ul>
                    <h2 className={`${heading} mt-16`}>{data.emergency ? "Other electrical services we offer" : "Other ways we can help you at home"}</h2>
                    <div className="grid md:grid-cols-2 gap-5">
                        {data.related.map(link => <Link key={link.href} href={link.href} className="block bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#015CAB]">
                            <span className="flex items-center justify-between gap-3 text-xl text-[#015CAB] font-bold mb-2">{link.label}<FaArrowRight className="shrink-0" /></span>
                            <p className={paragraph}>{link.description}</p>
                        </Link>)}
                    </div>
                </div>
            </section>
            <section className="bg-[#015CAB] text-white text-center py-16 px-4">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{data.closingTitle || "Let us help you with your hot water"}</h2>
                <p className="max-w-2xl mx-auto text-lg mb-8">{data.closing}</p>
                <div className="flex flex-wrap justify-center gap-4">{quoteButton()}<a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#128C7E] font-bold"><FaWhatsapp /> WhatsApp</a></div>
                <p className="mt-8 font-bold">EAR Electrical Engineering</p>
                <p>{CONTACT.address}</p>
                <p>{CONTACT.phone} · {CONTACT.email}</p>
                <p>{CONTACT.hours.display}</p>
            </section>
        </main>
        <Footer />
        <QuoteModal isOpen={open} onClose={() => setOpen(false)} preselectedCategory={data.category} />
    </>;
}
