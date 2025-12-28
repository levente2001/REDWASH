import React from 'react';
import { motion } from 'framer-motion';
import PackageCard from './PackageCard';

const packages = [
    {
        title: "Külső tisztítás",
        prices: [
            { type: "Személygépjármű", amount: "6.000 Ft" },
            { type: "SUV, Pickup", amount: "8.000 Ft" },
            { type: "Kisbusz", amount: "10.000 Ft" }
        ],
        features: [
            "Előmosás, bogároldás",
            "Felnik tisztítása",
            "Gumiabroncsok ápolása",
            "Samponos kézi mosás",
            "Szélvédők tisztítása",
            "Viaszolás"
        ],
        isPopular: false
    },
    {
        title: "Külső-Belső csomag",
        prices: [
            { type: "Személygépjármű", amount: "13.000 Ft" },
            { type: "SUV, Pickup", amount: "15.000 Ft" },
            { type: "Kisbusz", amount: "18.000 Ft-tól" }
        ],
        features: [
            "Teljes külső tisztítás",
            "Porszívózás",
            "Műanyagok alapos tisztítása",
            "Üvegfelületek tisztítása",
            "Kivehető szőnyegek tisztítása",
            "Rések kifújása sűrített levegővel"
        ],
        isPopular: true
    },
    {
        title: "Belső tisztítás",
        prices: [
            { type: "Személygépjármű", amount: "9.000 Ft" },
            { type: "SUV, Pickup", amount: "11.000 Ft" }
        ],
        features: [
            "Porszívózás",
            "Műanyagok alapos tisztítása és ápolása",
            "Üveg felületek tisztítása",
            "Rések kifújása"
        ],
        isPopular: false
    }
];

export default function ServicesSection() {
    return (
        <section id="szolgaltatasok" className="py-20 md:py-32 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-red-600 font-medium uppercase tracking-wider text-sm">
                        Szolgáltatásaink
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mt-2">
                        Tisztítási csomagok
                    </h2>
                    <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                        Válaszd ki az autódnak legmegfelelőbb csomagot
                    </p>
                </motion.div>
                
                <div className="grid md:grid-cols-3 gap-6 md:gap-4 items-start">
                    {packages.map((pkg, idx) => (
                        <PackageCard key={idx} {...pkg} delay={idx * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
}