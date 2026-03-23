import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckCircle2, UserCheck, Users, Globe2, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";
import { MotionDiv, fadeIn, staggerContainer } from "@/components/ui/Motion";

export default function Unternehmen() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Über das Unternehmen"
                    description="Ein international tätiges Beratungsnetzwerk für Ihre Logistik."
                    breadcrumbs={[{ label: "Unternehmen" }]}
                />

                {/* Section: vconsult Projectmanagement */}
                <section className="py-24 bg-white border-b border-border-light">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col lg:flex-row gap-16 items-center">
                            <div className="lg:w-1/2">
                                <Globe2 className="w-16 h-16 text-primary mb-6" strokeWidth={1.5} />
                                <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-6">
                                    vconsult Projectmanagement, Business- and IT-Consulting GmbH
                                </h2>
                                <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                                    <p>
                                        vconsult ist ein international tätiges Beratungsnetzwerk, das Kunden beim Aufbau und der Optimierung ihrer Unternehmenslogistik und Supply Chain in enger Verbindung mit bestehenden und neuen SAP-Systemen unterstützt. Wir sind auf Logistikberatung in strategisch-betriebswirtschaftlicher und informationstechnischer Hinsicht (vor allem SAP) spezialisiert.
                                    </p>
                                    <p>
                                        Zusammen mit unseren Kunden arbeiten wir Konzepte aus und setzen diese bis hin zur SAP-Software um. Professionelles Projekt- und Changemanagement runden unser ganzheitliches Beratungsportfolio ab.
                                    </p>
                                    <p>
                                        Das von uns entwickelte Modell <strong className="italic">„merging business &amp; it“ (mBaIT)</strong> wird in Projekten generell angewendet und bietet unseren Kunden eine integrierte ganzheitliche Betrachtung der Logistikprojekte, und dadurch enorme Einsparungspotentiale. Um das Potential der Projekte voll auszuschöpfen, werden Logistik, IT, Projektmanagement und Changemanagement gebündelt und simultan eingesetzt.
                                    </p>
                                </div>
                            </div>
                            <MotionDiv variants={fadeIn} className="lg:w-1/2 relative">
                                <div className="glass-card-light rounded-3xl p-10 border-primary/20 bg-primary/5">
                                    <Users className="w-12 h-12 text-primary mb-4" />
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Ein Netzwerk von Experten</h3>
                                    <p className="text-slate-600 mb-6">
                                        Unser Leistungsportfolio und ein Netzwerk von erfahrenen Beratern und Partnern erlaubt es Projekte als Ganzes professionell und zuverlässig durchzuführen.
                                    </p>
                                    <p className="text-slate-600">
                                        Dieses Expertenwissen ermöglicht unseren Kunden eine optimale und umfangreiche Optimierung ihrer Logistik im Sinne von individualisierten „Best Practice“.
                                    </p>
                                </div>
                            </MotionDiv>
                        </div>
                    </div>
                </section>

                {/* Simplified Section: Unser SAP-Consulting Team */}
                <section className="py-24 bg-white">
                    <MotionDiv
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto px-6 text-center"
                    >
                        <MotionDiv variants={fadeIn} className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                                <Globe2 className="w-8 h-8 text-primary" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-6">
                                Unser SAP-Consulting Team
                            </h2>
                            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                                Mit einem Team aus ausgewiesenen SAP-Experten bündeln wir spezifisches Fachwissen unter der Marke <span className="font-bold text-slate-900">vconsult</span> und stellen dies unseren Kunden weltweit zur Verfügung.
                            </p>
                        </MotionDiv>
                    </MotionDiv>
                </section>

                {/* Section: SAP Berater */}
                <section className="py-24 bg-neutral-soft">
                    <MotionDiv
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="max-w-7xl mx-auto px-6"
                    >
                        <MotionDiv variants={fadeIn} className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-6">
                                Unsere SAP-Berater Philosophie
                            </h2>
                            <p className="text-lg text-slate-600">
                                Welche Eigenschaften muss ein SAP-Berater haben, um erfolgreich beim und mit dem Kunden agieren zu können?
                            </p>
                        </MotionDiv>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border-light">
                                <UserCheck className="w-10 h-10 text-primary mb-6" />
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Fachabteilungen verstehen</h3>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    Ein SAP-Berater muss mit Fachabteilungen sprechen können, d.h. er muss inhaltliche Kompetenz und Prozess-Know-how vorweisen können. Er muss kommunikativ sein, Anforderungen verstehen und sofort bewerten können, was es bedeutet wenn man diese im SAP-System umsetzen will.
                                </p>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <CheckCircle2 className="w-4 h-4 text-primary" /> Schnelle Bewertung von Anforderungen
                                    </li>
                                    <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <CheckCircle2 className="w-4 h-4 text-primary" /> Sofortiges und professionelles Feedback
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border-light">
                                <Settings className="w-10 h-10 text-primary mb-6" />
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Technische Exzellenz (Aus einer Hand)</h3>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    Es ist wichtig, dass ein SAP-Berater nicht nur das Konfigurieren (Customizing) der SAP-Software beherrscht, sondern auch Erweiterungen (User-Exits, BADI’s usw.) selbständig und aus einer Hand umsetzen kann.
                                </p>
                                <p className="text-sm font-bold bg-primary/10 text-primary p-4 rounded-xl">
                                    Für vconsult ist somit wichtig, dass jeder SAP-Berater diese Skills beherrscht! Nur dann ist eine effiziente Arbeitsweise garantiert.
                                </p>
                            </div>
                        </div>

                        <div className="mt-16 text-center">
                            <Link 
                                href="/kunden" 
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-bold tracking-widest text-sm uppercase hover:bg-primary transition-colors"
                            >
                                25 zufriedene Kunden! Lernen Sie unsere Kunden kennen
                            </Link>
                        </div>
                    </MotionDiv>
                </section>

            </main>
            <Footer />
        </>
    );
}
