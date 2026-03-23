import React from "react";
import { Lightbulb, Cable, Settings } from "lucide-react";

export const PhilosophySection: React.FC = () => {
    return (
        <section className="py-32 bg-white relative" id="philosophy">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">
                        Die mBaIT-Philosophie
                    </h2>
                    <p className="text-slate-600 font-normal leading-relaxed">
                        Wir schlagen nicht nur die Brücke zwischen Business und Technologie;
                        wir schaffen eine nahtlose Integration, die industrielle Exzellenz
                        vorantreibt.
                    </p>
                </div>
                {/* Bridge Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">

                    <div className="relative z-10 flex flex-col items-center p-8 group">
                        <div className="h-16 w-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-all duration-500 bg-neutral-soft">
                            <Lightbulb className="w-8 h-8 text-primary" strokeWidth={1.5} />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                                Strategie &amp; Planung
                            </h3>
                            <p className="text-slate-600 font-normal leading-relaxed">
                                Definition der Vision und Ausrichtung der Unternehmensziele an
                                digitalen Möglichkeiten.
                            </p>
                        </div>
                    </div>
                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center p-8 group">
                        <div className="h-28 w-28 rounded-3xl bridge-gradient flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(242,146,2,0.3)] transition-all duration-500">
                            <Cable className="w-12 h-12 text-white" strokeWidth={1.5} />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                                Die Brücke
                            </h3>
                            <p className="text-slate-600 font-normal leading-relaxed">
                                Das eigenentwickelte mBaIT-Framework zur Übersetzung von Geschäftsanforderungen in
                                IT-Spezifikationen.
                            </p>
                        </div>
                    </div>
                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center p-8 group">
                        <div className="h-16 w-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-all duration-500 bg-neutral-soft">
                            <Settings className="w-8 h-8 text-primary" strokeWidth={1.5} />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                                Implementierung &amp; Skalierung
                            </h3>
                            <p className="text-slate-600 font-normal leading-relaxed">
                                Präzise Ausführung und Sicherstellung langfristiger betrieblicher
                                Skalierbarkeit.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
