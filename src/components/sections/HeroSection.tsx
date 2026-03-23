import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { MotionDiv, MotionHeading1, MotionP, fadeIn, staggerContainer } from "../ui/Motion";

export const HeroSection: React.FC = () => {
    return (
        <section className="relative overflow-hidden bg-white min-h-screen flex items-center justify-center pt-20">
            {/* Decorative Glass Nodes background */}
            <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden opacity-30 pointer-events-none">
                <div className="glass-node absolute top-1/4 right-1/4 h-32 w-32 rounded-full"></div>
                <div className="glass-node absolute bottom-1/4 left-1/4 h-24 w-24 rounded-full"></div>
                <div className="glass-node absolute top-1/2 right-10 h-16 w-16 rounded-full"></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl px-6 py-16 mx-auto text-center flex flex-col items-center justify-center">
                <MotionDiv
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="w-full flex flex-col items-center"
                >
                    <MotionDiv variants={fadeIn} className="inline-block px-4 py-2 border border-primary/20 rounded-full bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-8">
                        vconsult.at
                    </MotionDiv>
                    <MotionHeading1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight uppercase">
                        merging{" "}
                        <span className="text-transparent bg-clip-text bridge-gradient">
                            business
                        </span>{" "}
                        <br className="hidden sm:block" />
                        &amp;{" "}
                        <span className="text-transparent bg-clip-text bridge-gradient">
                            it
                        </span>
                    </MotionHeading1>
                    <MotionP variants={fadeIn} className="mt-6 text-lg md:text-xl font-normal text-slate-600 leading-relaxed max-w-2xl text-center">
                        Die Verbindung von Geschäftsstrategie und technologischer Exzellenz. 
                        Mit der mBaIT-Philosophie realisieren wir komplexe digitale 
                        Transformationen mit industrieller Präzision.
                    </MotionP>
                    <MotionDiv variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto justify-center">
                        <Link href="/kontakt" className="w-full sm:w-auto">
                            <Button variant="gradient" size="lg" className="w-full">
                                Termin vereinbaren <ArrowRight className="w-4 h-4 ml-2" strokeWidth={1.5} />
                            </Button>
                        </Link>
                        <Link href="/philosophie" className="w-full sm:w-auto">
                            <Button variant="dark" size="lg" className="w-full">
                                Unsere Philosophie
                            </Button>
                        </Link>
                    </MotionDiv>
                </MotionDiv>
            </div>
        </section>
    );
};
