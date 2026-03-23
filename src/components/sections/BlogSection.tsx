import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

import { allArticles } from "@/data/news";

export const BlogSection: React.FC = () => {
    // Only show the 4 newest articles on the homepage
    const recentBlogs = [...allArticles]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 4);

    return (
        <section className="py-32 bg-white" id="blog">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
                        Aktuelle Beiträge
                    </h2>
                    <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {recentBlogs.map((blog, idx) => (
                        <article key={idx} className="group cursor-pointer">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-6 bg-neutral-soft">
                                <Image
                                    alt={blog.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={blog.image}
                                    fill
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="rounded-full bg-secondary/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                                        {blog.category}
                                    </span>
                                </div>
                            </div>
                            <Link href={`/news/${blog.slug}`}>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                                    {blog.title}
                                </h3>
                            </Link>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                                {blog.shortDescription}
                            </p>
                            <Link
                                href={`/news/${blog.slug}`}
                                className="inline-flex items-center gap-2 text-sm font-bold text-primary"
                            >
                                Mehr lesen{" "}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </article>
                    ))}
                </div>
                <div className="flex justify-center">
                    <Link href="/news">
                        <Button variant="outline" size="md">
                            Alle Beiträge ansehen
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
