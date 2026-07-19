import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, MessageSquare } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-brand-navy py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-2xl font-extrabold tracking-wider text-white">
              Nav<span className="text-brand-orange transition-colors duration-300 group-hover:text-brand-orange-light">Gati</span>
            </span>
            <div className="h-2 w-2 rounded-full bg-brand-orange animate-pulse" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-brand-orange ${
                    isActive ? 'text-brand-orange' : 'text-gray-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Call to Actions (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* WhatsApp Link - Fictional Business Placeholder */}
            <a
              href="https://wa.me/919016289684?text=Hi%20NavGati,%20I%20am%20interested%20in%20your%20transport%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-full border border-gray-600 text-gray-300 text-sm font-semibold hover:border-brand-orange hover:text-brand-orange transition-all duration-200"
              aria-label="Contact NavGati on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 text-green-500 fill-green-500" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/contact"
              className="flex items-center space-x-1 px-5 py-2 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-semibold shadow-md transition-all duration-200 hover:scale-[1.02]"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburguer Button */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Mobile Quote button */}
            <Link
              to="/contact"
              className="px-3 py-1.5 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-bold shadow transition-all duration-200"
            >
              Quote
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-300 hover:text-white focus:outline-none p-1.5 rounded border border-gray-700"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-brand-navy border-t border-brand-navy-light shadow-2xl py-4 px-4 transition-all duration-300 ease-in-out">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-base font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-brand-orange/10 text-brand-orange'
                      : 'text-gray-300 hover:bg-brand-navy-light hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-800">
              <a
                href="https://wa.me/919016289684?text=Hi%20NavGati,%20I%20am%20interested%20in%20your%20transport%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-3 rounded-md border border-gray-700 text-gray-300 text-sm font-semibold hover:border-brand-orange hover:text-brand-orange transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4 text-green-500 fill-green-500" />
                <span>WhatsApp</span>
              </a>

              <Link
                to="/contact"
                className="flex items-center justify-center space-x-1 py-3 rounded-md bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-semibold shadow transition-all duration-200"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
