import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Lightbulb, Settings, Cable } from "lucide-react";
import { MotionDiv, fadeIn, staggerContainer } from "@/components/ui/Motion";

export default function Philosophie() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Unsere Philosophie"
                    description="Erzielen die intensiven IT-Investitionen den gewünschten Erfolg?"
                    breadcrumbs={[{ label: "Philosophie" }]}
                />

                {/* Introduction Section */}
                <section className="py-24 bg-white">
                    <MotionDiv
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto px-6 text-slate-600 leading-relaxed space-y-8 text-lg"
                    >
                        <MotionDiv variants={fadeIn}>
                            <p>
                                Diese Frage stellen sich viele Manager und Mitarbeiter. Häufig wird der Nutzen von IT-Lösungen im Verhältnis zum investierten Kapital als unzureichend eingeschätzt. Die Ursache liegt dabei meist in der mangelnden Verzahnung von Geschäfts- und IT-Strategie. Diese Diskrepanz beginnt oft bereits in der Planungsphase und setzt sich in der Umsetzung fort. Das Ergebnis sind hohe Investitionen (oft höher als geplant) bei gleichzeitig zu geringem Mehrwert.
                            </p>
                        </MotionDiv>
                        <MotionDiv variants={fadeIn} className="p-8 md:p-12 rounded-3xl bg-neutral-soft border-l-4 border-primary">
                            <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-6 uppercase">
                                merging business &amp; it
                            </h2>
                            <p className="text-lg">
                                Unser Consulting-Leitsatz der Verschmelzung von <strong>„Business“</strong> und <strong>„IT“</strong> („Merging Business and IT“) wirkt diesem Problem entgegen und garantiert einen hohen ROI Ihrer IT-Investitionen.
                            </p>
                        </MotionDiv>
                        <MotionDiv variants={fadeIn}>
                            <p>
                                Wir helfen unseren Kunden den Nutzen (ROI) Ihrer IT-Lösungen zu optimieren, indem wir Unternehmensberatung und IT-Beratung miteinander verschmelzen. Zudem wenden wir ein integratives Change- und Projektmanagement an. Unsere Spezialisten analysieren gemeinsam mit Ihnen Ihre Logistikprozesse, erstellen ein Konzept (Blueprint) und setzen es erfolgreich bis hin zur Software um. Die Nachhaltigkeit und der Erfolg der gemeinsam erarbeiteten Lösungen sind somit garantiert.
                            </p>
                            <p className="font-medium text-slate-900 text-xl border-t border-border-light pt-8 mt-12 text-center">
                                Wir unterstützen Sie dabei, Ihr Business zu optimieren unter maximaler Nutzung der SAP Technologie. <br />Setzen Sie sich mit uns in Verbindung.
                            </p>
                        </MotionDiv>
                    </MotionDiv>
                </section>

                {/* Visual Workflow using icons */}
                <section className="py-32 bg-neutral-soft text-slate-900 border-t border-border-light">
                    <div className="max-w-7xl mx-auto px-6">
                        <MotionDiv
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="grid grid-cols-1 md:grid-cols-3 gap-12"
                        >
                            <MotionDiv variants={fadeIn} className="flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-border-light flex items-center justify-center mb-6">
                                    <Lightbulb className="w-10 h-10 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Analyse (Business)</h3>
                                <p className="text-slate-600">Unsere Spezialisten analysieren gemeinsam mit Ihnen Ihre Logistikprozesse detailliert.</p>
                            </MotionDiv>
                            <MotionDiv variants={fadeIn} className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bridge-gradient flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                                    <Cable className="w-12 h-12 text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Blueprint (Merging)</h3>
                                <p className="text-slate-600">Wir erstellen ein integratives Konzept und verschmelzen die Unternehmens- und IT-Beratung.</p>
                            </MotionDiv>
                            <MotionDiv variants={fadeIn} className="flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-border-light flex items-center justify-center mb-6">
                                    <Settings className="w-10 h-10 text-secondary" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Umsetzung (IT)</h3>
                                <p className="text-slate-600">Erfolgreiche Umsetzung in der SAP Software unter Einsatz von Change- und Projektmanagement.</p>
                            </MotionDiv>
                        </MotionDiv>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
