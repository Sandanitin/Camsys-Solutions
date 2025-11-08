import React from "react";
import { Link } from "react-router-dom";
import { 
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon
} from "@heroicons/react/24/outline";

// Facebook SVG Icon
const FacebookIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5 text-gray-300 hover:text-white"
    {...props}
  >
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.129 22 16.99 22 12z" />
  </svg>
);

// Instagram SVG Icon
const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5 text-gray-300 hover:text-white"
    {...props}
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Top Accent Line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-primary-700"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/logo.jpg" 
                alt="Camsys Solutions Logo" 
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  console.error('Footer logo failed to load:', e);
                  e.target.onerror = null;
                  e.target.src = '/vite.svg';
                }}
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-xs sm:text-sm mb-4">
              Reliable IT partner for setup, repairs, upgrades, networking, and CCTV. 
              Fast response, quality parts, and professional service.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/camsyssolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center 
                           hover:bg-blue-500/30 hover:scale-110 transition-all duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-5 h-5 text-gray-300 hover:text-white" />
              </a>
              <a
                href="https://www.instagram.com/camsyssolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center 
                           hover:bg-pink-500/30 hover:scale-110 transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5 text-gray-300 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-white mb-4 border-l-4 border-primary-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-all duration-200 text-xs sm:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-semibold text-white mb-4 border-l-4 border-primary-500 pl-3">
              Contact Info
            </h4>
            <div className="space-y-3 text-gray-400 text-xs sm:text-sm">
              <div className="flex items-start">
                <MapPinIcon className="w-5 h-5 text-primary-400 mr-3 mt-1" />
                <span>Bangalore 560079</span>
              </div>
              <div className="flex items-center">
                <PhoneIcon className="w-5 h-5 text-primary-400 mr-3" />
                <a href="tel:9731728622" className="hover:text-primary-400 transition-colors">
                  9731728622
                </a>
              </div>
              <div className="flex items-center">
                <EnvelopeIcon className="w-5 h-5 text-primary-400 mr-3" />
                <a href="mailto:camsyssolutions@gmail.com" className="hover:text-primary-400 transition-colors">
                  camsyssolutions@gmail.com
                </a>
              </div>
              <div className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary-400 mr-3 mt-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>Mon-Sat: 9AM - 7:30PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-4 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            © {currentYear} <span className="text-primary-400 font-semibold">Camsys Solutions</span>.
            <span className="block sm:inline">All rights reserved. | Professional IT Services & Support</span>
          </p>
        </div>
      </div>

      {/* Subtle glow */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
    </footer>
  );
};

export default Footer;
