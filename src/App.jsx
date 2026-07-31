/*
  Microan design system
  - Color tokens: deep teal #1E4B4A, sage #A8C3A0, paper #FBFCF8, white #FFFFFF, ink #183130.
  - Spacing scale: roomy section padding (72-128px), 24px card gaps, 16px compact gaps, max content width 1180px.
  - Radius scale: 16px for compact controls, 20px for cards, 28px for soft feature panels, 999px for pills.
  - Motion: single IntersectionObserver reveal class; 460ms ease-out fade/slide, with reduced-motion support in CSS.
  - Data: placeholder fund metrics live in /src/data/fundData.js. TODO: connect to fund data API.
*/

import { useEffect } from 'react';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import TransparencyDashboard from './sections/TransparencyDashboard.jsx';
import MoneyBreakdown from './sections/MoneyBreakdown.jsx';
import VisionMission from './sections/VisionMission.jsx';
import HowItWorks from './sections/HowItWorks.jsx';
import ImpactCredibility from './sections/ImpactCredibility.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <Hero />
      <main>
        <TransparencyDashboard />
        <MoneyBreakdown />
        <VisionMission />
        <HowItWorks />
        <ImpactCredibility />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
