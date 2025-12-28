import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Info } from 'lucide-react';

const infoItems = [
    "Extra szennyezettség esetén felárat számolok fel (kutyás, munkás, vagy extrán szennyezett autó)",
    "Belső tisztítás esetén kérem, pakold ki az autót és ürítsd ki a tárolókat/fakkokat, amiket szeretnéd, hogy tisztítva legyenek",
    "Egynél több garnitúra kivehető szőnyeg esetén felárat számolok fel",
    "A gépjárműben hagyott értéktárgyakért felelősséget nem vállalok"
];

export default function InfoSection() {
    return (
        <section className="py-20 md:py-24 bg-slate-50">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                            <Info className="w-6 h-6 text-red-600" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                            Fontos információk
                        </h2>
                    </div>
                    
                    <div className="space-y-4">
                        {infoItems.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl"
                            >
                                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                <p className="text-slate-600">{item}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}