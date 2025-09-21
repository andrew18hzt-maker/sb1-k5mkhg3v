import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote, Phone } from 'lucide-react';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      text: "Shawn made our home buying experience seamless. His knowledge of the local market and attention to detail made all the difference. We couldn't be happier with our new home!",
      author: "Sarah & Mike Johnson",
      rating: 5,
      type: "Buyers",
      property: "4BR Colonial in Riverside District"
    },
    {
      text: "Professional, responsive, and genuinely cares about finding the right home for his clients. Shawn went above and beyond to help us find our dream home within our budget.",
      author: "Jennifer Chen",
      rating: 5,
      type: "Buyer",
      property: "3BR Condo in Downtown Heights"
    },
    {
      text: "Shawn helped us sell our home quickly and for top dollar. His marketing strategy was excellent and he kept us informed throughout the entire process.",
      author: "Robert & Lisa Thompson",
      rating: 5,
      type: "Sellers",
      property: "Single Family Home in Maple Grove"
    },
    {
      text: "As first-time homebuyers, we were nervous about the process. Shawn patiently explained every step and made sure we felt confident with our decision. Highly recommend!",
      author: "David Rodriguez",
      rating: 5,
      type: "First-time Buyer",
      property: "2BR Townhouse in Hillside Community"
    },
    {
      text: "Shawn's expertise in the luxury market is unmatched. He understood our needs perfectly and found us the ideal property in our preferred neighborhood.",
      author: "Patricia & James Williams",
      rating: 5,
      type: "Luxury Buyers",
      property: "Executive Estate in Oakwood Estates"
    },
    {
      text: "Working with Shawn was a pleasure from start to finish. He's knowledgeable, honest, and truly has his clients' best interests at heart. We've already recommended him to friends.",
      author: "Michelle Anderson",
      rating: 5,
      type: "Seller",
      property: "Contemporary Home in Executive Heights"
    },
    {
      text: "Shawn helped us navigate a competitive market and secure our offer on the second house we viewed. His negotiation skills are outstanding!",
      author: "Kevin & Amanda Lee",
      rating: 5,
      type: "Buyers",
      property: "Family Home in Downtown Heights"
    },
    {
      text: "The attention to detail and personal service we received was exceptional. Shawn made what could have been a stressful process completely manageable.",
      author: "Thomas Miller",
      rating: 5,
      type: "Relocating Buyer",
      property: "Ranch Home in Riverside District"
    },
    {
      text: "Shawn's market knowledge is incredible. He priced our home perfectly and we had multiple offers within the first week. Professional and results-driven.",
      author: "Carol & Frank Davis",
      rating: 5,
      type: "Sellers",
      property: "Luxury Home in Oakwood Estates"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Clients Are Saying
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Real stories from real people who trusted me with their most important investment. 
            See why clients choose to work with me again and refer their friends and family.
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-amber-600">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-current" size={24} />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">5.0</span>
            <span className="text-gray-600">based on {testimonials.length} reviews</span>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <Quote className="text-amber-600 mr-2" size={20} />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-amber-400 fill-current" size={16} />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {testimonial.type}
                  </span>
                </div>
                
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.property}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proven Track Record
            </h2>
            <p className="text-xl text-gray-300">
              Numbers that speak to my commitment to client success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">500+</div>
              <p className="text-gray-300">Homes Sold</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">98%</div>
              <p className="text-gray-300">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">15</div>
              <p className="text-gray-300">Days Avg. Sale</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">10+</div>
              <p className="text-gray-300">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Write Your Success Story
          </h2>
          <p className="text-xl mb-8">
            Join the hundreds of satisfied clients who have achieved their real estate goals with my help. 
            Your dream home is waiting—let's find it together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-white text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <Phone className="mr-2" size={20} />
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;