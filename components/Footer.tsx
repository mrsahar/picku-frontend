
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO, APP_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primaryNavy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/">
              <Logo light />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Safe, affordable, and reliable ride-hailing in Prince Edward Island—now serving Summerside, Charlottetown, and Montague.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* App CTA */}
          <div>
            <h3 className="text-lg font-bold mb-6">Experience Better Rides</h3>
            <p className="text-gray-300 text-sm mb-4">
              Download the Picku apps for Riders and Drivers.
            </p>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase text-gray-400 mb-2">Rider App</p>
                <div className="flex gap-2">
                  <a href={APP_LINKS.rider.apple} target="_blank" rel="noopener noreferrer" className="bg-black text-white px-3 py-1.5 rounded border border-white/20 hover:bg-white/10 transition-colors">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-5" />
                  </a>
                  <a href={APP_LINKS.rider.google} target="_blank" rel="noopener noreferrer" className="bg-black text-white px-3 py-1.5 rounded border border-white/20 hover:bg-white/10 transition-colors">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-5" />
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400 mb-2">Driver App</p>
                <div className="flex gap-2">
                  <a href={APP_LINKS.driver.apple} target="_blank" rel="noopener noreferrer" className="bg-black text-white px-3 py-1.5 rounded border border-white/20 hover:bg-white/10 transition-colors">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-5" />
                  </a>
                  <a href={APP_LINKS.driver.google} target="_blank" rel="noopener noreferrer" className="bg-black text-white px-3 py-1.5 rounded border border-white/20 hover:bg-white/10 transition-colors">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} Picku Inc. All rights reserved. Built for Prince Edward Island.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
