import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionDiv, fadeIn, staggerContainer } from "@/components/ui/Motion";
import Image from "next/image";

const customers = [
    { name: "cadaxo GmbH", industry: "SAP Consulting & Technology" },
    { name: "concircle Österreich GmbH", industry: "Management & IT Consulting" },
    { name: "curo.at", industry: "Business Process Management" },
    { name: "dcg architecture & development", industry: "SAP Systems Architecture" },
    { name: "e-learning-consulting", industry: "Digital Learning Solutions" },
];

export default function KundenPage() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Unsere Kunden & Partner"
                    description="Wir bündeln spezifisches Fachwissen und stellen dies unseren Kunden weltweit zur Verfügung."
                    breadcrumbs={[{ label: "Kunden" }]}
                />

                <section className="py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <MotionDiv
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {customers.map((customer, index) => (
                                <MotionDiv
                                    key={index}
                                    variants={fadeIn}
                                    className="p-8 rounded-3xl border border-border-light bg-neutral-soft hover:shadow-xl transition-all duration-300 group"
                                >
                                    <div className="h-16 flex items-center mb-6">
                                        <div className="text-2xl font-black text-slate-300 group-hover:text-primary transition-colors">
                                            {customer.name}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{customer.name}</h3>
                                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{customer.industry}</p>
                                </MotionDiv>
                            ))}
                            <MotionDiv
                                variants={fadeIn}
                                className="p-8 rounded-3xl border-2 border-dashed border-border-light flex flex-col items-center justify-center text-center opacity-60"
                            >
                                <div className="text-4xl font-black text-slate-200 mb-4">+20 weitere</div>
                                <p className="text-slate-500 font-medium">Zufriedene Kunden weltweit</p>
                            </MotionDiv>
                        </MotionDiv>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
