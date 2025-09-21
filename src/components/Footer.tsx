import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold mb-4">Shawn Willard</div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted real estate partner in finding the perfect home. Local expertise, 
              personalized guidance, and results that matter.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">About Shawn</Link></li>
              <li><Link to="/listings" className="text-gray-300 hover:text-white transition-colors duration-200">Listings</Link></li>
              <li><Link to="/neighborhoods" className="text-gray-300 hover:text-white transition-colors duration-200">Neighborhoods</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-white transition-colors duration-200">Testimonials</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={16} />
                <a href="tel:+15551234567" className="text-gray-300 hover:text-white transition-colors duration-200">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} />
                <a href="mailto:shawn@example.com" className="text-gray-300 hover:text-white transition-colors duration-200">
                  shawn@example.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="mt-1" />
                <span className="text-gray-300">
                  123 Main Street<br />
                  Your City, ST 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-2">Stay Ahead of the Market</h3>
            <p className="text-gray-300 text-sm mb-4">
              Join my email list for market updates, new listings, and real estate insights.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button className="bg-amber-600 text-white px-6 py-2 rounded-r-lg hover:bg-amber-700 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Shawn Willard Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;