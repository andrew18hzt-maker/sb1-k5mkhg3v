import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface ContactFormProps {
  variant?: 'lead' | 'contact';
}

const ContactForm: React.FC<ContactFormProps> = ({ variant = 'contact' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
            variant === 'lead' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-colors duration-200"
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
            variant === 'lead' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-colors duration-200"
            placeholder="Enter your email address"
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="phone" className={`block text-sm font-medium mb-2 ${
          variant === 'lead' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-colors duration-200"
          placeholder="Enter your phone number"
        />
      </div>
      
      <div>
        <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
          variant === 'lead' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-colors duration-200 resize-none"
          placeholder="Tell me about your real estate needs..."
        ></textarea>
      </div>
      
      <button
        type="submit"
        className="w-full bg-amber-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors duration-200 flex items-center justify-center group"
      >
        {variant === 'lead' ? 'Get Started Today' : 'Send Message'}
        <Send className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
      </button>
    </form>
  );
};

export default ContactForm;