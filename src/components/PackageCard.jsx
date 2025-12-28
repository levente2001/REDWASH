import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function PackageCard({ title, prices, features, isPopular, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            viewport={{ once: true }}
            className={`relative rounded-2xl p-6 md:p-8 ${
                isPopular 
                    ? 'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-2xl shadow-red-600/30 scale-105' 
                    : 'bg-white shadow-xl border border-slate-100'
            }`}
        >
            {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                        Népszerű
                    </span>
                </div>
            )}
            
            <h3 className={`text-xl md:text-2xl font-bold mb-4 ${isPopular ? 'text-white' : 'text-slate-800'}`}>
                {title}
            </h3>
            
            {/* Prices */}
            <div className="space-y-2 mb-6">
                {prices.map((price, idx) => (
                    <div key={idx} className={`flex justify-between items-center py-2 border-b ${
                        isPopular ? 'border-white/20' : 'border-slate-100'
                    }`}>
                        <span className={`text-sm ${isPopular ? 'text-white/90' : 'text-slate-600'}`}>
                            {price.type}
                        </span>
                        <span className={`font-bold ${isPopular ? 'text-white' : 'text-red-600'}`}>
                            {price.amount}
                        </span>
                    </div>
                ))}
            </div>
            
            {/* Features */}
            <ul className="space-y-3">
                {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                        <div className={`mt-0.5 p-1 rounded-full ${isPopular ? 'bg-white/20' : 'bg-red-100'}`}>
                            <Check className={`w-3 h-3 ${isPopular ? 'text-white' : 'text-red-600'}`} />
                        </div>
                        <span className={`text-sm ${isPopular ? 'text-white/90' : 'text-slate-600'}`}>
                            {feature}
                        </span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}