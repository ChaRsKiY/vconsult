"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "../ui/Button";

const navLinks = [
    { href: "/philosophie", label: "Philosophie" },
    { href: "/leistungen", label: "Leistungen" },
    { href: "/news", label: "Aktuelles" },
    { href: "/unternehmen", label: "Über uns" },
];

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const navRef = useRef<HTMLElement>(null);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    return (
        <header ref={navRef} className="fixed top-0 z-50 w-full border-b border-border-light bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* Logo & Desktop Nav */}
                <div className="flex items-center gap-10">
                    <Link className="flex items-center gap-1.5 group relative z-[60]" href="/">
                        <Image src="/logo.png" alt="Logo" width={40} height={40} />
                        <span className="text-xl font-black tracking-tight text-slate-900">consult</span>
                    </Link>
                    <nav className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-semibold transition-colors ${pathname?.startsWith(link.href)
                                    ? "text-primary border-b-2 border-primary pb-1"
                                    : "text-slate-600 hover:text-primary"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Desktop Actions & Mobile Toggle */}
                <div className="flex items-center gap-4 relative z-[60]">
                    <div className="hidden lg:block">
                        <Link href="/kontakt">
                            <Button variant="primary" size="sm">Kontakt aufnehmen</Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 -mr-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Menü umschalten"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>
            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="lg:hidden w-full overflow-hidden bg-white/95 backdrop-blur-xl border-b border-border-light absolute top-full left-0 origin-top shadow-xl"
                    >
                        {/* Mobile Menu Content */}
                        <div className="flex flex-col px-6 py-8 max-h-[calc(100vh-80px)] overflow-y-auto">
                            <nav className="flex flex-col gap-6">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-2xl font-black tracking-tight transition-colors ${pathname?.startsWith(link.href)
                                            ? "text-primary"
                                            : "text-slate-900 hover:text-primary"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-12 pt-8 border-t border-border-light">
                                <Link href="/kontakt" className="block w-full" onClick={() => setIsOpen(false)}>
                                    <Button variant="primary" size="lg" className="w-full justify-center">
                                        Kontakt aufnehmen
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
