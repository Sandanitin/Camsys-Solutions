import React from 'react';
import Services from '../components/Services';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

const ServicesPage = () => {
  useSEO({
    title: 'IT Services | Computer Repairs, Network Maintenance, CCTV | Camsys Solutions',
    description: 'Explore Camsys Solutions IT services: OS installation, antivirus removal, RAM upgrades, network maintenance, laptop repairs, and CCTV installation in Bangalore.',
    keywords: ['IT Services', 'Computer Repairs', 'Network Maintenance', 'Bangalore', 'Camsys Solutions'],
  });

  return (
    <div className="min-h-screen">
      <main>
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;