import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";

export default function Navbar({ onOpenAI }) {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-50 glass-panel border-b border-white/40 shadow-sm backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:shadow-blue-500/30 transition-all">
                            K
                        </div>
                        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
                            Knowledge Platform
                        </span>
                    </Link>

                    {/* Right Nav */}
                    <div className="flex items-center gap-4">

                        <button
                            onClick={onOpenAI}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            Ask AI
                        </button>

                        <div className="h-6 w-px bg-slate-200 mx-2"></div>

                        {!user ? (
                            <>
                                <Link to="/login" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors">Login</Link>
                                <Link to="/signup" className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition-colors">Sign up</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/create" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors">Write Article</Link>
                                <div className="relative group">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm cursor-pointer">
                                        {user.username?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-slate-100">
                                        <button
                                            onClick={() => { logout(); navigate("/login"); }}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-50 transition-colors"
                                        >
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </nav>
    );
}