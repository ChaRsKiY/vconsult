import React from "react";
import Link from "next/link";
import { Button } from "../ui/Button";

export const CtaSection: React.FC = () => {
    return (
        <section className="relative bg-white py-32 overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>
            <div className="mx-auto max-w-7xl px-6 text-center relative z-10">
                <h2 className="text-4xl font-black tracking-tight text-slate-900 lg:text-6xl">
                    Bereit für die nächste industrielle Revolution?
                </h2>
                <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-600">
                    Lassen Sie uns gemeinsam Ihre Unternehmensbrücke bauen. Schließen Sie
                    sich den Marktführern in industrieller Präzision an.
                </p>
                <div className="mt-12 flex flex-wrap justify-center gap-6">
                    <Link href="/kontakt">
                        <Button variant="dark" size="lg">
                            Workshop vereinbaren
                        </Button>
                    </Link>
                    <Link href="/leistungen">
                        <Button
                            variant="outline"
                            size="lg"
                            className="border-primary text-primary hover:bg-primary/5"
                        >
                            Whitepaper herunterladen
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
