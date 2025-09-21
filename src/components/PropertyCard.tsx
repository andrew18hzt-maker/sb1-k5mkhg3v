import React from 'react';
import { Bed, Bath, Square, ArrowRight } from 'lucide-react';

interface Property {
  id: number;
  image: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
}

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.type}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {property.price}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{property.type}</h3>
        <p className="text-gray-600 mb-4">{property.location}</p>
        
        <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
          <div className="flex items-center space-x-1">
            <Bed size={16} />
            <span>{property.bedrooms} bed</span>
          </div>
          <div className="flex items-center space-x-1">
            <Bath size={16} />
            <span>{property.bathrooms} bath</span>
          </div>
          <div className="flex items-center space-x-1">
            <Square size={16} />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
        
        <button className="w-full bg-navy-900 text-white py-3 rounded-lg font-semibold hover:bg-navy-800 transition-colors duration-200 flex items-center justify-center group">
          View Details
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={16} />
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;