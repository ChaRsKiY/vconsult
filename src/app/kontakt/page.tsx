import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Kontakt() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Kontaktieren Sie uns"
                    description="Haben Sie Fragen, benötigen Sie Unterstützung? Bitte kontaktieren Sie uns unverbindlich."
                    breadcrumbs={[{ label: "Kontakt" }]}
                />

                <section className="py-24 bg-white relative">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Details & Info */}
                        <div className="space-y-12">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 mb-4">Setzen Sie sich mit uns in Verbindung.</h2>
                                <p className="text-slate-600">Wir sind von Montag bis Freitag immer online für Sie verfügbar.</p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">vconsult GmbH Adresse</h4>
                                        <p className="mt-2 text-slate-600">
                                            AirportCity Space, Towerstraße 3<br />
                                            1300 Wien-Flughafen, Österreich
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Telefon</h4>
                                        <p className="mt-2 text-slate-600">
                                            +43 664 533 21 64
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Email</h4>
                                        <a href="mailto:office@vconsult.at" className="mt-2 text-primary hover:underline font-medium inline-block">
                                            office@vconsult.at
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Glassmorphism Contact Form */}
                        <div className="glass-card-light p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200">
                            <h3 className="text-2xl font-bold text-slate-900 mb-8">Schreiben Sie eine Nachricht</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="Vorname" id="firstname" placeholder="Max" />
                                    <Input label="Nachname" id="lastname" placeholder="Mustermann" />
                                </div>
                                <Input label="E-Mail Adresse" id="email" type="email" placeholder="max@unternehmen.com" />
                                <Textarea label="Ihre Nachricht" id="message" placeholder="Wie können wir Ihnen helfen?" />
                                <Button variant="primary" size="lg" className="w-full">
                                    Nachricht senden <Send className="w-4 h-4 ml-2" />
                                </Button>
                            </form>
                        </div>

                    </div>
                </section>

                {/* Google Maps Placeholder */}
                <section className="h-[500px] w-full bg-slate-200 relative overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2664.0850772091763!2d16.556272315648835!3d48.11822897922258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d079aa803ec27%3A0x6d9f0ab0c2e33f67!2sAirportCity%20Space!5e0!3m2!1sen!2sat!4v1700000000000!5m2!1sen!2sat"
                        className="absolute inset-0 w-full h-full border-0 grayscale-[50%]"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="vconsult Google Maps"
                    ></iframe>
                </section>

            </main>
            <Footer />
        </>
    );
}
