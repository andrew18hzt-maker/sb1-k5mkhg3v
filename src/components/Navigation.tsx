import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Linkedin, Instagram, Facebook } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Shawn', path: '/about' },
    { name: 'Listings', path: '/listings' },
    { name: 'Neighborhoods', path: '/neighborhoods' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-navy-900">
              Shawn Willard
            </div>
            <div className="hidden sm:block text-sm text-gray-600 border-l pl-2 ml-2">
              WRH Barry Smith Realty
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 hover:text-amber-600 ${
                  location.pathname === item.path
                    ? 'text-amber-600'
                    : 'text-gray-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+15551234567"
              className="flex items-center space-x-2 bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors duration-200"
            >
              <Phone size={16} />
              <span className="whitespace-nowrap">(555) 123-4567</span>
            </a>
            <div className="flex items-center space-x-3 ml-4">
              <a
                href="https://linkedin.com/in/shawnwillard"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/shawnwillardrealty"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/shawnwillardrealty"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-amber-600 transition-colors duration-200"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-amber-600 bg-amber-50'
                      : 'text-gray-700 hover:text-amber-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="tel:+15551234567"
                className="flex items-center space-x-2 mx-3 mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-medium justify-center hover:bg-amber-700 transition-colors duration-200"
              >
                <Phone size={16} />
                <span className="whitespace-nowrap">(555) 123-4567</span>
              </a>
              <div className="flex justify-center space-x-4 mt-4">
                <a
                  href="https://linkedin.com/in/shawnwillard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://instagram.com/shawnwillardrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://facebook.com/shawnwillardrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-amber-600 transition-colors duration-200"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;