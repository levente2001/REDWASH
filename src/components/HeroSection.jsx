import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
            </div>
            
            {/* Red Glow Effects */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-red-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-red-600/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Logo */}
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <Sparkles className="w-8 h-8 text-red-500" />
                        <span className="text-sm uppercase tracking-[0.3em] text-red-400 font-medium">
                            Prémium Autókozmetika
                        </span>
                        <Sparkles className="w-8 h-8 text-red-500" />
                    </div>
                    
                    {/* Main Title */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4">
                        <span className="text-white">RED</span>
                        <span className="text-red-500">WASH</span>
                    </h1>
                    
                    <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                        Professzionális autókozmetikai szolgáltatások Velencén. 
                        Kézzel készített tisztaság, prémium minőség.
                    </p>
                    
                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <a href="tel:+36308841865">
                            <Button 
                                size="lg"
                                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/40 hover:scale-105"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Időpontfoglalás
                            </Button>
                        </a>
                    </motion.div>
                    
                    <p className="mt-4 text-slate-500">
                        +36 30 884 1865
                    </p>
                </motion.div>
                
                {/* Scroll Indicator */}
                <motion.div
                    className="mt-20 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    onClick={() => {
                        document.getElementById('szolgaltatasok')?.scrollIntoView({ 
                            behavior: 'smooth' 
                        });
                    }}
                    >
                    <div className="w-100 h-14 rounded-full flex items-center flex-col justify-center">
                        <div className="text-white cursor-pointer">Görgess lejjebb</div>
                        <div>
                            <svg
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                        >
                        <path
                            d="M11.29,17.41,3,9.12,5.83,6.29,12,12.46l6.17-6.17L21,9.11l-8.29,8.3A1,1,0,0,1,11.29,17.41Z"
                            fill="none"
                            stroke="#d4d4d4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                        />
                        </svg>
                        </div>
                        
                    </div>
                </motion.div>

            </div>
        </section>
    );
}