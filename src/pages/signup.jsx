import { useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await API.post("/auth/signup", { username, email, password });
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4 animate-fade-in">
            <div className="w-full max-w-md glass-panel p-8 rounded-2xl relative overflow-hidden">

                <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mt-10 -ml-10"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mb-10 -mr-10"></div>

                <div className="relative">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 mb-2">Create Account</h1>
                        <p className="text-slate-500">Join the Knowledge Platform community</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 border border-red-100 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1 pl-1">Username</label>
                            <input type="text" required className="input-field" placeholder="coolwriter99" value={username} onChange={e => setUsername(e.target.value)} />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1 pl-1">Email Address</label>
                            <input type="email" required className="input-field" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1 pl-1">Password</label>
                            <input type="password" required className="input-field" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full mt-4 relative overflow-hidden group">
                            <span className={`transition-opacity ${loading ? 'opacity-0' : 'opacity-100'}`}>Sign Up</span>
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                </div>
                            )}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}