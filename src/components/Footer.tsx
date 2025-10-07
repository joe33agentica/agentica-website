import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (href: string, type: 'section' | 'route') => {
    if (type === 'section') {
      const sectionId = href.substring(1); // Remove the '#'
      
      if (location.pathname !== '/') {
        // Navigate to homepage first, then scroll to section
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 300);
      } else {
        // Already on homepage, scroll immediately
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // Navigate to route
      navigate(href);
      // Scroll to top of the page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home', type: 'section' as const },
    { name: 'Services', href: '#services', type: 'section' as const },
    { name: 'Pricing', href: '/pricing', type: 'route' as const },
    { name: 'About', href: '#about', type: 'section' as const },
    { name: 'Contact', href: '/contact', type: 'route' as const },
  ];

  const services = [
    'Workflow Automation',
    'AI Solutions',
    'CRM & SaaS Integrations',
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand/About Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/logo_agentica-removebg-preview.png"
                alt="Agentica Solutions Logo"
                className="w-10 h-10 rounded-lg"
              />
              <span className="text-xl font-bold text-white">
                Agentica Solutions
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Transform your business with intelligent automation solutions that eliminate repetitive tasks, boost productivity, and drive growth. Let AI work for you while you focus on what matters most.
            </p>
            <div className="mt-6">
              <a
                href="https://www.linkedin.com/company/agentica-solutions/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white rounded-lg transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavigation(link.href, link.type)}
                    className="text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Contact Info
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a
                  href="mailto:contact@agenticasolutions.online"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  contact@agenticasolutions.online
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a
                  href="tel:+12162435137"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  +1 216 243 5137
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300 hover:font-bold hover:text-white transition-all duration-300 cursor-pointer">
                  Sfax, Tunisia
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Agentica Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;