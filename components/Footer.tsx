
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-coins text-indigo-400 text-2xl"></i>
              <span className="text-xl font-bold text-white tracking-tight">Crypto Alert</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Empowering crypto enthusiasts with real-time data and intelligent notification systems. Stay ahead of the curve.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-indigo-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Get in Touch</h4>
            <p className="text-sm mb-4">Have questions or feedback? We'd love to hear from you.</p>
            <a href="mailto:support@cryptoalert.app" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2 font-medium">
              <i className="fa-solid fa-envelope"></i>
              support@cryptoalert.app
            </a>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-discord"></i></a>
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-github"></i></a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs">
          <p>© {new Date().getFullYear()} Crypto Alert. All rights reserved. Built for modern investors.</p>
          <p className="mt-2 text-slate-500 italic">Not financial advice. Cryptocurrency investments involve high risk.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
