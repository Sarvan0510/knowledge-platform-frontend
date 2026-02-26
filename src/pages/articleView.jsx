import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";

export default function ArticleView() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState(null);
    const [summaryLoading, setSummaryLoading] = useState(false);

    useEffect(() => {
        API.get(`/articles/${id}`)
            .then(res => setArticle(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    const handleSummarize = async () => {
        if (!article) return;
        setSummaryLoading(true);
        try {
            const res = await API.post("/ai/summary", { content: article.content });
            setSummary(res.data.summary);
        } catch (err) {
            alert("Failed to summarize");
        } finally {
            setSummaryLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-16 animate-pulse">
                <div className="w-1/3 h-6 bg-slate-200 rounded mb-6"></div>
                <div className="w-full h-12 bg-slate-200 rounded mb-4"></div>
                <div className="w-3/4 h-12 bg-slate-200 rounded mb-12"></div>
                <div className="w-full h-4 bg-slate-200 rounded mb-4"></div>
                <div className="w-full h-4 bg-slate-200 rounded mb-4"></div>
                <div className="w-2/3 h-4 bg-slate-200 rounded mb-4"></div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-800">Article not found</h2>
                <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">Back to Dashboard</Link>
            </div>
        );
    }

    return (
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-fade-in">

            {/* Header */}
            <header className="mb-10 text-center">
                <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold tracking-wide mb-6">
                    {article.category || 'General'}
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
                    {article.title}
                </h1>
                <div className="flex items-center justify-center gap-4 text-slate-500 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold">
                            {article.username?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span className="font-medium text-slate-700">{article.username || 'Unknown Author'}</span>
                    </div>
                    <span>•</span>
                    <time>{new Date(article.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                </div>
            </header>

            {/* AI Summarize Action */}
            {!summary && (
                <div className="my-10 flex justify-center">
                    <button
                        onClick={handleSummarize}
                        disabled={summaryLoading}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-700 font-medium hover:shadow-md hover:scale-105 transition-all w-full sm:w-auto justify-center border border-indigo-200"
                    >
                        {summaryLoading ? (
                            <div className="w-5 h-5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                        ) : (
                            <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        )}
                        {summaryLoading ? "Generating AI Summary..." : "TL;DR - Summarize with AI"}
                    </button>
                </div>
            )}

            {/* AI Summary Result */}
            {summary && (
                <div className="my-10 p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 shadow-inner relative animate-slide-up">
                    <div className="absolute -top-3 left-6 px-3 bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider rounded-full py-1">
                        AI Summary
                    </div>
                    <p className="text-indigo-900/80 leading-relaxed font-medium mt-2">{summary}</p>
                </div>
            )}

            {/* Content */}
            <div className="prose prose-lg prose-slate max-w-none prose-p:leading-loose">
                {article.content.split('\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-6 text-slate-700">{paragraph}</p>
                ))}
            </div>

        </article>
    );
}