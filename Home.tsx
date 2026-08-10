import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesCarousel from './components/ServicesCarousel';
import ClientsTicker from './components/ClientsTicker';
import MarketingBenefits from './components/MarketingBenefits';
import CreativeProcess from './components/CreativeProcess';
import Ecosystem from './components/Ecosystem';
import AboutLocation from './components/AboutLocation';
import Pricing from './components/Pricing';
import ProjectSimulator from './components/ProjectSimulator';
import OceanBot from './components/OceanBot';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Home: React.FC = () => {
  const [isSimulatorOpen, setSimulatorOpen] = useState(false);

  useEffect(() => {
    const observerOptions = { threshold: 0.05 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => {
      observer.observe(el);
      // Fallback: se o elemento já estiver visível ou o observer demorar
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('animate-reveal');
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ backgroundColor: '#F7F9FF', color: '#0B1532' }}
    >

      <Navbar onSimulateClick={() => setSimulatorOpen(true)} />

      <main>
        <Hero onSimulateClick={() => setSimulatorOpen(true)} />

        {/* Services Carousel */}
        <section id="servicos" className="reveal opacity-0">
          <ServicesCarousel />
        </section>

        {/* Clients Ticker */}
        <ClientsTicker />

        {/* Marketing Benefits */}
        <section id="marketing-benefits" className="reveal opacity-0">
          <MarketingBenefits onSimulateClick={() => setSimulatorOpen(true)} />
        </section>

        {/* Creative Process */}
        <section id="processo" className="reveal opacity-0">
          <CreativeProcess />
        </section>

        {/* Ecosystem */}
        <section id="ecossistema" className="reveal opacity-0">
          <Ecosystem />
        </section>

        {/* Location / About */}
        <section id="localizacao" className="reveal opacity-0">
          <AboutLocation />
        </section>

        {/* Pricing */}
        <section id="precos" className="reveal opacity-0">
          <Pricing onSimulateClick={() => setSimulatorOpen(true)} />
        </section>

        {/* Contact */}
        <section id="contacto" className="reveal opacity-0">
          <Contact />
        </section>
      </main>

      <Footer />
      <OceanBot />

      {isSimulatorOpen && (
        <ProjectSimulator onClose={() => setSimulatorOpen(false)} />
      )}
    </div>
  );
};

export default Home;