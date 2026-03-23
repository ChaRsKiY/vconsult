import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { PackageSearch, Briefcase, FilePlus } from "lucide-react";
import { MotionDiv, fadeIn, staggerContainer } from "@/components/ui/Motion";

export default function Leistungen() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Unsere Leistungen"
                    description="Outsourcing und holistische SAP Logistik-Optimierung"
                    breadcrumbs={[{ label: "Leistungen" }]}
                />

                <section className="py-24 bg-neutral-soft border-b border-border-light">
                    <MotionDiv
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="max-w-7xl mx-auto px-6"
                    >
                        <div className="flex flex-col lg:flex-row gap-16 items-start">
                            <MotionDiv variants={fadeIn} className="lg:w-1/2 space-y-8">
                                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg text-primary">
                                    <Briefcase className="w-8 h-8" />
                                </div>
                                <h2 className="text-4xl font-black tracking-tight text-slate-900">
                                    IT & Fachbereich Outsourcing
                                </h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Wir bieten IT-Outsourcing für die inhaltliche Betreuung von SAP Logistiksystemen und Prozessen an. Wir übernehmen dabei Support ihrer SAP-Logistik-Module, damit Sie keine interne IT-Mannschaft aufbauen müssen und dadurch Kosten sparen können.
                                </p>
                                <div className="p-6 bg-white rounded-2xl border border-border-light">
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">vcsupport GmbH Sorglospakete</h3>
                                    <p className="text-slate-600 mb-4">
                                        Außerdem bieten wir mit unserer neuen Service-Company <strong>vcsupport GmbH</strong> diverse Sorglospakete für unsere Kunden auch für Fachbereichsprozesse an! Diese werden ständig weiterentwickelt:
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-primary font-medium hover:underline cursor-pointer">
                                            <FilePlus className="w-5 h-5 flex-shrink-0" /> Service Beschreibung generell (PDF)
                                        </li>
                                        <li className="flex items-center gap-3 text-primary font-medium hover:underline cursor-pointer">
                                            <FilePlus className="w-5 h-5 flex-shrink-0" /> Sorglospaket Außenhandel (Intrastat) (PDF)
                                        </li>
                                        <li className="flex items-center gap-3 text-primary font-medium hover:underline cursor-pointer">
                                            <FilePlus className="w-5 h-5 flex-shrink-0" /> Sorglospaket Clean System (PDF)
                                        </li>
                                    </ul>
                                </div>
                            </MotionDiv>
                            <MotionDiv variants={fadeIn} className="lg:w-1/2 space-y-8">
                                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg text-primary">
                                    <PackageSearch className="w-8 h-8" />
                                </div>
                                <h2 className="text-4xl font-black tracking-tight text-slate-900">
                                    SAP Logistik und Optimierung
                                </h2>
                                <h3 className="text-2xl font-bold text-slate-900 mt-8">
                                    Wir unterstützen und beraten Sie beim Aufbau und der Optimierung folgender Bereiche
                                </h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Wir unterstützen und beraten Sie beim Aufbau und der Optimierung folgender Logistik- und Supply Chain-Bereiche in enger Verbindung und Abstimmung mit ihrem SAP-System:
                                </p>
                                <p className="text-lg text-slate-900 font-medium">
                                    Einkauf, Beschaffung, Lagerverwaltung, Disposition, Produktion, Vertrieb und Distribution im Einzelnen, sowie SCM (Supply Chain Management), ECR (Efficient Consumer Response), CPFR (Collaborative Planning and Forecasting Replenishment), SRM (Supplier Relationship Management), CRM (Customer Relationship Management) firmenübergreifend betrachtet.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "SCM (Supply Chain Management)",
                                        "ECR (Efficient Consumer Response)",
                                        "CPFR (Collaborative Planning and Forecasting Replenishment)",
                                        "SRM (Supplier Relationship Management)",
                                        "CRM (Customer Relationship Management)"
                                    ].map(item => (
                                        <div key={item} className="bg-white p-4 rounded-xl border border-border-light text-sm font-semibold text-slate-700 shadow-sm">
                                            {item}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-base text-slate-600 italic">...firmenübergreifend betrachtet.</p>
                            </MotionDiv>
                        </div>

                        <MotionDiv variants={fadeIn} className="mt-24 max-w-4xl mx-auto text-center">
                            <p className="text-2xl font-light text-slate-900 leading-relaxed border-t border-border-light pt-12">
                                Unser Verfahrensmodell <strong className="font-bold text-primary italic">„merging business &amp; it“</strong> liegt dem gesamten Leistungsportfolio zugrunde. Somit betrachten wir es als Ganzes und wenden es auch konsequent in ganzheitlicher Form an. Damit erhöhen wir den Projekterfolg und reduzieren die Projektkosten.
                            </p>
                        </MotionDiv>
                    </MotionDiv>
                </section>
            </main>
            <Footer />
        </>
    );
}
