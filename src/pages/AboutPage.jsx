import React from 'react';
import About from '../components/About';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

const AboutPage = () => {
  useSEO({
    title: 'About Camsys Solutions | IT Services Provider',
    description: 'Learn about Camsys Solutions—reliable IT support, repairs, upgrades, networks, and CCTV services.',
    keywords: ['Camsys Solutions', 'About', 'IT Services', 'Repairs', 'CCTV'],
  });

  return (
    <div className="min-h-screen">
      <main>
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
