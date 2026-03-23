import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
    title: string;
    description?: string;
    breadcrumbs: { label: string; href?: string }[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, breadcrumbs }) => {
    return (
        <section className="relative overflow-hidden bg-white pt-32 pb-20 border-b border-border-light">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl z-0"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl z-0"></div>

            <div className="mx-auto max-w-7xl px-6 relative z-10">
                <nav className="flex items-center gap-2 text-sm text-slate-500 font-medium mb-8">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Start
                    </Link>
                    {breadcrumbs.map((crumb, idx) => (
                        <React.Fragment key={idx}>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            {crumb.href ? (
                                <Link href={crumb.href} className="hover:text-primary transition-colors">
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span className="text-slate-900">{crumb.label}</span>
                            )}
                        </React.Fragment>
                    ))}
                </nav>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6">
                    {title}
                </h1>

                {description && (
                    <p className="max-w-3xl text-lg text-slate-600 leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
};
