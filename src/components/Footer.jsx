import React from "react";
import { Link } from "react-router-dom";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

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
              {[
                {
                  href: "https://www.facebook.com/camsyssolutions",
                  path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z",
                },
                {
                  href: "https://www.instagram.com/camsyssolutions",
                  path: "M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10 5.523 0 10-4.477 10-10 0-5.523-4.477-10-10-10zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-2-12c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm4 8c0 1.105-.895 2-2 2-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2z",
                },
                {
                  href: "/",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                },
              ].map((icon, index) => (
                <a
                  key={index}
                  href={icon.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center 
                             hover:bg-primary-500/30 hover:scale-110 transition-all duration-300"
                >
                  <svg
                    className="w-5 h-5 text-gray-300 hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={icon.path}
                    />
                  </svg>
                </a>
              ))}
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
