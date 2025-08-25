import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import ImportanceSection from './components/ImportanceSection';
import CharacteristicsSection from './components/CharacteristicsSection';
import BanksSection from './components/BanksSection';
import FactsSection from './components/FactsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import PerksSection from './components/PerksSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import HeroSection from './components/HeroSection';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/importance" element={<><HeroSection /><ImportanceSection /></>} />
    <Route path="/characteristics" element={<CharacteristicsSection />} />
    <Route path="/banks" element={<BanksSection />} />
    <Route path="/facts" element={<FactsSection />} />
    <Route path="/testimonials" element={<TestimonialsSection />} />
    <Route path="/faq" element={<FAQSection />} />
    <Route path="/contact" element={<ContactSection />} />
    <Route path="/why-choose-us" element={<WhyChooseUsSection />} />
  </Routes>
);

export default AppRoutes;