import React, { useState, useEffect } from 'react';
import { 
  CreditCardIcon, 
  BuildingOfficeIcon, 
  HomeIcon,
  UserIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ClockIcon,
  XMarkIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import emailjs from '@emailjs/browser';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle smooth scrolling to anchor sections
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
  }, []);

  const openServiceModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeServiceModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  const services = [
    {
      icon: ShieldCheckIcon,
      title: 'OS Installation',
      description: 'Clean installation and configuration of Windows, macOS, or Linux with essential drivers and updates.',
      features: ['Fresh OS install', 'Driver setup', 'Updates & patches', 'Basic app bundle']
    },
    {
      icon: ShieldCheckIcon,
      title: 'Antivirus Removal',
      description: 'Detect and remove viruses, malware, spyware, and adware. Restore performance and security.',
      features: ['Full system scan', 'Threat removal', 'Security hardening', 'Post-fix health check']
    },
    {
      icon: ShieldCheckIcon,
      title: 'RAM Upgrades',
      description: 'Boost performance by upgrading RAM with compatibility checks and installation.',
      features: ['Compatibility check', 'Installation', 'Stability testing', 'Performance tuning']
    },
    {
      icon: ShieldCheckIcon,
      title: 'HDD to SSD upgrades',
      description: 'Migrate from HDD to SSD for faster boot and load times with secure data cloning.',
      features: ['Drive cloning', 'SSD install', 'Firmware update', 'Speed optimization']
    },
    {
      icon: ShieldCheckIcon,
      title: 'Network Maintenance',
      description: 'Keep your network reliable and secure with router, switch, and Wi‑Fi optimization.',
      features: ['Router setup', 'Wi‑Fi optimization', 'Cable management', 'Security policies']
    },
    {
      icon: ShieldCheckIcon,
      title: 'Laptop Repairs and Sales',
      description: 'Diagnostics, component-level repairs, and sales of refurbished or new laptops.',
      features: ['Screen/keyboard fix', 'Battery replacement', 'Thermal service', 'New/refurb options']
    },
    {
      icon: ShieldCheckIcon,
      title: 'Printer Repairs and Sales',
      description: 'On-site troubleshooting, repair, and supply/sales for inkjet and laser printers.',
      features: ['Paper jam fix', 'Driver setup', 'Spare parts', 'New printer supply']
    },
    {
      icon: ShieldCheckIcon,
      title: 'Desktop Repairs and Sales',
      description: 'Custom builds, diagnostics, upgrades, and sales for home and business desktops.',
      features: ['Custom builds', 'PSU/GPU/CPU service', 'Storage/RAM upgrades', 'New systems']
    },
    {
      icon: ShieldCheckIcon,
      title: 'CCTV Installation and Services',
      description: 'End-to-end CCTV planning, installation, and maintenance for homes and offices.',
      features: ['Site survey', 'Camera setup', 'NVR configuration', 'Remote viewing']
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'We start with a comprehensive discussion about your technical needs and current situation.'
    },
    {
      number: '02',
      title: 'Analysis & Planning',
      description: 'Our experts analyze your requirements and create a customized technical solution.'
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'We implement the agreed-upon solutions with careful attention to detail.'
    },
    {
      number: '04',
      title: 'Ongoing Support',
      description: 'Continuous monitoring and adjustments to ensure optimal performance.'
    }
  ];

  const whyChooseUs = [
    {
      icon: UserGroupIcon,
      title: 'Expert Team',
      description: 'Certified IT professionals with deep technical knowledge'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Personalized Solutions',
      description: 'Tailored services that align with your unique requirements'
    },
    {
      icon: ClockIcon,
      title: 'Proven Track Record',
      description: '10+ years of successful client relationships and results'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Comprehensive Support',
      description: 'End-to-end IT services under one roof'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our IT Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Reliable on-site and remote IT support, repairs, upgrades, and surveillance solutions for home and business
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const serviceId = service.title.toLowerCase().replace(/\s+/g, '-');
              return (
                <div
                  key={index}
                  id={serviceId}
                  className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 border border-gray-100 hover:border-primary-200 scroll-mt-20 relative"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6 group-hover:bg-primary-200 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-primary-500" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => openServiceModal(service)}
                    className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-600 active:bg-primary-700 transition-colors duration-200 touch-manipulation"
                    type="button"
                  >
                    Learn More
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to delivering exceptional IT services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Image */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-w-4 aspect-h-3">
                  <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto mb-6">
                        <UserGroupIcon className="w-16 h-16 text-primary-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional Consultation</h3>
                      <p className="text-gray-600 text-lg">Expert IT technicians ready to help</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {isModalOpen && selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeServiceModal}></div>
          <div className="relative bg-white w-full max-w-md sm:max-w-2xl rounded-xl shadow-2xl p-4 sm:p-8 mx-4 max-h-[95vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center flex-1 min-w-0">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <selectedService.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{selectedService.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">Detailed Information</p>
                </div>
              </div>
              <button 
                onClick={closeServiceModal} 
                aria-label="Close" 
                className="text-gray-400 hover:text-gray-600 p-1 flex-shrink-0"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Service Overview</h4>
                <p className="text-gray-600 leading-relaxed">{selectedService.description}</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Information */}
              <div className="pt-4 border-t">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h4>
                <p className="text-gray-600 mb-4">
                  For more information about this service, please contact us at:
                </p>
                <div className="space-y-2">
                  <p className="flex items-center text-gray-700">
                    <span className="w-5 h-5 mr-2 text-primary-500">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                      </svg>
                    </span>
                    <a href="mailto:camsyssolutions@gmail.com" className="hover:text-primary-600">camsyssolutions@gmail.com</a>
                  </p>
                  <p className="flex items-center text-gray-700">
                    <span className="w-5 h-5 mr-2 text-primary-500">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.056 3.86a1.5 1.5 0 01-.694 1.63l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.5 1.5 0 011.63-.694l3.86 1.056c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <a href="tel:+919731728622" className="hover:text-primary-600">+91 9731728622</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
