import React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Settings, Cpu, LineChart } from "lucide-react";
import { MotionDiv, fadeIn, staggerContainer } from "../ui/Motion";
import { Button } from "../ui/Button";

export const ServicesSection: React.FC = () => {
    return (
        <section className="bg-neutral-soft py-32" id="services">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col items-start md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
                            Präzisionsleistungen
                        </h2>
                        <p className="text-slate-600 font-normal">
                            Maßgeschneiderte Lösungen für moderne Industrieunternehmen – 
                            fundiertes SAP-Know-how kombiniert mit innovativen Technologien.
                        </p>
                    </div>
                    <Link
                        className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all group"
                        href="/leistungen"
                    >
                        Alle Kompetenzen anzeigen{" "}
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
                <MotionDiv
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {/* Service Card 1 */}
                    <MotionDiv variants={fadeIn} className="glass-card-light p-10 rounded-3xl hover:shadow-xl transition-all duration-500 group flex flex-col">
                        <div className="w-16 h-16 rounded-2xl bg-slate-900/5 flex items-center justify-center mb-8 group-hover:bg-slate-900/10 transition-colors">
                            <Settings className="w-8 h-8 text-slate-900" />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-4">
                            Logistik Optimierung
                        </h3>
                        <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                            Maximale Effizienz in Ihren Supply Chain Prozessen durch tiefe
                            branchenspezifische SAP Integration.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                EWM Implementierung
                            </li>
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                TM Optimierung
                            </li>
                        </ul>
                        <Link href="/leistungen" className="w-full">
                            <Button variant="outline" className="w-full">
                                Mehr erfahren
                            </Button>
                        </Link>
                    </MotionDiv>
                    {/* Service Card 2 */}
                    <MotionDiv variants={fadeIn} className="glass-card-light p-10 rounded-3xl bg-primary/5 border-primary/20 hover:shadow-xl transition-all duration-500 group flex flex-col">
                        <div className="absolute top-0 right-0 p-4 flex">
                            <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full">
                                Fokus
                            </span>
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                            <Cpu className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-4">
                            S/4HANA Migration
                        </h3>
                        <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                            Sicherer Übergang in die nächste Generation. 
                            Ganzheitliche Architektur-Blueprints und präzise Ausführung.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                Custom Code Anpassung
                            </li>
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                Data Migration Cockpit
                            </li>
                        </ul>
                        <Link href="/leistungen" className="w-full">
                            <Button variant="gradient" className="w-full">
                                Aktive Lösung
                            </Button>
                        </Link>
                    </MotionDiv>
                    {/* Service Card 3 */}
                    <MotionDiv variants={fadeIn} className="glass-card-light p-10 rounded-3xl hover:shadow-xl transition-all duration-500 group flex flex-col">
                        <div className="w-16 h-16 rounded-2xl bg-slate-900/5 flex items-center justify-center mb-8 group-hover:bg-slate-900/10 transition-colors">
                            <LineChart className="w-8 h-8 text-slate-900" />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-4">
                            Enterprise AI
                        </h3>
                        <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                            Intelligente Automatisierung Ihrer SAP-Landschaft. Von Predictive
                            Analytics bis zu autonomen Prozessen.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                Process Mining
                            </li>
                            <li className="flex items-center text-sm font-semibold text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-primary mr-3" />
                                Vorausschauende Wartung
                            </li>
                        </ul>
                        <Link href="/philosophie" className="w-full">
                            <Button variant="outline" className="w-full">
                                KI entdecken
                            </Button>
                        </Link>
                    </MotionDiv>
                </MotionDiv>
            </div>
        </section>
    );
};
