import React from "react";

export const TrustBar: React.FC = () => {
    return (
        <section className="border-y border-border-light bg-neutral-soft py-12">
            <div className="mx-auto max-w-7xl px-6">
                <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">
                    Vertraut von globalen Unternehmen
                </p>
                <div className="flex flex-wrap items-center justify-around gap-12 opacity-50 grayscale transition-all hover:opacity-100">
                    <div className="text-xl font-bold text-slate-400">Austrian</div>
                    <div className="text-xl font-bold text-slate-400">ÖBB</div>
                    <div className="text-xl font-bold text-slate-400">EVN</div>
                    <div className="text-xl font-bold text-slate-400">Red Bull</div>
                    <div className="text-xl font-bold text-slate-400">Voestalpine</div>
                </div>
            </div>
        </section>
    );
};
