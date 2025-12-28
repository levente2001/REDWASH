import React from 'react';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import ExtraServicesSection from '../components/ExtraServicesSection';
import PolishSection from '../components/PolishSection';
import InfoSection from '../components/InfoSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <div className="min-h-screen">
            <HeroSection />
            <ServicesSection />
            <ExtraServicesSection />
            <PolishSection />
            <InfoSection />
            <ContactSection />
            <Footer />
        </div>
    );
}