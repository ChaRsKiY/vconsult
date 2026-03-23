import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Tag as TagIcon } from "lucide-react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getArticleBySlug } from "@/data/news";

interface SingleNewsPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function SingleNewsPage({ params }: SingleNewsPageProps) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    const formattedDate = new Date(article.date).toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    return (
        <>
            <Navbar />
            <main className="bg-white min-h-screen pb-24">
                {/* Header Section */}
                <div className="bg-neutral-soft pt-32 pb-16 border-b border-border-light">
                    <div className="max-w-4xl mx-auto px-6">
                        <Link
                            href="/news"
                            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors mb-8"
                        >
                            <ArrowLeft className="w-4 h-4" /> Alle News ansehen
                        </Link>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                                {article.category}
                            </span>
                            <span className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                <Calendar className="w-4 h-4" />
                                {formattedDate}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap gap-2">
                            {article.tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1 text-sm font-medium text-slate-600 bg-white border border-border-light px-3 py-1.5 rounded-lg shadow-sm">
                                    <TagIcon className="w-3.5 h-3.5 text-slate-400" />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="max-w-5xl mx-auto px-6 -mt-8 relative z-10 mb-16">
                    <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-slate-100">
                        <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                {/* Article Content (Markdown) */}
                <div className="max-w-3xl mx-auto px-6">
                    <article className="prose prose-slate prose-lg lg:prose-xl prose-headings:font-black prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-secondary prose-img:rounded-xl">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {article.content}
                        </ReactMarkdown>
                    </article>
                </div>
            </main>
            <Footer />
        </>
    );
}
