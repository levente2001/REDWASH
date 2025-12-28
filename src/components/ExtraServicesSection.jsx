import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Droplets, Wrench } from 'lucide-react';

const extraServices = [
    {
        category: "Belső extra szolgáltatások",
        icon: Sparkles,
        services: [
            { name: "Kárpittisztítás", price: "25.000 Ft-tól" },
            { name: "Bőrtisztítás", price: "15.000 Ft-tól" },
            { name: "Ózonos fertőtlenítés", price: "7.000 Ft" }
        ]
    },
    {
        category: "Külső szolgáltatások",
        icon: Droplets,
        services: [
            { name: "Fényszóró polírozás", price: "6.000 Ft-tól/db" },
            { name: "Szélvédő bevonat", price: "10.000 Ft" },
            { name: "Motortér tisztítás", price: "7.000 Ft-tól" },
            { name: "Külső műanyag ápolás", price: "3.000 Ft-tól" }
        ]
    },
    {
        category: "Felületvédelem",
        icon: Shield,
        services: [
            { name: "Gyorswax (1 hónap)", price: "3.000 Ft" },
            { name: "Samponos mosás (4 hónap)", price: "10.000 Ft" },
            { name: "Keménywax (fél év)", price: "12.000 Ft" },
            { name: "Kerámiabevonat", price: "150.000 Ft-tól" }
        ]
    },
    {
        category: "Egyéb szolgáltatások",
        icon: Wrench,
        services: [
            { name: "Gyanta eltávolítás", price: "3.000 Ft-tól" },
            { name: "Kátrányoldás", price: "3.000 Ft-tól" },
            { name: "Króm fényesítés", price: "3.000 Ft-tól" },
            { name: "Szélvédő polírozás", price: "15.000 Ft-tól" }
        ]
    }
];

export default function ExtraServicesSection() {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-red-600 font-medium uppercase tracking-wider text-sm">
                        Kiegészítő szolgáltatások
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mt-2">
                        Extra szolgáltatások
                    </h2>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {extraServices.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                                <category.icon className="w-6 h-6 text-red-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-4">
                                {category.category}
                            </h3>
                            <div className="space-y-3">
                                {category.services.map((service, sIdx) => (
                                    <div key={sIdx} className="flex justify-between items-center">
                                        <span className="text-sm text-slate-600">{service.name}</span>
                                        <span className="text-sm font-semibold text-red-600">{service.price}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}