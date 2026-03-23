import React from "react";
import { Box, Warehouse, Package, Factory, Truck, Database, Handshake, Activity } from "lucide-react";

const competencies = [
    {
        title: "SAP MM",
        icon: Box,
        description:
            "Transparente Abbildung kompletter interner und externer Beschaffungsprozesse von Materialien und Dienstleistungen inklusive Bedarfsermittlung und Integration zur Finanz.",
    },
    {
        title: "SAP EWM",
        icon: Warehouse,
        description:
            "Flexible automatisierte Unterstützung bei der Abwicklung sämtlicher Warenbewegungen und der Verwaltung der Bestände in Ihrem Lagerkomplex.",
    },
    {
        title: "SAP WMS",
        icon: Package,
        description:
            "Flexible automatisierte Unterstützung bei der Abwicklung sämtlicher Warenbewegungen und der Verwaltung der Bestände in Ihrem Lagerkomplex.",
    },
    {
        title: "SAP PP",
        icon: Factory,
        description:
            "Effiziente Gestaltung Ihrer Produktionsplanungs-, Produktionsdurchführungs-Prozesse und Kontroll-Prozesse.",
    },
    {
        title: "SAP SD",
        icon: Truck,
        description:
            "Abbildung aller zum Vertrieb von Produkten oder Dienstleistung gehörenden operativen Prozesse.",
    },
    {
        title: "SAP S/4HANA",
        icon: Database,
        description:
            "Die ERP-Business-Suite der nächsten Generation auf Basis der leistungsfähigen In-Memory-Technologie.",
    },
    {
        title: "SAP SRM",
        icon: Handshake,
        description:
            "Innovative Methoden zur Koordination der Geschäftsprozesse mit Schlüssellieferanten zur Steigerung der Effizienz.",
    },
    {
        title: "SAP BW/4HANA",
        icon: Activity,
        description:
            "Werkzeuge zur Reporting, Analyse und Interpretation von Unternehmensdaten für marktgerechtes Agieren.",
    },
];

export const CoreCompetenciesSection: React.FC = () => {
    return (
        <section className="py-32 bg-white" id="core-competencies">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
                        Unsere SAP Kernkompetenzen
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full mb-2"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {competencies.map((comp) => (
                        <div key={comp.title} className="space-y-3">
                            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <comp.icon className="w-5 h-5 text-primary" />
                                {comp.title}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                {comp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
