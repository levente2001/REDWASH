import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award } from 'lucide-react';

export default function PolishSection() {
    return (
        <section className="py-20 md:py-32 bg-slate-900 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
            
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-red-400 font-medium uppercase tracking-wider text-sm">
                        Prémium szolgáltatás
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">
                        Polírozás & Lakkhelyreállítás
                    </h2>
                </motion.div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    {/* One-step polish */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Star className="w-8 h-8 text-red-500" />
                            <h3 className="text-2xl font-bold text-white">Fényesítő polírozás</h3>
                        </div>
                        <p className="text-3xl font-bold text-red-500 mb-4">40.000 Ft-tól</p>
                        <p className="text-slate-400 mb-6">
                            A fényesítő polírozás célja, hogy visszanyerjük autónk fényezésének 
                            eredeti ragyogását és fényét. A folyamat során eltávolításra kerülnek 
                            a közepes és kisebb karcok, hologrammok. Helyreállításra kerül a 
                            megfakult, oxidálódott fényezés.
                        </p>
                        <ul className="space-y-2 text-slate-300 text-sm">
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                Alapos külső mosás
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                Szennyeződések eltávolítása
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                Lakktisztító gyurmázás
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                Wax vagy bevonat védelemként
                            </li>
                        </ul>
                    </motion.div>
                    
                    {/* Multi-step polish */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-red-600/20 to-red-700/20 backdrop-blur-sm rounded-2xl p-8 border border-red-500/30"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Award className="w-8 h-8 text-red-400" />
                            <h3 className="text-2xl font-bold text-white">Korrekciós polírozás</h3>
                        </div>
                        <p className="text-3xl font-bold text-red-400 mb-4">60.000 Ft-tól</p>
                        <p className="text-slate-300 mb-6">
                            Korrekciós polírozás akkor szükséges, ha a lakk felületen nagyobb, 
                            mélyebb karcolások és sérülések vannak. Ilyenkor több lépésben, 
                            többféle anyagot és többfajta gépet használva érjük el, hogy az 
                            összes eltávolítható karc eltűnjön.
                        </p>
                        <ul className="space-y-2 text-slate-200 text-sm">
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                                Teljes előkészítő folyamat
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                                Fagyanta/rozsda/kátrány eltávolítás
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                                Autó maszkolása
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                                Rotációs és exceteres polírozás
                            </li>
                        </ul>
                    </motion.div>
                </div>
                
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center text-slate-400 mt-8"
                >
                    * Minden esetben személyes egyeztetés után tudunk pontos árat mondani.
                </motion.p>
            </div>
        </section>
    );
}