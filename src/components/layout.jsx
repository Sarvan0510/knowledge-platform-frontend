import { useState } from "react";
import Navbar from "./Navbar";
import AIChatModal from "./AIChatModal";

export default function Layout({ children }) {
    const [isAIModalOpen, setIsAIModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-100 selection:text-blue-900">
            <Navbar onOpenAI={() => setIsAIModalOpen(true)} />

            <main className="flex-1 w-full max-w-7xl mx-auto">
                {children}
            </main>

            <footer className="border-t border-slate-200 mt-auto py-8 text-center text-slate-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Knowledge Platform. All rights reserved.</p>
            </footer>

            <AIChatModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
        </div>
    );
}