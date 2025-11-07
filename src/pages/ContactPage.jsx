import React from 'react';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

const ContactPage = () => {
  useSEO({
    title: 'Contact Camsys Solutions | IT Services in Bangalore',
    description: 'Get in touch with Camsys Solutions. 20/3, 6th Cross, 6th Main, Agrahara Dasarahalli, Bangalore 560079. Business hours Mon–Sat 9AM–5PM.',
    keywords: ['Contact', 'Camsys Solutions', 'Bangalore', 'IT Services'],
  });

  return (
    <div className="min-h-screen">
      <main>
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;