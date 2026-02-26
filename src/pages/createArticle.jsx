import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateArticle() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Technology");
    const [aiLoading, setAiLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleImprove = async () => {
        if (!content) return alert("Write some content first!");
        setAiLoading(true);
        try {
            const res = await API.post("/ai/improve", { title, content });
            if (res.data.suggestedTitle && res.data.improvedContent) {
                setTitle(res.data.suggestedTitle);
                setContent(res.data.improvedContent);
            }
        } catch (err) {
            alert("AI Improvement failed");
        } finally {
            setAiLoading(false);
        }
    };

    const publish = async () => {
        if (!title || !content) return alert("Title and content required");
        setSaving(true);
        try {
            await API.post("/articles", { title, content, category, tags: "" });
            navigate("/");
        } catch (err) {
            alert("Failed to publish");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Write an Article</h1>
                <button
                    onClick={publish}
                    disabled={saving}
                    className="btn-primary flex items-center gap-2 shadow-blue-500/20"
                >
                    {saving ? 'Publishing...' : 'Publish Article'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Editor Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-6">

                        <input
                            type="text"
                            className="text-3xl font-bold bg-transparent border-none outline-none placeholder-slate-300 text-slate-900 w-full"
                            placeholder="Title of your masterpeice..."
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                        />

                        <div className="h-px bg-slate-100 w-full"></div>

                        <textarea
                            className="w-full min-h-[500px] resize-y bg-transparent border-none outline-none placeholder-slate-300 text-lg text-slate-700 leading-relaxed"
                            placeholder="Start writing here..."
                            value={content}
                            onChange={e => setContent(e.target.value)}
                        />

                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">

                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>

                        <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2 relative">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                            AI Assistant
                        </h3>
                        <p className="text-sm text-indigo-700/80 mb-6 relative">
                            Stuck? Our AI can completely rewrite and improve the flow of your article!
                        </p>

                        <button
                            onClick={handleImprove}
                            disabled={aiLoading}
                            className="w-full relative bg-white hover:bg-indigo-50 text-indigo-700 font-medium py-3 px-4 rounded-xl border border-indigo-200 shadow-sm transition-all flex items-center justify-center gap-2 group"
                        >
                            {aiLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                                    Improving...
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                                    Improve with AI
                                </>
                            )}
                        </button>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Settings</h3>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                            <select
                                className="input-field cursor-pointer"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            >
                                <option>Technology</option>
                                <option>Business</option>
                                <option>Lifestyle</option>
                                <option>Science</option>
                                <option>Programming</option>
                            </select>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}