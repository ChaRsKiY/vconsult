import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Footer: React.FC = () => {
    return (
        <footer className="border-t border-border-light bg-white py-16">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-col justify-between gap-16 lg:flex-row">

                    {/* Brand & Contact */}
                    <div className="max-w-sm shrink-0">
                        <Link href="/" className="flex items-center gap-1.5 group">
                            <Image src="/logo.png" alt="Logo" width={40} height={40} />
                            <span className="text-xl font-black tracking-tight text-slate-900">consult</span>
                        </Link>
                        <p className="mt-6 text-sm text-slate-500 leading-relaxed mb-8">
                            Führendes SAP- und Beratungsunternehmen, spezialisiert auf IT-Transformationen im industriellen Maßstab und Logistikoptimierung. Mit Sitz in Wien, weltweit tätig.
                        </p>

                        <div className="space-y-4">
                            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                                Kontakt zu uns
                            </h5>
                            <address className="not-italic space-y-2 text-sm text-slate-500">
                                <p className="font-bold text-slate-700">vconsult GmbH</p>
                                <p>Vienna Airport Conference & Innovation Center,<br />Towerstraße 3, 1300 Wien-Flughafen, Österreich</p>
                                <p>Telefon: <a href="tel:+436645332164" className="hover:text-primary transition-colors">+43 664 533 21 64</a></p>
                                <p>E-Mail: <a href="mailto:office@vconsult.at" className="hover:text-primary transition-colors">office@vconsult.at</a></p>
                                <p className="pt-2">UID: ATU57526546</p>
                            </address>
                        </div>
                    </div>

                    {/* Navigation Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 grow xl:ml-16">
                        {/* Column 1 */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                                Leistungen
                            </h5>
                            <ul className="mt-6 space-y-4 text-sm text-slate-500">
                                <li>
                                    <Link href="/leistungen" className="hover:text-primary transition-colors">
                                        SAP Logistik
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/leistungen" className="hover:text-primary transition-colors">
                                        Outsourcing
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/philosophie" className="hover:text-primary transition-colors">
                                        mBaIT Philosophie
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2 */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                                Unternehmen
                            </h5>
                            <ul className="mt-6 space-y-4 text-sm text-slate-500">
                                <li>
                                    <Link href="/unternehmen" className="hover:text-primary transition-colors">
                                        Über uns
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/news" className="hover:text-primary transition-colors">
                                        Aktuelles
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/kunden" className="hover:text-primary transition-colors">
                                        Kunden & Partner
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                                Rechtliches
                            </h5>
                            <ul className="mt-6 space-y-4 text-sm text-slate-500">
                                <li>
                                    <Link href="/kontakt" className="hover:text-primary transition-colors">
                                        Kontakt aufnehmen
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/impressum" className="hover:text-primary transition-colors">
                                        Impressum
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/datenschutz" className="hover:text-primary transition-colors">
                                        Datenschutz
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 4 - Partners */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                                Partnerunternehmen
                            </h5>
                            <ul className="mt-6 space-y-4 text-sm text-slate-500">
                                <li>
                                    <a href="https://www.e-learning-consulting.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        e-learning-consulting.com
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.dcg.at" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        dcg.at
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.curo.at" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        curo.at
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.concircle.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        concircle.com
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.cadaxo.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        cadaxo.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-20 border-t border-border-light pt-8 text-center text-xs text-slate-400">
                    © 2024 vconsult GmbH. Alle Rechte vorbehalten. Beratung in Industriequalität.
                </div>
            </div>
        </footer>
    );
};
