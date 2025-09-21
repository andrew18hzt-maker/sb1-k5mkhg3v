import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, TrendingUp, Heart, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Meet Shawn Willard
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Your trusted real estate professional with a passion for helping clients 
                find their perfect home and achieve their property investment goals.
              </p>
              <p className="text-gray-600 mb-8">
                With over a decade of experience in the local real estate market, I understand 
                that buying or selling a home is more than just a transaction—it's a 
                life-changing experience that deserves personalized attention and expert guidance.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
              >
                <Phone className="mr-2" size={20} />
                Schedule a Consultation
              </Link>
            </div>
            <div>
              <img
                src="/quality_restoration_20250921121145649.JPG"
                alt="Shawn Willard"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Background
            </h2>
            <p className="text-xl text-gray-600">
              Experience and expertise you can trust
            </p>
          </div>

          <div className="prose prose-lg mx-auto text-gray-700">
            <p>
              I began my real estate career in 2012, driven by a genuine desire to help people 
              navigate one of the most significant decisions of their lives. Over the years, 
              I've built a reputation for integrity, professionalism, and results.
            </p>
            
            <p>
              My approach is simple: listen carefully to my clients' needs, provide honest 
              market insights, and work tirelessly to achieve their goals. Whether you're 
              a first-time homebuyer, growing family, or seasoned investor, I tailor my 
              services to meet your unique requirements.
            </p>
            
            <p>
              As a proud member of WRH Barry Smith Realty, I have access to cutting-edge 
              marketing tools, comprehensive market data, and a network of trusted 
              professionals including mortgage lenders, home inspectors, and contractors.
            </p>
            
            <p>
              When I'm not helping clients with their real estate needs, you'll find me 
              volunteering in the community, coaching youth sports, or exploring local 
              hiking trails with my family. I believe in giving back to the community 
              that has given me so much.
            </p>
          </div>
        </div>
      </section>

      {/* My Approach */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              My Approach to Real Estate
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every client deserves personalized service and expert guidance throughout their real estate journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Client-First Focus</h3>
              <p className="text-gray-300">
                Your goals and timeline drive every decision. I'm here to serve your best interests, not my own.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Market Expertise</h3>
              <p className="text-gray-300">
                Deep knowledge of local market trends, pricing strategies, and neighborhood dynamics.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
              <p className="text-gray-300">
                Consistently achieving successful outcomes for buyers and sellers across all price ranges.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personal Touch</h3>
              <p className="text-gray-300">
                Building lasting relationships through honest communication and genuine care for your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How I Can Help You
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive real estate services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">For Buyers</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Personalized property search and recommendations</li>
                <li>• Market analysis and pricing guidance</li>
                <li>• Neighborhood expertise and insights</li>
                <li>• Skilled negotiation to secure the best deal</li>
                <li>• Coordination with lenders, inspectors, and attorneys</li>
                <li>• Support from contract to closing</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">For Sellers</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Comprehensive market analysis and pricing strategy</li>
                <li>• Professional photography and marketing materials</li>
                <li>• Multi-channel marketing approach</li>
                <li>• Expert staging and presentation advice</li>
                <li>• Skilled negotiation to maximize your return</li>
                <li>• Complete transaction management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl mb-8">
            Whether you're buying your first home, upgrading to your dream property, or looking to sell, 
            I'm here to make the process smooth and successful.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-white text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <Phone className="mr-2" size={20} />
            Schedule a Call Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;