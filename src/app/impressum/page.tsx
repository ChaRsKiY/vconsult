import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Impressum() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="Impressum"
                    description="Gesetzliche Anbieterkennung und rechtliche Hinweise."
                    breadcrumbs={[{ label: "Impressum" }]}
                />
                <section className="py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-6 space-y-12 text-slate-600 leading-relaxed">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">
                                vconsult Projectmanagement, Business- and IT-Consulting GmbH
                            </h2>
                            <p>vconsult GmbH</p>
                            <p>AirportCity Space, Towerstraße 3</p>
                            <p>1300 Wien-Flughafen</p>
                            <p>Österreich</p>
                            <div className="mt-4">
                                <p>
                                    <strong>Telefon:</strong> +43 664 533 21 64
                                </p>
                                <p>
                                    <strong>Email:</strong>{" "}
                                    <a href="mailto:office@vconsult.at" className="text-primary hover:underline">
                                        office@vconsult.at
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p>
                                <strong>Ust.-IdNr.:</strong> ATU57526546
                            </p>
                            <p>
                                <strong>FN:</strong> 238843s (Landesgericht Eisenstadt)
                            </p>
                            <p>
                                <strong>GF:</strong> Verant Alexander
                            </p>
                        </div>

                        {/* Legal texts provided by user */}
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Streitschlichtung</h3>
                            <p className="mb-4">
                                Die Europäische Kommission stellt eine Plattform zur
                                Online-Streitbeilegung (OS) bereit:{" "}
                                <a
                                    href="https://ec.europa.eu/consumers/odr"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    https://ec.europa.eu/consumers/odr
                                </a>
                                . Unsere E-Mail-Adresse finden Sie oben im Impressum.
                            </p>
                            <p>
                                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
                                einer Verbraucherschlichtungsstelle teilzunehmen.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Haftung für Inhalte</h3>
                            <p className="mb-4">
                                Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
                                allgemeinen Gesetzen verantwortlich. Wir als Diensteanbieter jedoch nicht
                                verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
                                überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
                                Tätigkeit hinweisen.
                            </p>
                            <p>
                                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen
                                nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine
                                diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer
                                konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
                                Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Haftung für Links</h3>
                            <p className="mb-4">
                                Unser Angebot enthält Links zu externen Websites Dritter, auf deren
                                Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
                                Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten
                                Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten
                                verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung
                                auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
                                Zeitpunkt der Verlinkung nicht erkennbar.
                            </p>
                            <p>
                                Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne
                                konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
                                Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
                                entfernen.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Urheberrecht</h3>
                            <p className="mb-4">
                                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen
                                Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung,
                                Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
                                Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
                                jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind
                                nur für den privaten, nicht kommerziellen Gebrauch gestattet.
                            </p>
                            <p>
                                Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden,
                                werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte
                                Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
                                Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
                                entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir
                                derartige Inhalte umgehend entfernen.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
