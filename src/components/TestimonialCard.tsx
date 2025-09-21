import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  text: string;
  author: string;
  rating: number;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center mb-4">
        <Quote className="text-amber-600 mr-2" size={24} />
        <div className="flex">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="text-amber-400 fill-current" size={16} />
          ))}
        </div>
      </div>
      
      <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
      
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-900">{testimonial.author}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;