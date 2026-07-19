import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-gray-300 pt-16 pb-8 border-t border-brand-navy-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Company Brief */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold tracking-wider text-white">
                Nav<span className="text-brand-orange">Gati</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              NavGati Transport & Logistics is a fictional Ahmedabad-based transport company concept providing commercial road-transport and logistics coordination services across Gujarat and major Indian routes.
            </p>
            <div className="text-xs text-brand-orange/80 bg-brand-orange/5 border border-brand-orange/20 rounded p-2.5">
              <strong>Demo Notice:</strong> This is a portfolio website built to showcase transport-industry design, SEO strategies, and quotation workflows.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-brand-orange transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-orange transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors duration-200">Our Services</Link>
              </li>
              <li>
                <Link to="/service-areas" className="hover:text-brand-orange transition-colors duration-200">Service Areas & Routes</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-orange transition-colors duration-200">Request a Quote</Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase">Key Services</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>Full Truck Load (FTL) Transport</li>
              <li>Part Load (LTL) Transport</li>
              <li>Industrial Goods Transportation</li>
              <li>Door-to-Door Delivery</li>
              <li>Express Cargo Services</li>
              <li>Warehouse Coordination</li>
            </ul>
          </div>

          {/* Fictional Office Contact */}
          <div className="space-y-4">
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase">Registered Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-400">
                   Ahmedabad, Gujarat 380000 
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-gray-400">+91 90162 89684</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-gray-400">info.tarasaka@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Developer Credit Area - TARASAKA DIGITAL Solutions details */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p>© {new Date().getFullYear()} NavGati Transport & Logistics. All rights reserved (Fictional Demo Website).</p>
            <p>
              <Link to="/privacy-policy" className="hover:text-brand-orange">Privacy Policy</Link>
              <span className="mx-2">|</span>
              <Link to="/terms-conditions" className="hover:text-brand-orange">Terms & Conditions</Link>
            </p>
          </div>
          
          {/* TARASAKA Credits Segment */}
          <div className="bg-brand-navy-dark border border-gray-800 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center gap-4 text-gray-400 max-w-md">
            <div className="space-y-0.5">
              <div className="text-white font-bold flex items-center gap-1">
                Developed by <a href="https://tarasaka.com" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline inline-flex items-center">TARASAKA DIGITAL Solutions <ExternalLink className="w-3 h-3 ml-0.5" /></a>
              </div>
              <p className="text-[11px] text-gray-500">Industry-ready templates for local businesses.</p>
              <div className="flex flex-wrap gap-x-2 text-[11px] text-gray-400 mt-1">
                <span>Call: +91 7600 583 156 / +91 90162 89684</span>
                <span>•</span>
                <span>Email: info@tarasaka.com</span>
              </div>
            </div>
            <div className="shrink-0 text-center sm:text-right">
              <a
                href="https://portfolio.tarasaka.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-1 px-3 py-1.5 rounded bg-brand-orange/10 hover:bg-brand-orange/20 text-brand-orange text-xs font-semibold border border-brand-orange/20 transition-all duration-200"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>View More Projects</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
