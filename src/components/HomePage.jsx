import React, { useState } from 'react';
import { ArrowRightIcon, UserGroupIcon, ShieldCheckIcon, LightBulbIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Footer from './Footer';
import heroImage from '../assets/hero.png';
import emailjs from '@emailjs/browser';
import { useSEO } from '../hooks/useSEO';
const Homepage = () => {
  useSEO({
    title: 'Camsys Solutions | IT Services, Repairs, Upgrades & CCTV',
    description: 'Professional IT services: OS installation, antivirus removal, RAM & SSD upgrades, network maintenance, device repairs, and CCTV installation.',
    keywords: ['Camsys Solutions', 'IT Services', 'Repairs', 'Upgrades', 'CCTV', 'Network'],
  });
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryProduct, setInquiryProduct] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  const closeInquiry = () => {
    setIsInquiryOpen(false);
    setSubmitStatus(null);
    setInquiryName('');
    setInquiryPhone('');
    setInquiryEmail('');
    setInquiryProduct('');
    setInquiryMessage('');
  };

  const submitInquiry = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // EmailJS configuration - Replace with your actual IDs
      // EmailJS configuration - Replace with your actual IDs
      const serviceId = 'service_van68sx';
      const templateId = 'template_vvqwg6g';
      const publicKey = 'lp3xlBpSGL1BpQm73';
      // Prepare template parameters
      const templateParams = {
        from_name: inquiryName,
        from_email: inquiryEmail,
        phone: inquiryPhone,
        service: inquiryProduct,
        message: inquiryMessage || `New inquiry from ${inquiryName} interested in ${inquiryProduct}`,
        to_email: 'camsyssolutions@gmail.com',
        reply_to: inquiryEmail
      };

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setSubmitStatus('success');
      // Auto-close modal after 3 seconds on success
      setTimeout(() => {
        closeInquiry();
      }, 3000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  const expertiseDescription = "At Camsys Solutions, we transform your technology challenges into opportunities. Our expert team delivers tailored IT solutions that drive efficiency, security, and growth for your business. From preventive maintenance to complex system integrations, we ensure your technology infrastructure supports your goals.";

  return (
    <div className="min-h-screen">
      {/* Hero Section with Clean Background */}
      <section className="relative min-h-screen flex items-center bg-gray-50">
        {/* Background Image with Subtle Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Modern IT Infrastructure" 
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div className="text-white">
              <div className="inline-flex items-center px-4 py-2 bg-primary-500/20 rounded-full text-primary-200 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-primary-400 rounded-full mr-2"></span>
                Reliable IT Partner
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Fast, Reliable
                <span className="text-primary-400 block">IT Services & Support</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                From OS installs and malware removal to upgrades, network maintenance, device repairs, and CCTV—Camsys Solutions keeps your tech running smoothly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setIsInquiryOpen(true)} className="inline-flex items-center px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 active:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 touch-manipulation">
                  Get a Free Quote
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </button>

              </div>
            </div>

            {/* Right Column - Visual Cards */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center mb-4">
                  <UserGroupIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">500+ Devices Fixed</h3>
                <p className="text-gray-300 text-sm">Happy customers</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 -mt-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <ShieldCheckIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Same‑Day Support</h3>
                <p className="text-gray-300 text-sm">On-site & Remote</p>
              </div>

              <div className="col-span-2 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mt-4 text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <LightBulbIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">98% Satisfaction</h3>
                <p className="text-gray-300 text-sm">Customer Rating</p>
              </div>

            </div>
          </div>
        </div>
      </section>



      {isInquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeInquiry}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-xl shadow-2xl p-4 sm:p-8 mx-4 max-h-[95vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Inquire Now</h3>
                <p className="text-gray-600 mt-1">Fill out the form below to get started with our IT services.</p>
              </div>
              <button onClick={closeInquiry} aria-label="Close" className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
                <span className="text-green-700 font-medium">
                  Thank you! Your inquiry has been sent successfully. We'll contact you soon.
                </span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                <ExclamationTriangleIcon className="w-5 h-5 text-red-500 mr-3" />
                <span className="text-red-700 font-medium">
                  Sorry, there was an error sending your inquiry. Please try again or contact us directly.
                </span>
              </div>
            )}

            <form onSubmit={submitInquiry} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="John Doe"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="9731728622"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="john.doe@example.com"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Interest</label>
                  <select
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={inquiryProduct}
                    onChange={(e) => setInquiryProduct(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="OS Installation">OS Installation</option>
                    <option value="Antivirus Removal">Antivirus Removal</option>
                    <option value="RAM Upgrades">RAM Upgrades</option>
                    <option value="HDD to SSD Upgrades">HDD to SSD Upgrades</option>
                    <option value="Network Maintenance">Network Maintenance</option>
                    <option value="Laptop Repairs">Laptop Repairs</option>
                    <option value="Printer Services">Printer Services</option>
                    <option value="Desktop Repairs">Desktop Repairs</option>
                    <option value="CCTV Installation">CCTV Installation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    rows={4}
                    placeholder="Tell us a bit about your needs..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeInquiry}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 touch-manipulation"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-lg font-semibold flex items-center justify-center transition-colors duration-200 touch-manipulation ${isSubmitting
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      : 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800'
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-200" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    'Submit Inquiry'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}





      {/* Section 3 - Hexagon Grid Layout */}
      <section className="py-20 bg-white relative">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full translate-y-48 -translate-x-48 opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Vision.
              <span className="text-primary-500 block">Our Expertise.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{expertiseDescription}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <LightBulbIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Innovative Solutions</h3>
                <p className="text-white/90 leading-relaxed">
                  Cutting-edge technology solutions designed to streamline your operations and boost productivity.
                </p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <LightBulbIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Reliable Support</h3>
                <p className="text-white/90 leading-relaxed">
                  24/7 technical support with rapid response times to minimize downtime and maximize efficiency.
                </p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <LightBulbIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Scalable Systems</h3>
                <p className="text-white/90 leading-relaxed">
                  Future-proof infrastructure that grows with your business needs and adapts to new challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
};

export default Homepage;
