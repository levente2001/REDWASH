import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Facebook, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function ContactSection() {
    return (
        <section id="kapcsolat" className="py-20 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-red-600 font-medium uppercase tracking-wider text-sm">
                        Elérhetőség
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mt-2">
                        Foglalj időpontot
                    </h2>
                </motion.div>
                
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {/* Phone */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <a href="tel:+36308841865" className="group block">
                            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600 transition-colors duration-300">
                                <Phone className="w-7 h-7 text-red-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Telefon</h3>
                            <p className="text-red-600 font-medium">+36 30 884 1865</p>
                        </a>
                    </motion.div>
                    
                    {/* Location */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <MapPin className="w-7 h-7 text-red-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">Helyszín</h3>
                        <p className="text-slate-600">Velence</p>
                    </motion.div>
                    
                    {/* Facebook */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <a 
                            href="https://www.facebook.com/redwashvelence" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group block"
                        >
                            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600 transition-colors duration-300">
                                <Facebook className="w-7 h-7 text-red-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Facebook</h3>
                            <p className="text-red-600 font-medium">@redwashvelence</p>
                        </a>
                    </motion.div>
                </div>
                
                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <a href="tel:+36308841865">
                        <Button 
                            size="lg"
                            className="bg-red-600 hover:bg-red-700 text-white px-10 py-6 text-lg rounded-full shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/40 hover:scale-105"
                        >
                            <Phone className="w-5 h-5 mr-2" />
                            Hívj most időpontért!
                        </Button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}