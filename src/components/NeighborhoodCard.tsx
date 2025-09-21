import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface Neighborhood {
  name: string;
  image: string;
  description: string;
  highlights: string[];
}

interface NeighborhoodCardProps {
  neighborhood: Neighborhood;
}

const NeighborhoodCard: React.FC<NeighborhoodCardProps> = ({ neighborhood }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="relative overflow-hidden">
        <img
          src={neighborhood.image}
          alt={neighborhood.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{neighborhood.name}</h3>
        <p className="text-gray-600 mb-4">{neighborhood.description}</p>
        
        <ul className="space-y-2 mb-6">
          {neighborhood.highlights.map((highlight, index) => (
            <li key={index} className="flex items-center text-sm text-gray-700">
              <Check className="text-green-500 mr-2 flex-shrink-0" size={16} />
              {highlight}
            </li>
          ))}
        </ul>
        
        <button className="w-full bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200 flex items-center justify-center group">
          Learn More
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={16} />
        </button>
      </div>
    </div>
  );
};

export default NeighborhoodCard;