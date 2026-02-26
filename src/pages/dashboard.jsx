import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get("/articles")
            .then(res => setArticles(res.data.data))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">

            <div className="flex flex-col md:flex-row justify-between items-end mb-10 pb-6 border-b border-slate-200">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">Discover Knowledge</h1>
                    <p className="text-lg text-slate-500">Read the latest insights and articles from the community.</p>
                </div>
                <Link to="/search" className="mt-4 md:mt-0 px-5 py-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 font-medium transition-all flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    Search
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="bg-white rounded-2xl h-64 animate-pulse shadow-sm border border-slate-100 p-6 flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="w-1/4 h-5 bg-slate-100 rounded-md"></div>
                                <div className="w-full h-8 bg-slate-100 rounded-md"></div>
                                <div className="w-full h-20 bg-slate-100 rounded-md mt-4"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : articles.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
                    </div>
                    <h3 className="text-xl font-medium text-slate-900 mb-1">No articles found</h3>
                    <p className="text-slate-500 mb-6">Be the first to share your knowledge.</p>
                    <Link to="/create" className="btn-primary inline-block">Write an Article</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((a, i) => (
                        <Link
                            to={`/article/${a.id}`}
                            key={a.id}
                            className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold tracking-wide">
                                    {a.category || 'General'}
                                </span>
                                <span className="text-slate-400 text-sm font-medium">
                                    {new Date(a.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                                {a.title}
                            </h3>

                            <p className="text-slate-500 mb-6 line-clamp-3 text-sm flex-grow">
                                {a.summary || a.content.substring(0, 120) + '...'}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">
                                        {a.username?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <span className="text-sm font-medium text-slate-700">{a.username || 'Unknown Author'}</span>
                                </div>
                                <div className="text-blue-600 group-hover:translate-x-1 transition-transform">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}