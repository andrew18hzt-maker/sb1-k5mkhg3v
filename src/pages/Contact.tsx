import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let's Connect
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're buying or selling, I'm here to help. Reach out today and let's discuss 
            how I can make your real estate goals a reality.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Phone className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">Ready to talk? Give me a call!</p>
                    <a href="tel:+15551234567" className="text-amber-600 hover:text-amber-700 font-medium">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Mail className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">Send me a message anytime</p>
                    <a href="mailto:shawn@example.com" className="text-amber-600 hover:text-amber-700 font-medium">
                      shawn@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <MapPin className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Office</h3>
                    <p className="text-gray-600">Visit me at my office</p>
                    <address className="text-gray-700 not-italic">
                      WRH Barry Smith Realty<br />
                      123 Main Street<br />
                      Your City, ST 12345
                    </address>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Clock className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Office Hours</h3>
                    <div className="text-gray-700">
                      <p>Monday - Friday: 8:00 AM - 7:00 PM</p>
                      <p>Saturday: 9:00 AM - 5:00 PM</p>
                      <p>Sunday: 10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <MessageSquare className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Response Time</h3>
                    <p className="text-gray-600">I typically respond within 2 hours during business hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Me a Message</h2>
                <p className="text-gray-600 mb-6">
                  Fill out the form below and I'll get back to you within 24 hours. 
                  Let me know how I can help with your real estate needs.
                </p>
                <ContactForm variant="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit My Office</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of downtown, convenient for all your real estate needs
            </p>
          </div>
          
          {/* Placeholder for Google Map */}
          <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin size={48} className="mx-auto mb-4" />
              <p className="text-lg">Interactive Google Map</p>
              <p className="text-sm">123 Main Street, Your City, ST 12345</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about working with me
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">How quickly do you respond to inquiries?</h3>
              <p className="text-gray-600">
                I typically respond within 2 hours during business hours and within 24 hours on weekends. 
                For urgent matters, don't hesitate to call my direct line.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Do you work with first-time homebuyers?</h3>
              <p className="text-gray-600">
                Absolutely! I love helping first-time buyers navigate the process. I'll guide you through 
                every step and connect you with trusted lenders, inspectors, and other professionals.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">What areas do you serve?</h3>
              <p className="text-gray-600">
                I specialize in the greater metropolitan area, including Downtown Heights, Riverside District, 
                Oakwood Estates, Maple Grove, Hillside Community, and Executive Heights.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">What's your commission structure?</h3>
              <p className="text-gray-600">
                I offer competitive commission rates and will discuss all fees upfront during our initial 
                consultation. My goal is to provide exceptional value for the service you receive.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;