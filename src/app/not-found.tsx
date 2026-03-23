"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileQuestion, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-white px-6">
            <div className="max-w-xl w-full text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex justify-center mb-8">
                        <div className="h-24 w-24 rounded-3xl bg-primary/5 flex items-center justify-center">
                            <FileQuestion className="w-12 h-12 text-primary" strokeWidth={1.5} />
                        </div>
                    </div>

                    <h1 className="text-8xl font-black text-slate-900 mb-4 tracking-tighter">
                        404
                    </h1>

                    <h2 className="text-3xl font-bold text-slate-900 mb-6">
                        Seite nicht gefunden
                    </h2>

                    <p className="text-lg text-slate-600 mb-12 max-w-md mx-auto leading-relaxed">
                        Die von Ihnen gesuchte Brücke zwischen Business und IT scheint an dieser Stelle nicht zu existieren.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/">
                            <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                <ArrowLeft className="w-4 h-4" />
                                Zur Startseite
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
