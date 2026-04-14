
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Info, Mail, Shield, FileText, Map } from 'lucide-react';

const Sitemap: React.FC = () => {
  const links = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About Us', path: '/about', icon: Info },
    { name: 'Contact Us', path: '/contact', icon: Mail },
    { name: 'Terms of Service', path: '/terms', icon: FileText },
    { name: 'Privacy Policy', path: '/privacy', icon: Shield },
    { name: 'Sitemap', path: '/sitemap', icon: Map },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-4xl font-extrabold text-primaryNavy mb-8 text-center">Sitemap</h1>
      <p className="text-gray-600 text-center mb-16 text-lg">Quickly navigate to any page on our platform.</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primaryNavy/20 hover:bg-white hover:shadow-lg transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-xl text-primaryNavy shadow-sm group-hover:bg-primaryNavy group-hover:text-white transition-colors">
                <link.icon className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-primaryNavy">{link.name}</span>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-primaryNavy transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sitemap;
