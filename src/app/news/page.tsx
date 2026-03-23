import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsList } from "@/components/sections/NewsList";

export default function News() {
    return (
        <>
            <Navbar />
            <main>
                <PageHeader
                    title="News & Einblicke"
                    description="Bleiben Sie informiert über aktuelle Entwicklungen in der SAP Logistik, S/4HANA und unsere Projekte."
                    breadcrumbs={[{ label: "News" }]}
                />

                <NewsList />

            </main>
            <Footer />
        </>
    );
}
