import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-red-500" />
                        <span className="text-xl font-bold">
                            <span className="text-white">RED</span>
                            <span className="text-red-500">WASH</span>
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} RedWash Autókozmetika. Minden jog fenntartva.
                    </p>
                </div>
            </div>
        </footer>
    );
}