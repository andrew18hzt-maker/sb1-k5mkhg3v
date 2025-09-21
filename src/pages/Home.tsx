import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, TrendingUp, Heart, Star, ChevronRight } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import TestimonialCard from '../components/TestimonialCard';
import NeighborhoodCard from '../components/NeighborhoodCard';
import ContactForm from '../components/ContactForm';

const Home = () => {
  const featuredProperties = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$750,000',
      location: 'Downtown Heights',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2850,
      type: 'Modern Family Home'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$525,000',
      location: 'Riverside District',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      type: 'Charming Colonial'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$890,000',
      location: 'Oakwood Estates',
      bedrooms: 5,
      bathrooms: 4,
      sqft: 3400,
      type: 'Luxury Contemporary'
    }
  ];

  const testimonials = [
    {
      text: "Shawn made our home buying experience seamless. His knowledge of the local market and attention to detail made all the difference.",
      author: "Sarah & Mike Johnson",
      rating: 5
    },
    {
      text: "Professional, responsive, and genuinely cares about finding the right home for his clients. Highly recommend!",
      author: "Jennifer Chen",
      rating: 5
    },
    {
      text: "Shawn helped us sell our home quickly and for top dollar. His marketing strategy was excellent.",
      author: "Robert & Lisa Thompson",
      rating: 5
    }
  ];

  const neighborhoods = [
    {
      name: 'Downtown Heights',
      image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Urban living with modern amenities, walkable streets, and vibrant nightlife.',
      highlights: ['Top-rated schools', 'Walking distance to shops', 'Public transit access']
    },
    {
      name: 'Riverside District',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Family-friendly community with parks, excellent schools, and quiet streets.',
      highlights: ['Family-oriented', 'Beautiful parks', 'Safe neighborhood']
    },
    {
      name: 'Oakwood Estates',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Luxury homes with spacious lots, privacy, and upscale amenities.',
      highlights: ['Luxury living', 'Large lots', 'Golf course nearby']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Open the Door to Your Next Chapter with Shawn Willard
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            Local expertise. Personalized guidance. A smooth path from search to sold.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/listings"
              className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              View Featured Listings
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>

      {/* Why Work With Shawn */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Work With Shawn
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the difference that personalized service and local expertise make
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-amber-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Deep Local Knowledge</h3>
                <p className="text-gray-600">
                  Years of experience in the local market with insights that help you make informed decisions.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-amber-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Trusted Guidance</h3>
                <p className="text-gray-600">
                  Navigate complex transactions with confidence, backed by professional expertise and integrity.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-amber-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Results that Matter</h3>
                <p className="text-gray-600">
                  Proven track record of successful transactions and satisfied clients across all price ranges.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-amber-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalized Approach</h3>
                <p className="text-gray-600">
                  Every client is unique. I tailor my service to match your specific needs and timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Homes You'll Love — Curated Just for You
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exceptional properties that match your lifestyle and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/listings"
              className="inline-flex items-center bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
            >
              View All Listings
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Shawn Preview */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Shawn Willard</h2>
              <p className="text-xl text-gray-300 mb-6">
                With over a decade of experience in real estate, I understand that buying or selling 
                a home is more than a transaction—it's a life-changing experience.
              </p>
              <p className="text-gray-300 mb-8">
                I'm committed to providing personalized service, expert market knowledge, and the 
                support you need to make confident decisions. Whether you're a first-time buyer or 
                seasoned investor, I'm here to guide you every step of the way.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
              >
                Learn More About Shawn
                <ChevronRight className="ml-2" size={20} />
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="/quality_restoration_20250921121145649.JPG"
                alt="Shawn Willard"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhood Expertise */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Find the Right Community for Your Lifestyle
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the diverse neighborhoods I serve, each with its unique character and amenities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {neighborhoods.map((neighborhood, index) => (
              <NeighborhoodCard key={index} neighborhood={neighborhood} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/neighborhoods"
              className="inline-flex items-center bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
            >
              Explore All Neighborhoods
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Clients Who've Found Their Dream Home with Shawn
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from real people who trusted me with their most important investment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
            >
              Read More Reviews
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-gray-300">
              Let's make your next move simple and stress-free. Fill out the form below and I'll be in touch within 24 hours.
            </p>
          </div>

          <ContactForm variant="lead" />
        </div>
      </section>

      {/* Trust & Credentials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Trusted Professional</h3>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              <div className="text-gray-600 font-medium">Licensed Realtor®</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="text-gray-600 font-medium">WRH Barry Smith Realty</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="text-gray-600 font-medium">MLS Member</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="text-gray-600 font-medium">10+ Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;